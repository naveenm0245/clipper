import { OUT } from "../config.ts";

/** The picture area of the current render (letterbox bars excluded). Backdrops and patterns stay inside it. */
export type Box = { x: number; y: number; w: number; h: number };
let box: Box = { x: 0, y: 0, w: OUT.w, h: OUT.h };
export function setPictureBox(b?: Box) {
  box = b ?? { x: 0, y: 0, w: OUT.w, h: OUT.h };
}
export const pictureBox = () => box;
export const letterboxed = () => box.h < OUT.h * 0.92 || box.w < OUT.w * 0.92;
