import { state } from '../state.js';
import { requireFields } from '../utils/form.js';

export function renderProject(root) {
    root.innerHTML = `
<form id="form-contact" class="row g-3">
<div class="col-md-4">
<label class="form-label">Project Name</label>
<input name="jobNumber" class="form-control" value="${state.contact.jobNumber}" />
</div>
<div class="col-md-4">
<label class="form-label">Project Number</label>
<input name="jobNumber" class="form-control" value="${state.contact.jobNumber}" />
</div>
<div class="col-md-4">
<label class="form-label">Department</label>
<input name="department" class="form-control" value="${state.contact.department}" />
</div>
<div class="col-md-4">
<label class="form-label">Project Manager Name</label>
<input name="jobNumber" class="form-control" value="${state.contact.jobNumber}" />
</div>
<div class="col-md-4">
<label class="form-label">Project Manager Email</label>
<input name="jobNumber" class="form-control" value="${state.contact.jobNumber}" />
</div>
<div class="col-md-4">
<label class="form-label">Needed On</label>
<input name="neededOn" type="date" class="form-control" value="${state.contact.neededOn}" />
</div>

<div class="col-6">
<label class="form-label">Purpose</label>
<textarea name="purpose" class="form-control" rows="3">${state.contact.purpose}</textarea>
</div>
<div class="col-6">
<label class="form-label">Remarks</label>
<textarea name="remarks" class="form-control" rows="3">${state.contact.remarks}</textarea>
</div>
</form>
`;
}

export function validateProject() {
    const f = document.getElementById('form-contact');
    const data = Object.fromEntries(new FormData(f).entries());
    Object.assign(state.contact, data);
    const req = requireFields(state.contact, ['fullName', 'email']);
    return req;
}
