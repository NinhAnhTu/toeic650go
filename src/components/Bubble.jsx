import { LETTERS } from '../content/indexer.js';

/*
  Ô tròn trên phiếu trả lời.
  state: 'empty' | 'filled' | 'correct' (tô đúng) | 'wrong' (tô sai, gạch đỏ) | 'key' (đáp án đúng bạn chưa tô)
*/
export default function Bubble({ index, label, state = 'empty', size, as: Tag = 'span', className = '', ...props }) {
  const cls = ['bubble'];
  if (size === 'sm') cls.push('sm');
  if (state === 'filled' || state === 'correct' || state === 'wrong') cls.push('filled');
  if (state === 'correct') cls.push('correct-ring');
  if (state === 'wrong') cls.push('slashed');
  if (state === 'key') cls.push('answer-key');
  return (
    <Tag className={`${cls.join(' ')} ${className}`} {...props}>
      {label ?? LETTERS[index]}
    </Tag>
  );
}
