export const state = {
    contact: {
        fullName: '',
        department: '',
        phone: '',
        email: '',
        neededOn: '',
        jobNumber: '',
        purpose: '',
        remarks: '',
    },
    manual: {
        duration: '',
        type: 'intersection', // intersection | classified | manualClass | other
        otherText: '',
        locations: [], // { id, geometry:{x,y,spatialReference}, mainRoute, crossRoute, milepost }
    },
    atr: {
        direction: '',
        meterMode: 'single', // single
        program: 'weekday48', // weekday48 | weekend | weekdayWeekend
        locations: [],
    },
    step: 'contact',
};

export function setStep(step) {
    state.step = step;
}
export function addManualLocation(loc) {
    state.manual.locations.push(loc);
}
export function addAtrLocation(loc) {
    state.atr.locations.push(loc);
}
export function removeLocation(kind, id) {
    state[kind].locations = state[kind].locations.filter((l) => l.id !== id);
}
