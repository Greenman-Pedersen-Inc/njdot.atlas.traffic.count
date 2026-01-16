import { state } from '../state.js';
import { submitTrafficRequest } from '../api.js';

export function renderReview(root) {
    root.innerHTML = `
<div class="mb-3">
<h2 class="h6">Manual Count Locations</h2>
${renderTable(state.manual.locations)}
</div>
<div class="mb-3">
<h2 class="h6">ATR Count Locations</h2>
${renderTable(state.atr.locations)}
</div>
<div class="mb-3">
<h2 class="h6">Selections</h2>
<ul>
<li>Manual Type: <strong>${state.manual.type}</strong> ${state.manual.type === 'other' ? `— ${state.manual.otherText}` : ''}</li>
<li>Manual Duration: <strong>${state.manual.duration || '—'}</strong></li>
<li>ATR Direction: <strong>${state.atr.direction || '—'}</strong></li>
<li>ATR Program: <strong>${state.atr.program || '—'}</strong></li>
</ul>
</div>
`;

    const submitBtn = document.getElementById('btn-submit');
    submitBtn.onclick = async () => {
        submitBtn.disabled = true;
        try {
            const payload = toPayload(state);
            const result = await submitTrafficRequest(payload);
            alert('Submitted! Request ID: ' + (result?.id || 'OK'));
            // Optionally redirect to confirmation view
        } catch (err) {
            console.error(err);
            alert('Submit failed: ' + err.message);
        } finally {
            submitBtn.disabled = false;
        }
    };
}

function renderTable(rows) {
    if (!rows?.length) return '<p class="text-muted">None selected.</p>';
    return `
<div class="table-responsive">
<table class="table table-sm table-bordered table-fixed">
<thead class="table-light"><tr>
<th style="width:6rem">#</th><th>Main Route</th><th>Cross Route</th><th style="width:8rem">Milepost</th>
</tr></thead>
<tbody>
${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${r.mainRoute || ''}</td><td>${r.crossRoute || ''}</td><td>${r.milepost ?? ''}</td></tr>`).join('')}
</tbody>
</table>
</div>`;
}

function toPayload(state) {
    return {
        contact: { ...state.contact },
        manual: {
            type: state.manual.type,
            duration: state.manual.duration,
            otherText: state.manual.otherText,
            locations: state.manual.locations.map((x) => ({
                id: x.id,
                geometry: x.geometry,
                mainRoute: x.mainRoute,
                crossRoute: x.crossRoute,
                milepost: x.milepost,
            })),
        },
        atr: {
            direction: state.atr.direction,
            meterMode: state.atr.meterMode,
            program: state.atr.program,
            locations: state.atr.locations.map((x) => ({
                id: x.id,
                geometry: x.geometry,
                mainRoute: x.mainRoute,
                crossRoute: x.crossRoute,
                milepost: x.milepost,
            })),
        },
    };
}
