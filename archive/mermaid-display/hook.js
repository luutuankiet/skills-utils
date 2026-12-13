#!/usr/bin/env node
// Archived: the MessageDisplay hook that adds a mermaid.live link under every
// mermaid block on screen. Not registered by the plugin; see README.md here
// for how to turn it on yourself.
//
//   node archive/mermaid-display/hook.js   (stdin: MessageDisplay hook JSON)

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { mermaidEnabled, processBatch } from './mermaid.js';

/**
 * MessageDisplay: add a mermaid.live link line after each mermaid block, on
 * screen only. Anything unexpected, including a payload missing a field,
 * prints nothing, and Claude Code shows the original text.
 */
export function messageDisplay(ev, options = {}) {
  if (!mermaidEnabled()) return null;
  if (!ev || typeof ev !== 'object') return null;
  const { message_id: id, index, final, delta } = ev;
  if (typeof id !== 'string' || !id || !Number.isInteger(index) || index < 0
    || typeof final !== 'boolean' || typeof delta !== 'string') return null;
  let text;
  try {
    text = processBatch({ id, index, final, delta }, options);
  } catch {
    return null;
  }
  return text === null ? null : { hookSpecificOutput: { hookEventName: 'MessageDisplay', displayContent: text } };
}

// Run as a hook: read the payload, print the replacement or nothing.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let out = null;
  try {
    out = messageDisplay(JSON.parse(readFileSync(0, 'utf8')));
  } catch {
    out = null;
  }
  if (out) process.stdout.write(JSON.stringify(out));
}
