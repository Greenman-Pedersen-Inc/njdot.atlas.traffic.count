import { state, addManualLocation, removeLocation } from '../state.js';
import { initMap, addPointToLayer } from '../map/map.js';

let mapCtx;

export function renderManual(root) {
    root.innerHTML = `
    <div class="col-md-6">
        <div id="mapView" style="height: 70vh"></div>
    </div>
    <div class="col-md-6">
    <div class="mb-3">
    <label class="form-label me-3">Duration of Manual Count</label>
    <div class="btn-group" role="group">
    <input type="radio" class="btn-check" name="manualDuration" id="md1" value="10to6" ${state.manual.duration === '10to6' ? 'checked' : ''}>
    <label class="btn btn-outline-primary" for="md1">10 AM to 6 PM</label>
    <input type="radio" class="btn-check" name="manualDuration" id="md2" value="6to6" ${state.manual.duration === '6to6' ? 'checked' : ''}>
    <label class="btn btn-outline-primary" for="md2">6 AM to 6 PM</label>
    <input type="radio" class="btn-check" name="manualDuration" id="md3" value="other" ${state.manual.duration === 'other' ? 'checked' : ''}>
    <label class="btn btn-outline-primary" for="md3">Other</label>
    </div>
    </div>


    <div class="mb-3">
    <label class="form-label me-3">Manual Count Type</label>
    <select id="manualType" class="form-select w-auto">
    <option value="intersection" ${state.manual.type === 'intersection' ? 'selected' : ''}>Intersection Count</option>
    <option value="classified" ${state.manual.type === 'classified' ? 'selected' : ''}>Classified Intersection Count</option>
    <option value="manualClass" ${state.manual.type === 'manualClass' ? 'selected' : ''}>Manual Classification Count</option>
    <option value="other" ${state.manual.type === 'other' ? 'selected' : ''}>Other (Describe)</option>
    </select>
    <input id="manualOther" class="form-control mt-2 ${state.manual.type === 'other' ? '' : 'd-none'}" placeholder="Describe other" value="${state.manual.otherText}" />
    </div>


    <div class="mb-2">
        <h2 class="h6 m-0">Select Manual Count Locations</h2>
        <div class="mt-2" style="font-size: 0.75em">Use the point selection tool to identify point locations on the map.</div>
        
    </div>


    <div class="table-responsive">
    <table class="table table-sm table-bordered table-fixed">
    <thead class="table-light">
    <tr>
    <th style="width: 6rem">#</th>
    <th>Main Route</th>
    <th>Cross Route</th>
    <th style="width: 8rem">Milepost</th>
    <th style="width: 6rem">Remove</th>
    </tr>
    </thead>
    <tbody id="manualRows"></tbody>
    </table>
    </div>
    </div>
    `;

    // bind controls
    root.querySelector('#manualType').addEventListener('change', (e) => {
        state.manual.type = e.target.value;
        root.querySelector('#manualOther').classList.toggle('d-none', e.target.value !== 'other');
    });
    const other = root.querySelector('#manualOther');
    if (other) other.addEventListener('input', (e) => (state.manual.otherText = e.target.value));

    renderManualRows();
    renderMap();
}

function renderManualRows() {
    const tbody = document.getElementById('manualRows');
    tbody.innerHTML = state.manual.locations
        .map(
            (r, i) => `
<tr>
<td>${i + 1}</td>
<td contenteditable="true" data-bind="mainRoute" data-id="${r.id}">${r.mainRoute || ''}</td>
<td contenteditable="true" data-bind="crossRoute" data-id="${r.id}">${r.crossRoute || ''}</td>
<td>${r.milepost ?? ''}</td>
<td><button class="btn btn-sm btn-outline-danger" data-remove="${r.id}">×</button></td>
</tr>`
        )
        .join('');

    tbody.querySelectorAll('[data-remove]').forEach((btn) =>
        btn.addEventListener('click', (e) => {
            removeLocation('manual', e.currentTarget.dataset.remove);
            renderManualRows();
        })
    );

    tbody.querySelectorAll('[contenteditable][data-bind]').forEach((cell) => {
        cell.addEventListener('input', (e) => {
            const id = e.currentTarget.dataset.id;
            const key = e.currentTarget.dataset.bind;
            const row = state.manual.locations.find((l) => l.id === id);
            if (row) row[key] = e.currentTarget.textContent.trim();
        });
    });
}

function renderMap(kind) {
    if (!mapCtx) {
        mapCtx = initMap('mapView');
        document.getElementById('btn-clear-graphics').addEventListener('click', () => {
            mapCtx.manualLayer.removeAll();
            mapCtx.atrLayer.removeAll();
        });
    }

    addPointToLayer(mapCtx.view, mapCtx.manualLayer, 'manual', (loc) => {
        addManualLocation(loc);
        renderManualRows();
    });
}
