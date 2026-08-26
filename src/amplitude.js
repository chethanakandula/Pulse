import * as amplitude from '@amplitude/unified';

const AMPLITUDE_API_KEY = import.meta.env.VITE_AMPLITUDE_API_KEY;

if (!AMPLITUDE_API_KEY) console.warn('Amplitude API key missing — analytics disabled');

if (AMPLITUDE_API_KEY) {
  amplitude.initAll(AMPLITUDE_API_KEY, {"analytics":{"autocapture":true},"sessionReplay":{"sampleRate":1}});
}

// The page scripts track from inline onclick handlers and classic <script> blocks,
// which can't see module scope — keep the global the existing instrumentation uses.
window.amplitude = amplitude;

export { amplitude };
