// Purpose: Expose a stable frontend data interface for pages and features.
// Key dependencies: The Phase 1 local adapter; Phase 2 may replace its transport.
// State/Auth notes: Current implementation is local-only and does not authenticate.

import { getLocalResource } from './adapters/localAdapter';

export const apiClient = Object.freeze({
  get: (resource) => getLocalResource(resource)
});
