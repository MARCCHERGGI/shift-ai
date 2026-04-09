/**
 * Shift AI SDK — Cheap, fast AI inference
 *
 * Usage:
 *   import ShiftAI from 'shift-ai';
 *   const ai = new ShiftAI('sk_your_key');
 *   const res = await ai.generate('Hello world');
 *   const chat = await ai.chat([{ role: 'user', content: 'Hi' }]);
 */

const DEFAULT_BASE = 'https://api.shiftai.dev';

export default class ShiftAI {
  constructor(apiKey, baseUrl) {
    if (!apiKey) throw new Error('API key required. Get one at https://api.shiftai.dev/buy');
    this.apiKey = apiKey;
    this.baseUrl = (baseUrl || DEFAULT_BASE).replace(/\/$/, '');
  }

  async _request(path, body) {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    return res.json();
  }

  async generate(prompt, model = 'qwen2.5:3b') {
    return this._request('/v1/generate', { prompt, model });
  }

  async chat(messages, model = 'qwen2.5:3b') {
    return this._request('/v1/chat/completions', { messages, model });
  }

  async balance() {
    const res = await fetch(`${this.baseUrl}/v1/balance`, {
      headers: { 'Authorization': `Bearer ${this.apiKey}` }
    });
    return res.json();
  }

  static models = ['gemma3:4b', 'qwen2.5:3b', 'qwen2.5:7b', 'gemma3:12b'];
}
