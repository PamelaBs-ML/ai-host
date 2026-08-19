import { avatarState } from './avatar.js';

const API = '/chat';
const log = document.getElementById('chat-log');
const input = document.getElementById('user-input');
const btn = document.getElementById('send-btn');
const status = document.getElementById('status');

let history = [];

function addMsg(text, role) {
  const div = document.createElement('div');
  div.className = role === 'user' ? 'msg-user' : 'msg-ai';
  div.textContent = role === 'user' ? `You: ${text}` : `AI: ${text}`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

async function send() {
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  btn.disabled = true;
  status.textContent = 'Thinking…';
  addMsg(text, 'user');
  history.push({ role: 'user', content: text });

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, history }),
    });
    const data = await res.json();
    const reply = data.reply;
    history.push({ role: 'assistant', content: reply });
    addMsg(reply, 'ai');
    speak(reply);
  } catch {
    addMsg('⚠ Could not reach the server.', 'ai');
    status.textContent = 'Error';
  } finally {
    btn.disabled = false;
    input.focus();
  }
}

function speak(text) {
  if (!window.speechSynthesis) {
    status.textContent = 'Sofia — Ready';
    return;
  }
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 1.0;
  utt.pitch = 1.4;  // higher pitch = feminine voice

  // Prefer a female voice if available
  const voices = speechSynthesis.getVoices();
  const femaleVoice = voices.find(v =>
    /female|woman|girl|zira|samantha|victoria|karen|moira|fiona|tessa/i.test(v.name)
  );
  if (femaleVoice) utt.voice = femaleVoice;

  utt.onstart = () => {
    avatarState.speaking = true;
    status.textContent = 'Sofia is speaking…';
  };
  utt.onend = utt.onerror = () => {
    avatarState.speaking = false;
    status.textContent = 'Sofia — Ready';
  };
  speechSynthesis.speak(utt);
}

btn.addEventListener('click', send);
input.addEventListener('keydown', e => e.key === 'Enter' && send());
