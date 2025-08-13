const subscribers = new Set();

/**
 * @param {string} msg - The message to display
 * @param {"success" | "error" | "info"} type - Optional message type for styling
 */
export function logToVisualConsole(msg, type = "info") {
  subscribers.forEach(cb => cb({ msg, type }));
}

export function subscribeToVisualConsole(cb) {
  subscribers.add(cb);
  return () => subscribers.delete(cb);
}
