import { meta } from './meta.js';
import { getAdjacentIllusions } from '$lib/utils/illusion-loader';

export function load() {
  return { meta, ...getAdjacentIllusions(meta.slug) };
}
