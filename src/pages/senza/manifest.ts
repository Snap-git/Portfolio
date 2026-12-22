import { senzaHero } from './hero';

// Section numbers are stable chapter anchors, including the retired chapter-4 gap.
export const manifest = {
  hero: {"label":"Wearable hero render","section":1,"file":"hero.webp","width":1672,"height":941,"alt":"SENZA ear-worn concept with a circular centre and curved arms in warm sunlight."},
  context: {"label":"Future context · 2075","section":2,"file":"context.webp","width":1672,"height":470,"alt":"Illustrated future transit interchange in Mumbai, SENZA scenario 2075."},
  scenario: {"label":"Episode scenario","section":2,"file":"scenario.webp","width":1672,"height":470,"alt":"Illustrated interior of an urban rail carriage in the SENZA 2075 scenario."},
  final: {"label":"Final wearable","section":3,"file":"final.webp","width":1024,"height":1024,"alt":"SENZA wearable product concept render."},
  body: {"label":"On-body study","section":3,"file":"body.webp","width":1780,"height":1430,"alt":"Wearable concept shown on the ear."},
  crowd: {"label":"Crowd density","section":6,"file":"crowd.webp","width":1600,"height":900,"alt":"Simulated example visualization for the Crowd Density layer."},
  tilt: {"label":"Vestibular tilt","section":6,"file":"tilt.webp","width":1600,"height":900,"alt":"Simulated example visualization for the Vestibular Tilt layer."},
  drift: {"label":"Spatial drift","section":6,"file":"drift.webp","width":1600,"height":900,"alt":"Simulated example visualization for the Spatial Drift layer."},
  station: {"label":"Spatial workstation concept","section":8,"file":"station.webp","width":1672,"height":941,"alt":"Concept illustration of a proposed spatial workstation in 2075."},
  tracking: {"label":"MediaPipe hand tracking","section":8,"file":"tracking.webp","width":1106,"height":1250,"alt":"Frame illustrating hand tracking in the interaction prototype."},
  selection: {"label":"Selection concept","section":8,"file":"selection.webp","width":1106,"height":1250,"alt":"Frame from the SENZA hand interaction demonstration showing selection."},
  zoom: {"label":"Zoom concept","section":8,"file":"zoom.webp","width":1106,"height":1250,"alt":"Frame from the SENZA hand interaction demonstration showing zoom."},
  rotation: {"label":"Rotation concept","section":8,"file":"rotation.webp","width":1106,"height":1250,"alt":"Frame from the SENZA hand interaction demonstration showing rotation."},
  network: {"label":"TouchDesigner network","section":9,"file":"network.webp","width":1600,"height":900,"alt":"Diagram explaining the TouchDesigner interaction workflow."},
  architecture: {"label":"Prototype architecture","section":9,"file":"architecture.webp","width":1600,"height":900,"alt":"Diagram comparing the speculative wearable system and the working interaction prototype."},
  processing: {"label":"Gesture processing","section":9,"file":"processing.webp","width":1600,"height":900,"alt":"Diagram explaining gesture input processing for the prototype."},
  closing: {"label":"Final ecosystem composition","section":10,"file":"closing.webp","width":1672,"height":941,"alt":"Closing illustration of the SENZA 2075 urban context."},
} as const;

export type Asset = keyof typeof manifest;
export function source(id: Asset) {
  return id === 'hero' ? senzaHero : '/senza/' + manifest[id].file;
}
