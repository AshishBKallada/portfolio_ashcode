export {};

declare global {
  interface Window {
    /** Set by the first-load Loader once it starts fading out. */
    __loaderDone?: boolean;
    /** Set by the home page's ClothLayer once its textures are in (or it gave up). */
    __clothReady?: boolean;
  }
}
