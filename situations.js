import returnToSender from "./ink/return-to-sender.js?v=c2e349f8a46f";
import theLastKey from "./ink/the-last-key.js?v=c2e349f8a46f";
import silentPass from "./ink/silent-pass.js?v=c2e349f8a46f";

function situation(id, name, portrait, phone, wide) {
  return { id, name, portrait, plateURL: new URL(phone, import.meta.url), widePlateURL: new URL(wide, import.meta.url) };
}

export const situations = [
  situation("return-to-sender", "Return to Sender", returnToSender,
    "./ink/return-to-sender-plate.webp?v=c2e349f8a46f", "./ink/return-to-sender-wide.webp?v=c2e349f8a46f"),
  situation("the-last-key", "The Last Key", theLastKey,
    "./ink/the-last-key-plate.webp?v=c2e349f8a46f", "./ink/the-last-key-wide.webp?v=c2e349f8a46f"),
  situation("silent-pass", "Silent Pass", silentPass,
    "./ink/silent-pass-plate.webp?v=c2e349f8a46f", "./ink/silent-pass-wide.webp?v=c2e349f8a46f"),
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
