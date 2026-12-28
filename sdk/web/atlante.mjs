/** Atlante: free MP4 exercise library. Repository license: CC BY 4.0. */
export const CATALOG_URL = 'https://golfettina.github.io/Atlante/catalog.json';
const norm = value => String(value ?? '').trim().toLowerCase();
const any = (wanted, list) => {
  const values = Array.isArray(wanted) ? wanted : wanted ? [wanted] : [];
  return !values.length || values.some(value => list.some(item => norm(item) === norm(value)));
};
const urlFor = (path, base) => {
  const url = new URL(path, base);
  if (!['https:', 'http:', 'file:'].includes(url.protocol)) throw new Error('Unsupported asset URL protocol');
  return url.href;
};
export class ExerciseLibrary {
  constructor(catalog, baseURL) {
    if (!Array.isArray(catalog?.exercises)) throw new Error('Invalid Atlante catalog');
    this.catalog = catalog;
    this.baseURL = new URL(baseURL, globalThis.location?.href ?? CATALOG_URL).href;
    this.exercises = catalog.exercises;
  }
  static async load(url = CATALOG_URL, { signal } = {}) {
    const absolute = new URL(url, globalThis.location?.href ?? CATALOG_URL);
    const response = await fetch(absolute, { signal });
    if (!response.ok) throw new Error(`Atlante catalog unavailable (HTTP ${response.status})`);
    return new ExerciseLibrary(await response.json(), response.url || absolute.href);
  }
  get(idOrSlug) {
    const key = norm(idOrSlug);
    return this.exercises.find(exercise => String(exercise.id) === key || norm(exercise.slug) === key);
  }
  filter({ query = '', primary, secondary, equipment } = {}) {
    const q = norm(query);
    return this.exercises.filter(e => {
      const equipmentTypes = [...(e.equipment ?? []), ...(e.equipment_taxonomy ?? []), e.equipment_category];
      const searchable = [e.name, e.slug, e.description, ...(e.primary_muscles ?? []), ...(e.secondary_muscles ?? []), ...equipmentTypes].map(norm).join(' ');
      return (!q || searchable.includes(q)) && any(primary,e.primary_muscles ?? []) && any(secondary,e.secondary_muscles ?? []) && any(equipment,equipmentTypes);
    });
  }
  videoURL(exercise) { return urlFor(exercise.video, this.baseURL); }
  thumbnailURL(exercise) { return urlFor(exercise.thumbnail, this.baseURL); }
  metadataURL(exercise) { return urlFor(exercise.metadata_file, this.baseURL); }
}
export class ExercisePlayer {
  constructor(video, library, { autoplay = false, loop = true, muted = true, controls = true } = {}) {
    if (!(video instanceof HTMLVideoElement)) throw new TypeError('An HTMLVideoElement is required');
    this.video = video;
    this.library = library;
    this.autoplay = autoplay;
    Object.assign(video, { loop, muted, controls, playsInline: true, preload: 'metadata' });
  }
  load(idOrExercise) {
    const exercise = typeof idOrExercise === 'object' ? idOrExercise : this.library.get(idOrExercise);
    if (!exercise) throw new Error('Unknown Atlante exercise: ' + idOrExercise);
    this.video.pause();
    this.video.src = this.library.videoURL(exercise);
    this.video.poster = this.library.thumbnailURL(exercise);
    this.video.setAttribute('aria-label', exercise.name + ' demonstration');
    this.video.load();
    if (this.autoplay) this.video.play().catch(() => { /* browser autoplay policy; controls remain usable */ });
    return exercise;
  }
  set speed(value) {
    if (!Number.isFinite(value) || value <= 0) throw new RangeError('Playback speed must be positive');
    this.video.playbackRate = value;
  }
  get speed() { return this.video.playbackRate; }
  play() { return this.video.play(); }
  pause() { this.video.pause(); }
  dispose() {
    this.video.pause();
    this.video.removeAttribute('src');
    this.video.removeAttribute('poster');
    this.video.load();
  }
}
