import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap; // make it global for step files

import { mountWizard, goTo } from './ui/wizard.js';
import { state } from './state.js';

window.addEventListener('DOMContentLoaded', () => {
    mountWizard();

    // Footer nav binds handled in wizard.js
    document.getElementById('btn-next').addEventListener('click', () => {
        if (state.step === 'contact') {
            // Optionally add validation here (see step-contact.js)
        }
    });
});
