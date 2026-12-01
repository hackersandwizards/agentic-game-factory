import type Phaser from "phaser";
import { addCharacter } from "./cast";
import { shuffled, type Myth } from "./duel";
import { STAFF, type Post } from "./staff";

/** Someone in the building who duels him, and the floor they stand on. */
export interface Person {
  post: Post;
  /** Their myths in this run's order, which the duel plays; `post.myths` stays in written order. */
  myths: Myth[];
  sprite: Phaser.GameObjects.Sprite;
  floor: number;
}

/** Everyone in `STAFF` on their floor, each asking their myths in the order `random` shuffles them. */
export const addStaff = (scene: Phaser.Scene, random: () => number): Person[] =>
  STAFF.flatMap((posts, floor) =>
    posts.map((post) => ({
      post,
      myths: shuffled(post.myths, random),
      floor,
      sprite: addCharacter(scene, post.key, post.x, floor),
    })),
  );
