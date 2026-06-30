// Page settings
import candidates from "$lib/data/lobby.json";
// These values are passed to the layout to control what appears on the page.
export function load() {
  return {
    candidates
  };
}
