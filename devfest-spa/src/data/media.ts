// Registro de espacios multimedia: Home 2 + 4 ponencias x (4 + EXTRA_PHOTOS) + Conclusiones 2.
// Coloca los archivos en /public/media con el nombre indicado, o cambia `src` por una URL (YouTube incluido).
import { L } from "./i18n";

export interface MediaSlotDef { id: string; type: "image" | "video"; src: string; label: L }

// Fotos extra por ponencia, ubicadas debajo del video (img4, img5, ...). Pon 0 para volver a 4 espacios por ponencia.
export const EXTRA_PHOTOS = 4;

// Espacios pequeños (cuadrados, en fila de 3) debajo de las fotos extra: s1-small1.jpg, s1-small2.jpg...
// Pon 0 para quitarlos.
export const SMALL_PHOTOS = 3;

const session = (n: number): MediaSlotDef[] => [
  { id: `s${n}-img1`, type: "image", src: `/media/s${n}-img1.jpg`, label: { es: `Sesión ${n} · imagen 1`, en: `Session ${n} · image 1` } },
  { id: `s${n}-img2`, type: "image", src: `/media/s${n}-img2.jpg`, label: { es: `Sesión ${n} · imagen 2`, en: `Session ${n} · image 2` } },
  { id: `s${n}-img3`, type: "image", src: `/media/s${n}-img3.jpg`, label: { es: `Sesión ${n} · imagen 3`, en: `Session ${n} · image 3` } },
  { id: `s${n}-video`, type: "video", src: `/media/s${n}-video.mp4`, label: { es: `Sesión ${n} · video`, en: `Session ${n} · video` } },
  ...Array.from({ length: EXTRA_PHOTOS }, (_, i): MediaSlotDef => {
    const k = i + 4;
    return { id: `s${n}-img${k}`, type: "image", src: `/media/s${n}-img${k}.jpg`, label: { es: `Sesión ${n} · imagen ${k}`, en: `Session ${n} · image ${k}` } };
  }),
  ...Array.from({ length: SMALL_PHOTOS }, (_, i): MediaSlotDef => ({
    id: `s${n}-small${i + 1}`, type: "image", src: `/media/s${n}-small${i + 1}.jpg`,
    label: { es: `Sesión ${n} · foto pequeña ${i + 1}`, en: `Session ${n} · small photo ${i + 1}` },
  })),
];

export const MEDIA_SLOTS: MediaSlotDef[] = [
  { id: "home-image", type: "image", src: "/media/devfest.png", label: { es: "Portada · imagen", en: "Cover · image" } },
  { id: "home-image2", type: "image", src: "/media/home-image2.jpg", label: { es: "Portada · imagen 2", en: "Cover · image 2" } },
  ...session(1), ...session(2), ...session(3), ...session(4),
  { id: "end-image", type: "image", src: "/media/end-image.jpg", label: { es: "Cierre · imagen", en: "Closing · image" } },
  { id: "end-video", type: "video", src: "/media/end-video.mp4", label: { es: "Cierre · video", en: "Closing · video" } },
];
