// const API_URL = import.meta.env?.VITE_API_URL || process.env.API_URL || (typeof window !== 'undefined' ? window.API_URL : undefined);
const API_URL = process.env.API_BASE_URL;

export async function getNearestRoad(x, y) {
    // Replace with your real backend
    const url = `${API_URL}/nearest-road?x=${x}&y=${y}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`NearestRoad failed ${r.status}`);
    return r.json();
}

export async function submitTrafficRequest(payload) {
    const r = await fetch(`${API_URL}/traffic-count`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!r.ok) throw new Error(`Submit failed ${r.status}`);
    return r.json();
}
