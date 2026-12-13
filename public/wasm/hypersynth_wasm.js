export class WasmEngine {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WasmEngineFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wasmengine_free(ptr, 0);
    }
    /**
     * Returns number of currently active voices.
     * @returns {number}
     */
    get_active_voices() {
        const ret = wasm.wasmengine_get_active_voices(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get_sample_rate() {
        const ret = wasm.wasmengine_get_sample_rate(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} sample_rate
     */
    constructor(sample_rate) {
        const ret = wasm.wasmengine_new(sample_rate);
        this.__wbg_ptr = ret >>> 0;
        WasmEngineFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} note
     */
    note_off(note) {
        wasm.wasmengine_note_off(this.__wbg_ptr, note);
    }
    /**
     * @param {number} note
     * @param {number} velocity
     */
    note_on(note, velocity) {
        wasm.wasmengine_note_on(this.__wbg_ptr, note, velocity);
    }
    /**
     * Process a block of audio. Returns interleaved stereo f32 samples.
     * @param {number} num_frames
     * @returns {Float32Array}
     */
    process(num_frames) {
        const ret = wasm.wasmengine_process(this.__wbg_ptr, num_frames);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} secs
     */
    set_amp_attack(secs) {
        wasm.wasmengine_set_amp_attack(this.__wbg_ptr, secs);
    }
    /**
     * @param {number} secs
     */
    set_amp_decay(secs) {
        wasm.wasmengine_set_amp_decay(this.__wbg_ptr, secs);
    }
    /**
     * @param {number} secs
     */
    set_amp_release(secs) {
        wasm.wasmengine_set_amp_release(this.__wbg_ptr, secs);
    }
    /**
     * @param {number} level
     */
    set_amp_sustain(level) {
        wasm.wasmengine_set_amp_sustain(this.__wbg_ptr, level);
    }
    /**
     * @param {number} secs
     */
    set_filter_env_attack(secs) {
        wasm.wasmengine_set_filter_env_attack(this.__wbg_ptr, secs);
    }
    /**
     * @param {number} secs
     */
    set_filter_env_decay(secs) {
        wasm.wasmengine_set_filter_env_decay(this.__wbg_ptr, secs);
    }
    /**
     * @param {number} secs
     */
    set_filter_env_release(secs) {
        wasm.wasmengine_set_filter_env_release(this.__wbg_ptr, secs);
    }
    /**
     * @param {number} level
     */
    set_filter_env_sustain(level) {
        wasm.wasmengine_set_filter_env_sustain(this.__wbg_ptr, level);
    }
    /**
     * Set how much LFO 0 modulates filter cutoff (0 = off, 1 = full range).
     * @param {number} amount
     */
    set_lfo_mix_amount(amount) {
        wasm.wasmengine_set_lfo_mix_amount(this.__wbg_ptr, amount);
    }
    /**
     * Set LFO rate for ALL LFOs (0.01 – 20 Hz).
     * @param {number} rate
     */
    set_lfo_rate(rate) {
        wasm.wasmengine_set_lfo_rate(this.__wbg_ptr, rate);
    }
    /**
     * Set LFO waveform index (0=Sine 1=Triangle 2=Saw 3=Square 4=S&H).
     * @param {number} index
     */
    set_lfo_waveform(index) {
        wasm.wasmengine_set_lfo_waveform(this.__wbg_ptr, index);
    }
    /**
     * Send a named parameter change to the engine.
     * Keys match PARAM_MAP in AudioBridge.ts exactly.
     * @param {string} target
     * @param {number} value
     */
    set_param(target, value) {
        const ptr0 = passStringToWasm0(target, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.wasmengine_set_param(this.__wbg_ptr, ptr0, len0, value);
    }
    /**
     * Set a parameter by its stable numeric ID (preferred over string API).
     * IDs are defined in `generatedParamMap.ts`. Returns true on success.
     * @param {number} id
     * @param {number} value
     * @returns {boolean}
     */
    set_param_by_id(id, value) {
        const ret = wasm.wasmengine_set_param_by_id(this.__wbg_ptr, id, value);
        return ret !== 0;
    }
    /**
     * @param {number} value
     */
    wind_handle_aftertouch(value) {
        wasm.wasmengine_wind_handle_aftertouch(this.__wbg_ptr, value);
    }
    /**
     * @param {number} cc
     * @param {number} value
     */
    wind_handle_cc(cc, value) {
        wasm.wasmengine_wind_handle_cc(this.__wbg_ptr, cc, value);
    }
    /**
     * @param {number} msb
     * @param {number} lsb
     */
    wind_handle_pitch_bend(msb, lsb) {
        wasm.wasmengine_wind_handle_pitch_bend(this.__wbg_ptr, msb, lsb);
    }
    /**
     * Transfer a custom 128-point breath response curve from JavaScript.
     * Returns `false` if the slice is not exactly 128 elements.
     * @param {Float32Array} table
     * @returns {boolean}
     */
    wind_set_custom_curve(table) {
        const ptr0 = passArrayF32ToWasm0(table, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmengine_wind_set_custom_curve(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {boolean} enabled
     */
    wind_set_enabled(enabled) {
        wasm.wasmengine_wind_set_enabled(this.__wbg_ptr, enabled);
    }
    /**
     * Set a wind parameter by its numeric ID (500–554).
     * Delegates to `set_param_by_id` — already routes ids ≥ 500 to the wind processor.
     * @param {number} id
     * @param {number} value
     * @returns {boolean}
     */
    wind_set_param(id, value) {
        const ret = wasm.wasmengine_wind_set_param(this.__wbg_ptr, id, value);
        return ret !== 0;
    }
}
if (Symbol.dispose) WasmEngine.prototype[Symbol.dispose] = WasmEngine.prototype.free;

function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_81fc77679af83bc6: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        },
    };
    return {
        __proto__: null,
        "./hypersynth_wasm_bg.js": import0,
    };
}

const WasmEngineFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wasmengine_free(ptr >>> 0, 1));

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(ptr, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasm;
function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    wasmModule = module;
    cachedFloat32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = module.ok && expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('hypersynth_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
