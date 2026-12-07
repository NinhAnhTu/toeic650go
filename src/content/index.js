import { buildIndex } from './indexer.js';

/*
  Mỗi file ./days/day-NN.js là một ngày học, được build thành một chunk riêng.
  Thêm ngày mới thì trình duyệt chỉ tải thêm chunk đó, phần còn lại vẫn dùng cache.
  loadContent() chạy một lần trước khi render app (xem main.jsx).
*/
const loaders = import.meta.glob('./days/day-*.js');

// Danh sách ngày đã có nội dung, biết ngay lúc build mà không cần tải file
export const DAY_NUMBERS = Object.keys(loaders)
  .map((k) => Number(k.match(/day-(\d+)\.js$/)[1]))
  .sort((a, b) => a - b);

export let DAYS = [];
export let DAY_MAP = {};
export let SETS = {};
export let QUESTIONS = {};

let loading = null;

export function loadContent() {
  loading ??= Promise.all(Object.values(loaders).map((load) => load())).then((mods) => {
    DAYS = mods.map((m) => m.default).sort((a, b) => a.day - b.day);
    DAY_MAP = Object.fromEntries(DAYS.map((d) => [d.day, d]));
    const index = buildIndex(DAYS);
    SETS = index.sets;
    QUESTIONS = index.questions;
  });
  return loading;
}

export const getDay = (n) => DAY_MAP[n] ?? null;
export const getSet = (id) => SETS[id] ?? null;
export const hasDay = (n) => DAY_NUMBERS.includes(n);
