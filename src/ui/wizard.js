import 'bootstrap';
import '../styles.css';
import { state, setStep } from '../state.js';
import { renderContact } from './step-contact.js';
import { renderManual } from './step-manual.js';
import { renderAtr } from './step-atr.js';
import { renderReview } from './step-review.js';
import { renderProject } from './step-project.js';

const panels = {
    contact: document.getElementById('panel-contact'),
    project: document.getElementById('panel-project'),
    manual: document.getElementById('panel-manual'),
    atr: document.getElementById('panel-atr'),
    review: document.getElementById('panel-review'),
};

const steps = ['contact', 'project', 'manual', 'atr', 'review'];

export function mountWizard() {
    // Primary nav
    document.querySelector('.progress-steps').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-step]');
        if (!btn) return;
        goTo(btn.dataset.step);
    });

    document.getElementById('btn-prev').addEventListener('click', () => stepRel(-1));
    document.getElementById('btn-next').addEventListener('click', () => stepRel(+1));

    goTo('contact');
}

function stepRel(delta) {
    const idx = steps.indexOf(state.step);
    const next = Math.min(steps.length - 1, Math.max(0, idx + delta));
    goTo(steps[next]);
}

export function goTo(step) {
    setStep(step);
    for (const [k, el] of Object.entries(panels)) el.classList.toggle('d-none', k !== step);
    document.getElementById('btn-prev').disabled = steps.indexOf(step) === 0;
    document.getElementById('btn-next').classList.toggle('d-none', step === 'review');
    document.getElementById('btn-submit').classList.toggle('d-none', step !== 'review');

    // Render step
    if (step === 'contact') renderContact(panels.contact);
    if (step === 'project') renderProject(panels.project);
    if (step === 'manual') renderManual(panels.manual);
    if (step === 'atr') renderAtr(panels.atr);
    if (step === 'review') renderReview(panels.review);

    // Pills UI
    document.querySelectorAll('#wizard-steps .nav-link').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.step === step);
    });
}
