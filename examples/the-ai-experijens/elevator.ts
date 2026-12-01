import type Phaser from "phaser";
import { floorTop, FLOOR_Y, HEIGHT, LIFT_X, WORLD_WIDTH } from "./place";

/** How far from the door's middle he may stand and still ride. */
const LIFT_RANGE = 40;
/** The ride: the new floor fades in from black. */
const FADE = 300;

export const atLift = (hero: Phaser.GameObjects.Sprite) => Math.abs(hero.x - LIFT_X) <= LIFT_RANGE;

/** Takes him to `floor`: he stands on its boards, and the camera shows only that floor's band of the world. */
export function ride(scene: Phaser.Scene, hero: Phaser.GameObjects.Sprite, floor: number) {
  hero.y = floorTop(floor) + FLOOR_Y + 4;
  scene.cameras.main.setBounds(0, floorTop(floor), WORLD_WIDTH, HEIGHT).fadeIn(FADE);
}
