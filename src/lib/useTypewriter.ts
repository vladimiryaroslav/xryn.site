import { useEffect, useState } from "react";

/** Cycles words with a typing/deleting effect. Static for reduced motion. */
export function useTypewriter(words: readonly string[], typeMs = 78, deleteMs = 38, holdMs = 1650) {
  const [reduce, setReduce] = useState(false);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  useEffect(() => {
    if (reduce) {
      setText(words[0] ?? "");
      return;
    }
    const word = words[index] ?? "";
    let timer: number;

    if (!deleting && text === word) {
      timer = window.setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      timer = window.setTimeout(() => undefined, 120);
    } else if (deleting) {
      timer = window.setTimeout(() => setText(word.slice(0, Math.max(0, text.length - 1))), deleteMs);
    } else {
      timer = window.setTimeout(() => setText(word.slice(0, text.length + 1)), typeMs);
    }

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, words, typeMs, deleteMs, holdMs, reduce]);

  return { text, reduce };
}
