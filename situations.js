import returnToSender from "./ink/return-to-sender.js?v=f41640b03c89";
import theLastKey from "./ink/the-last-key.js?v=f41640b03c89";
import silentPass from "./ink/silent-pass.js?v=f41640b03c89";
import noEcho from "./ink/no-echo.js?v=f41640b03c89";
import underLoad from "./ink/under-load.js?v=f41640b03c89";
import cardNotPresent from "./ink/card-not-present.js?v=f41640b03c89";
import localExecution from "./ink/local-execution.js?v=f41640b03c89";

function situation(id, name, portrait, phone, wide) {
  return { id, name, portrait, plateURL: new URL(phone, import.meta.url), widePlateURL: new URL(wide, import.meta.url) };
}

export const situations = [
  situation("return-to-sender", "Return to Sender", returnToSender,
    "./ink/return-to-sender-plate.webp?v=f41640b03c89", "./ink/return-to-sender-wide.webp?v=f41640b03c89"),
  situation("the-last-key", "The Last Key", theLastKey,
    "./ink/the-last-key-plate.webp?v=f41640b03c89", "./ink/the-last-key-wide.webp?v=f41640b03c89"),
  situation("silent-pass", "Silent Pass", silentPass,
    "./ink/silent-pass-plate.webp?v=f41640b03c89", "./ink/silent-pass-wide.webp?v=f41640b03c89"),
  situation("no-echo", "No Echo", noEcho,
    "./ink/no-echo-plate.webp?v=f41640b03c89", "./ink/no-echo-wide.webp?v=f41640b03c89"),
  situation("under-load", "Under Load", underLoad,
    "./ink/under-load-plate.webp?v=f41640b03c89", "./ink/under-load-wide.webp?v=f41640b03c89"),
  situation("card-not-present", "Card Not Present", cardNotPresent,
    "./ink/card-not-present-plate.webp?v=f41640b03c89", "./ink/card-not-present-wide.webp?v=f41640b03c89"),
  situation("local-execution", "Local Execution", localExecution,
    "./ink/local-execution-plate.webp?v=f41640b03c89", "./ink/local-execution-wide.webp?v=f41640b03c89"),
];

// A scene and the next shuffled scene may request the same print concurrently.
const pending = new WeakMap();

export function prepareSituation(situation, wide = false) {
  const key = wide === true ? "widePlate" : "plate";
  if (situation[key]) return Promise.resolve(situation[key]);
  if (!pending.has(situation)) pending.set(situation, {});
  const requests = pending.get(situation);
  if (requests[key]) return requests[key];
  const image = new Image();
  image.src = situation[key + "URL"].href;
  requests[key] = image.decode().then(() => {
    if (pending.get(situation) === requests) {
      if (key === "widePlate") {
        // Scene actions sample the phone framing of this same print.
        const centre = document.createElement("canvas");
        centre.width = 1536;
        centre.height = image.height;
        const left = (image.width - centre.width) / 2;
        centre.getContext("2d", { alpha: false }).drawImage(image, -left, 0);
        situation.wideCentre = centre;
      }
      situation[key] = image;
    }
    return image;
  }).catch(() => null).finally(() => delete requests[key]);
  return requests[key];
}

export function releaseSituation(situation) {
  pending.delete(situation);
  delete situation.plate;
  delete situation.widePlate;
  delete situation.wideCentre;
}
