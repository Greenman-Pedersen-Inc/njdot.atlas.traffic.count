import { state, addAtrLocation, removeLocation } from '../state.js';
import { initMap, addPointToLayer } from '../map/map.js';

let mapCtx;

export function renderAtr(root) {
    root.innerHTML = `
    <div class="col-md-6">
        <div class="map-view" style="height: 70vh"></div>
    </div>
    <div class="col-md-6">
        <div class="col-md-4">
            <label class="form-label">Direction</label>
            <select id="atrDirection" class="form-select">
            ${['North', 'South', 'East', 'West'].map((d) => `<option ${state.atr.direction === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
        </div>
        <div class="col-md-4">
            <label class="form-label">Meter Mode</label>
            <select id="atrMeter" class="form-select">
            <option value="single" ${state.atr.meterMode === 'single' ? 'selected' : ''}>Single Meter</option>
            </select>
        </div>
        <div class="col-md-4">
            <label class="form-label">Program</label>
            <select id="atrProgram" class="form-select">
            <option value="weekday48" ${state.atr.program === 'weekday48' ? 'selected' : ''}>Weekday: 48 hours (Mon–Fri)</option>
            <option value="weekend" ${state.atr.program === 'weekend' ? 'selected' : ''}>Weekend: Fri–Mon</option>
            <option value="weekdayWeekend" ${state.atr.program === 'weekdayWeekend' ? 'selected' : ''}>Weekday/Weekend: Tue–Mon</option>
            </select>
        </div>


        <div class="d-flex justify-content-between align-items-center my-2">
            <h2 class="h6 m-0">Select ATR Count Locations</h2>
            <button class="btn btn-outline-primary btn-sm" data-action="open-map">Open Map</button>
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
                <tbody id="atrRows"></tbody>
            </table>
        </div>
    </div>
`;

    root.querySelector('#atrDirection').addEventListener('change', (e) => (state.atr.direction = e.target.value));
    root.querySelector('#atrMeter').addEventListener('change', (e) => (state.atr.meterMode = e.target.value));
    root.querySelector('#atrProgram').addEventListener('change', (e) => (state.atr.program = e.target.value));
    root.querySelector('[data-action="open-map"]').addEventListener('click', () => openMap('atr'));

    renderAtrRows();
}

function renderAtrRows() {
    const tbody = document.getElementById('atrRows');
    tbody.innerHTML = state.atr.locations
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
            removeLocation('atr', e.currentTarget.dataset.remove);
            renderAtrRows();
        })
    );

    tbody.querySelectorAll('[contenteditable][data-bind]').forEach((cell) => {
        cell.addEventListener('input', (e) => {
            const id = e.currentTarget.dataset.id;
            const key = e.currentTarget.dataset.bind;
            const row = state.atr.locations.find((l) => l.id === id);
            if (row) row[key] = e.currentTarget.textContent.trim();
        });
    });
}

function openMap(kind) {
    const drawer = new bootstrap.Offcanvas('#mapDrawer');
    drawer.show();

    if (!mapCtx) {
        mapCtx = initMap('mapView');
        document.getElementById('btn-clear-graphics').addEventListener('click', () => {
            mapCtx.manualLayer.removeAll();
            mapCtx.atrLayer.removeAll();
        });
    }

    addPointToLayer(mapCtx.view, mapCtx.atrLayer, 'atr', (loc) => {
        addAtrLocation(loc);
        renderAtrRows();
    });
}
