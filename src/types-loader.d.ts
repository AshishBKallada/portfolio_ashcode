export {};

declare global {
  interface Window {
    /** Set by the first-load Loader once it starts fading out. */
    __loaderDone?: boolean;
  }
}
