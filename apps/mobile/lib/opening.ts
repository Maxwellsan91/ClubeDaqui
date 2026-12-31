let finish: () => void;

// Resolves when the opening is over, so animations below it wait to be seen.
export const opened = new Promise<void>((resolve) => {
  finish = resolve;
});

export function finishOpening() {
  finish();
}
