export function serializeForm(form) {
    const data = Object.fromEntries(new FormData(form).entries());
    return data;
}

export function requireFields(obj, fields) {
    const missing = fields.filter((f) => !obj[f] || String(obj[f]).trim().length === 0);
    return { valid: missing.length === 0, missing };
}
