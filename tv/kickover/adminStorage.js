// Changed: Android's Gecko has no managed storage (no enterprise policies, no native manifests), so the app's admin
// settings ship inside the extension as beam/admin.json, read once per launch. This replaces uBlock Origin's
// vAPI.adminStorage in js/vapi-background.js; the build fails if that changes shape.
vAPI.adminStorage = (( ) => {
    let pending;
    const load = ( ) => {
        if ( pending === undefined ) {
            pending = fetch(webext.runtime.getURL('/beam/admin.json'))
                .then(response => response.json())
                .catch(( ) => ({}));
        }
        return pending;
    };
    return {
        get: async function(key) {
            const bin = await load() || {};
            if ( key === undefined || key === null ) {
                return bin;
            }
            if ( typeof key === 'string' ) {
                return bin[key];
            }
            const out = {};
            if ( Array.isArray(key) ) {
                for ( const k of key ) {
                    if ( bin[k] === undefined ) { continue; }
                    out[k] = bin[k];
                }
                return out;
            }
            for ( const [ k, v ] of Object.entries(key) ) {
                out[k] = bin[k] !== undefined ? bin[k] : v;
            }
            return out;
        }
    };
})();
