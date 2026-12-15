import { describe, expect, it } from 'vitest';
import { pickVoice } from '../src/hooks/useSpeech.js';

const v = (name, lang) => ({ name, lang, voiceURI: name, localService: true });

describe('chọn giọng đọc của máy', () => {
  it('bỏ qua giọng robot của iPhone', () => {
    const ios = [v('Albert', 'en-US'), v('Fred', 'en-US'), v('Reed (English (US))', 'en-US'), v('Samantha', 'en-US')];
    for (const s of ['M', 'W', 'N']) expect(pickVoice(ios, 'us', s).name).toBe('Samantha');
  });

  it('vẫn dùng giọng người học tự chọn', () => {
    const list = [v('Fred', 'en-US'), v('Samantha', 'en-US')];
    expect(pickVoice(list, 'us', 'N', { us: 'Fred' }).name).toBe('Fred');
  });
});
