import { STATE_STORAGE_KEY } from "./state-store.js";
import { workspaceColorTones } from "./workspace-colors.js";

function activeWorkspace(state) {
  return state?.groups?.find((group) => group.id === state.activeGroupId);
}

async function loadMark() {
  const response = await fetch(new URL("../icons/icon128.png", import.meta.url));
  return createImageBitmap(await response.blob());
}

function drawIcon(size, mark, [first, second]) {
  const canvas = new OffscreenCanvas(size, size);
  const context = canvas.getContext("2d");
  const inset = size / 16;
  const edge = size - inset;
  context.beginPath();
  context.roundRect(inset, inset, edge - inset, edge - inset, size / 4);
  context.clip();
  context.fillStyle = first;
  context.fillRect(0, 0, size, size);

  if (second) {
    context.beginPath();
    context.moveTo(size, 0);
    context.lineTo(size, size);
    context.lineTo(0, size);
    context.closePath();
    context.fillStyle = second;
    context.fill();
  }

  context.drawImage(mark, 0, 0, size, size);
  return context.getImageData(0, 0, size, size);
}

export function registerWorkspaceToolbar(chromeApi) {
  let updates = Promise.resolve();
  let appliedColor;
  let appliedTitle;
  let mark;

  function refresh() {
    updates = updates.then(async () => {
      const stored = await chromeApi.storage.local.get(STATE_STORAGE_KEY);
      const group = activeWorkspace(stored[STATE_STORAGE_KEY]);
      const title = group ? `HiddenTabby · ${group.name}` : "Open HiddenTabby";
      const color = group ? workspaceColorTones(group.color) : null;
      if (color !== appliedColor) {
        if (color) {
          mark ??= await loadMark();
          const imageData = Object.fromEntries(
            [16, 32, 48].map((size) => [size, drawIcon(size, mark, color)]),
          );
          await chromeApi.action.setIcon({ imageData });
        } else {
          const { default_icon: path } = chromeApi.runtime.getManifest().action;
          await chromeApi.action.setIcon({ path });
        }
        appliedColor = color;
      }
      if (title !== appliedTitle) {
        await chromeApi.action.setTitle({ title });
        appliedTitle = title;
      }
    }).catch((error) => {
      console.error("HiddenTabby toolbar update failed:", error);
    });
    return updates;
  }

  chromeApi.runtime.onInstalled.addListener(refresh);
  chromeApi.runtime.onStartup.addListener(refresh);
  chromeApi.storage.onChanged.addListener((changes, areaName) => {
    const change = changes[STATE_STORAGE_KEY];
    if (areaName !== "local" || !change) return;
    const before = activeWorkspace(change.oldValue);
    const after = activeWorkspace(change.newValue);
    if (before?.color !== after?.color || before?.name !== after?.name) return refresh();
  });
}
