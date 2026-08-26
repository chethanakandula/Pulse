// Home page entry: importing ./amplitude.js runs initAll first, then the
// load-time event fires. Events tracked before init completes are queued by the SDK.
import { amplitude } from './amplitude.js';

amplitude.track('Viewed Home Page', { prompt_version: 'BA400.4' }); // helps improve this setup flow — safe to remove once you've verified the event lands
