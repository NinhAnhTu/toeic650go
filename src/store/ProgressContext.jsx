import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { addDays, toKey } from '../lib/dates.js';
import { review } from '../lib/leitner.js';
import { activeDay } from '../lib/analytics.js';

const KEY = 'toeic650go/v1';
export const STORAGE_KEY = KEY;

const today = toKey();
export const EMPTY = {
  version: 1,
  startDate: today,
  examDate: addDays(today, 29),
  attempts: [],
  mistakes: {},
  vocab: {},
  days: {},
  studyLog: {},
  ets: [],
  drafts: {},
  notes: {},
  myWords: {},
  settings: { rate: 0.95, voices: {}, strictListening: true, target: 650 },
};

const Ctx = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useLocalStorage(KEY, EMPTY);

  // Bổ sung trường mới nếu dữ liệu cũ thiếu
  useEffect(() => {
    setState((s) => ({ ...EMPTY, ...s, settings: { ...EMPTY.settings, ...(s?.settings ?? {}) } }));
  }, [setState]);

  const logStudy = (s) => ({ ...s.studyLog, [toKey()]: true });

  const markStep = useCallback(
    (day, step, value = true) =>
      setState((s) => ({
        ...s,
        days: { ...s.days, [day]: { ...(s.days[day] ?? {}), [step]: value, opened: true } },
        studyLog: value ? logStudy(s) : s.studyLog,
      })),
    [setState]
  );

  const openDay = useCallback(
    (day) =>
      setState((s) =>
        s.days[day]?.opened ? s : { ...s, days: { ...s.days, [day]: { ...(s.days[day] ?? {}), opened: true } } }
      ),
    [setState]
  );

  const saveDraft = useCallback(
    (setId, draft) => setState((s) => ({ ...s, drafts: { ...s.drafts, [setId]: draft } })),
    [setState]
  );

  const clearDraft = useCallback(
    (setId) =>
      setState((s) => {
        const drafts = { ...s.drafts };
        delete drafts[setId];
        return { ...s, drafts };
      }),
    [setState]
  );

  // Lưu một lần làm bài và cập nhật Sổ lỗi.
  // results: [{ qid, part, tag, choice, correct }]
  const addAttempt = useCallback(
    (attempt, results) =>
      setState((s) => {
        const mistakes = { ...s.mistakes };
        for (const r of results) {
          const prev = mistakes[r.qid];
          if (!r.correct) {
            mistakes[r.qid] = {
              qid: r.qid,
              setId: attempt.setId,
              part: r.part,
              tag: r.tag,
              count: (prev?.count ?? 0) + 1,
              lastChoice: r.choice,
              lastAt: attempt.at,
              rightStreak: 0,
              mastered: false,
            };
          } else if (prev) {
            const rightStreak = (prev.rightStreak ?? 0) + 1;
            mistakes[r.qid] = { ...prev, rightStreak, mastered: rightStreak >= 2, lastAt: attempt.at };
          }
        }
        const drafts = { ...s.drafts };
        delete drafts[attempt.setId];
        // Bài làm lại câu sai không thuộc ngày nào: tính cho ngày đang học dở
        if (!attempt.day && attempt.step === 'review') attempt = { ...attempt, day: activeDay(s) };
        const days = attempt.day
          ? {
              ...s.days,
              [attempt.day]: { ...(s.days[attempt.day] ?? {}), [attempt.step ?? 'practice']: true, opened: true },
            }
          : s.days;
        return { ...s, attempts: [...s.attempts, attempt], mistakes, drafts, days, studyLog: logStudy(s) };
      }),
    [setState]
  );

  const setMastered = useCallback(
    (qid, mastered) =>
      setState((s) =>
        s.mistakes[qid] ? { ...s, mistakes: { ...s.mistakes, [qid]: { ...s.mistakes[qid], mastered } } } : s
      ),
    [setState]
  );

  const reviewWord = useCallback(
    (key, remembered) =>
      setState((s) => ({
        ...s,
        vocab: { ...s.vocab, [key]: review(s.vocab[key], remembered) },
        studyLog: logStudy(s),
      })),
    [setState]
  );

  // Tô sáng và ghi chú trên đoạn văn, transcript. scope: id nhóm câu
  const addNote = useCallback(
    (scope, note) =>
      setState((s) => ({
        ...s,
        notes: { ...s.notes, [scope]: [...(s.notes?.[scope] ?? []).filter((n) => n.text !== note.text), note] },
      })),
    [setState]
  );

  const removeNote = useCallback(
    (scope, id) =>
      setState((s) => ({
        ...s,
        notes: { ...s.notes, [scope]: (s.notes?.[scope] ?? []).filter((n) => n.id !== id) },
      })),
    [setState]
  );

  // Từ người học tự lưu khi đọc bài; ôn chung với flashcard
  const saveWord = useCallback(
    (word) => setState((s) => ({ ...s, myWords: { ...s.myWords, [word.key]: word }, studyLog: logStudy(s) })),
    [setState]
  );

  const removeWord = useCallback(
    (key) =>
      setState((s) => {
        const myWords = { ...s.myWords };
        delete myWords[key];
        const vocab = { ...s.vocab };
        delete vocab[key];
        return { ...s, myWords, vocab };
      }),
    [setState]
  );

  const saveEts = useCallback(
    (entry) =>
      setState((s) => {
        const exists = s.ets.some((e) => e.id === entry.id);
        const ets = exists ? s.ets.map((e) => (e.id === entry.id ? entry : e)) : [...s.ets, entry];
        return { ...s, ets, studyLog: entry.gradedAt ? logStudy(s) : s.studyLog };
      }),
    [setState]
  );

  const deleteEts = useCallback((id) => setState((s) => ({ ...s, ets: s.ets.filter((e) => e.id !== id) })), [setState]);

  const updateSettings = useCallback(
    (patch) => setState((s) => ({ ...s, settings: { ...s.settings, ...patch } })),
    [setState]
  );

  const update = useCallback((patch) => setState((s) => ({ ...s, ...patch })), [setState]);

  const importData = useCallback(
    (data) => setState({ ...EMPTY, ...data, settings: { ...EMPTY.settings, ...(data.settings ?? {}) } }),
    [setState]
  );

  const reset = useCallback(
    () => setState({ ...EMPTY, startDate: toKey(), examDate: addDays(toKey(), 29) }),
    [setState]
  );

  const value = useMemo(
    () => ({
      state,
      markStep,
      openDay,
      saveDraft,
      clearDraft,
      addAttempt,
      setMastered,
      reviewWord,
      addNote,
      removeNote,
      saveWord,
      removeWord,
      saveEts,
      deleteEts,
      updateSettings,
      update,
      importData,
      reset,
    }),
    [
      state,
      markStep,
      openDay,
      saveDraft,
      clearDraft,
      addAttempt,
      setMastered,
      reviewWord,
      addNote,
      removeNote,
      saveWord,
      removeWord,
      saveEts,
      deleteEts,
      updateSettings,
      update,
      importData,
      reset,
    ]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useProgress phải nằm trong ProgressProvider');
  return ctx;
}
