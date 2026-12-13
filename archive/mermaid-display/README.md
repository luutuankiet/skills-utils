# Archived: mermaid.live links on screen

This was a Claude Code `MessageDisplay` hook. Under every ```` ```mermaid ````
or `~~~mermaid` block in an assistant message, it showed one extra line,
`↳ open diagram N`, linking to the diagram in the mermaid.live editor. The link
was built on your machine (deflate, then base64url into the URL fragment), so
nothing was uploaded until you opened it.

## Why it is no longer registered

Claude Code gives every `MessageDisplay` hook the original text and keeps only
one hook's replacement; the replacements are not chained. Two display hooks on
one host therefore erase each other's edits, chunk by chunk. A display hook has
to own the whole screen, so this one is no longer turned on by default and is
kept here for reference.

## Turning it on yourself

Only do this if no other plugin on the host registers a `MessageDisplay` hook.
Add to `~/.claude/settings.json`, with the path to your copy of this folder:

```json
{
  "hooks": {
    "MessageDisplay": [
      { "hooks": [ { "type": "command", "timeout": 10,
        "command": "node /path/to/skills-utils/archive/mermaid-display/hook.js" } ] }
    ]
  }
}
```

`MCP_PIPER_MERMAID=0` still turns it off, and `MCP_PIPER_MERMAID_WAIT_MS`
(default 3000) still sets how long a chunk waits for the previous chunk's state.

## Files

| file | what |
|---|---|
| `hook.js` | the hook entry point: reads the payload, prints the replacement or nothing |
| `mermaid.js` | URL encoding, the fence scanner, per-chunk state files |
| `mermaid.test.js` | `node --test archive/mermaid-display/mermaid.test.js` |

The design record is `docs/adr/0003-mermaid-links-are-display-only.md`.
