"use client";

import { useSyncExternalStore } from "react";

/**
 * 訪客稱呼：存在瀏覽器 localStorage，下次進站會直接顯示，不會再問
 *
 * - null      → 還沒問過（會跳出歡迎視窗）
 * - ""        → 選擇略過
 * - "王小姐"  → 已填寫
 * - undefined → 伺服器端渲染中，還不知道（什麼都先不顯示）
 */

const KEY = "wax-visitor-name";
const EVENT = "visitor-name-change";
export const MAX_NAME_LENGTH = 20;

// 萬一瀏覽器不能用 localStorage（例如部分無痕模式），就退回只存在記憶體中
let memoryName: string | null = null;

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback); // 其他分頁修改時同步
  window.addEventListener(EVENT, callback); // 同一頁其他元件修改時同步
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
};

const getSnapshot = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return memoryName;
  }
};

export function useVisitorName(): string | null | undefined {
  return useSyncExternalStore(subscribe, getSnapshot, () => undefined);
}

export function setVisitorName(name: string | null) {
  const value = name === null ? null : name.trim().slice(0, MAX_NAME_LENGTH);
  memoryName = value;
  try {
    if (value === null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
