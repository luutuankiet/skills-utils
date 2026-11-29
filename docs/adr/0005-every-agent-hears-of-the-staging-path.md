# Every agent hears of the staging path, worded by what is known about it

Refines point 5 of
`docs/adr/0004-worktree-writes-go-through-a-full-path-staging-folder.md`, which
gave the staging hint only to a session or subagent whose start folder is a
linked worktree.

## Context

A root session that starts in the main checkout and then calls `EnterWorktree`
is refused writes outside its new worktree, but its start note was written
before it moved, so it never heard of `~/.piper/abs`. Claude Code raises no
failure event for the refusal, so no hook can answer it afterwards. Other
refusals of the same kind, not yet seen, would be just as silent.

Giving every session the full two-line hint was rejected: it says "outside this
worktree", which is false in a main checkout, and agents told of the path
over-use it, sending ordinary writes through staging and its permission prompts.

## Decision

1. Start folder is a linked worktree: the two-line hint, as before.
2. `PostToolUse` on `EnterWorktree`: the same two-line hint. A nested run
   (Claude Code, 2026-11-29) showed the hook fires with `tool_name`
   `EnterWorktree`, `cwd` already the new worktree, and its
   `additionalContext` reaching the model.
3. Anywhere else: one line that names the refusal as its condition, so an agent
   whose writes go through has nothing to act on.

## Consequences

- Every session carries one more line of start context.
- An agent refused for a reason no hook knows about still has a way out.
