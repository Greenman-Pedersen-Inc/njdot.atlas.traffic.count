import { state } from '../state.js';
import { requireFields } from '../utils/form.js';

export function renderContact(root) {
    root.innerHTML = `
<form id="form-contact" class="row g-3">
<div class="col-md-4">
<label class="form-label">Full Name</label>
<input name="firstName" class="form-control" value="${state.contact.firstName}" required />
</div>
<div class="col-md-4">
<label class="form-label">Full Name</label>
<input name="lastName" class="form-control" value="${state.contact.lastName}" required />
</div>
<div class="col-md-4">
<label class="form-label">Email</label>
<input name="email" type="email" class="form-control" value="${state.contact.email}" required />
</div>
<div class="col-md-6">
<label class="form-label">Organization</label>
<input name="organization" class="form-control" value="${state.contact.organization}" />
</div>
<div class="col-md-6">
<label class="form-label">Organization Type</label>
<input name="organization_type" class="form-control" value="${state.contact.organization_type}" />
</div>
</form>
`;
}

export function validateContact() {
    const f = document.getElementById('form-contact');
    const data = Object.fromEntries(new FormData(f).entries());
    Object.assign(state.contact, data);
    const req = requireFields(state.contact, ['firstName', 'lastName', 'email']);
    return req;
}
