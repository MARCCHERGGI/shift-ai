#!/usr/bin/env node
/**
 * shift-ai CLI — Query AI from your terminal
 *
 * Usage:
 *   shift-ai "What is the meaning of life?"
 *   shift-ai --model gemma3:12b "Write a haiku"
 *   shift-ai --key sk_your_key "Hello"
 *   SHIFT_AI_KEY=sk_xxx shift-ai "prompt"
 */

import ShiftAI from './index.mjs';

const args = process.argv.slice(2);
const getFlag = (f) => { const i = args.indexOf(f); if (i > -1) { const v = args[i+1]; args.splice(i, 2); return v; } return null; };

const key = getFlag('--key') || process.env.SHIFT_AI_KEY;
const model = getFlag('--model') || 'qwen2.5:3b';
const base = getFlag('--base');
const prompt = args.join(' ');

if (!prompt) {
  console.log(`
  shift-ai — Cheap AI from your terminal

  Usage: shift-ai [--model MODEL] [--key KEY] "your prompt"

  Models: gemma3:4b, qwen2.5:3b, qwen2.5:7b, gemma3:12b
  Pricing: $2/1000 requests, $5/5000, $15/20000, $49/100000

  Get a key: curl -X POST https://api.shiftai.dev/trial
  `);
  process.exit(0);
}

if (!key) {
  console.error('No API key. Set SHIFT_AI_KEY or use --key. Get a free trial: curl -X POST https://api.shiftai.dev/trial');
  process.exit(1);
}

const ai = new ShiftAI(key, base);
try {
  const res = await ai.generate(prompt, model);
  console.log(res.response);
} catch (e) {
  console.error('Error:', e.message);
}
