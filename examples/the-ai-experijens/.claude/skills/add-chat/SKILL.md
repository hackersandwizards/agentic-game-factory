---
name: add-chat
description: Adds a chat, the short talk with choices before an opponent's first duel, to The AI ExperiJENS. Use for "add a chat", "give <character> a chat", "talk before the duel".
---

# Add a chat

A chat is a `Chat` in `CHATS` in `examples/the-ai-experijens/chat.ts`, keyed by the opponent's
texture key: their `opener`, then two to four `choices`, each a line he says and the opponent's
`reply` to it. Every choice ends in the same duel. The scene looks the chat up by who stands in
range, and `chat.test.ts` checks every entry of `CHATS`.

1. Ask the person for the opener and each choice and reply, or write placeholders under the file's
   `TODO(Jens)` line. Lengths: `opener` and `reply` at most 76 letters (two lines of 38), `say` at
   most 37 (one panel line after its margin letter). Keep lines short: a branch is text only some
   players read. Done when the opponent's key is in `CHATS` and `bun run build` passes.
2. Run `bun run vitest run examples/the-ai-experijens/chat.test.ts`. Done when it passes; make one
   line too long once and see it fail.
3. Take screenshots with the `playtest` skill: walk to the opponent, Space, then Return and Space
   through the chat. Done when each screenshot shows its line whole, above the speaker in their
   colour, and the choices in the panel.
