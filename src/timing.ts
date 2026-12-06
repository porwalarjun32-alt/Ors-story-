// All scene boundaries (in seconds) synced to AUD-20261205-WA0000.mp3 (121.73 s).
// Change a number here and the whole video re-times itself.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 3652; // 121.73 s

export const AUDIO_FILE = 'AUD-20261205-WA0000.mp3';

// start second of each scene; the last scene runs to the end of the audio.
export const SCENE_STARTS = [
  0, 5.2, 10.4, 16.4, 23.6, 31.9, 43.6, 54.6, 64.8, 75.4, 86.2, 97.5, 101.6, 107.8, 112.4,
];

export const sceneRange = (i: number): {from: number; duration: number} => {
  const from = Math.round(SCENE_STARTS[i] * FPS);
  const to =
    i + 1 < SCENE_STARTS.length ? Math.round(SCENE_STARTS[i + 1] * FPS) : DURATION_FRAMES;
  return {from, duration: to - from};
};
