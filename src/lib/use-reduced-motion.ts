"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * 全站统一的减弱动态效果判定。
 *
 * 用 useSyncExternalStore 而不是 useEffect + setState：matchMedia 是
 * 典型的外部数据源，在 effect 里同步 setState 会触发一次额外的级联渲染
 * （ESLint 的 react-hooks/set-state-in-effect 就是在拦这个）。
 * useSyncExternalStore 正是为这类订阅设计的，且天然处理 SSR 快照。
 */

function subscribe(onChange: () => void): () => void {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

/** 服务端没有媒体查询，一律按"不减弱"渲染，客户端挂载后再校正。 */
function getServerSnapshot(): boolean {
  return false;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** 供非 React 环境（如 GSAP 初始化）使用的同步判定。 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(QUERY).matches;
}
