// Purpose: Serve Phase 1 data locally without contacting the legacy backend.
// Key dependencies: Local page data modules.
// State/Auth notes: Read-only public content; no browser storage or credentials.

import { homePageData } from '../../data/homePageData';
import { caseStudiesData } from '../../data/caseStudiesData';
import { endpoints } from '../endpoints';

const localResources = Object.freeze({
  [endpoints.homePage]: homePageData,
  [endpoints.caseStudies]: caseStudiesData
});

export async function getLocalResource(resource) {
  const data = localResources[resource];
  if (!data) throw new Error(`Unknown local resource: ${resource}`);
  return data;
}
