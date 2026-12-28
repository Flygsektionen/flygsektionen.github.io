"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Small "i" marker that shows a hint text above it.
// Desktop: shown while hovering. Touch: tap to open, tap anywhere else to close.
// Renders nothing if the text is empty, so a hint can be turned off from the locale files.
export default function Hint({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const [shiftX, setShiftX] = useState(0);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const lastPointer = useRef('');

  // Keep the bubble inside the screen horizontally
  useLayoutEffect(() => {
    if (!open || !bubbleRef.current) {
      setShiftX(0);
      return;
    }
    const margin = 8;
    // Not window.innerWidth: on Android it grows when the bubble itself sticks out of the screen
    const screenWidth = document.documentElement.clientWidth;
    const rect = bubbleRef.current.getBoundingClientRect();
    const left = rect.left - shiftX;
    const right = rect.right - shiftX;
    if (left < margin) setShiftX(margin - left);
    else if (right > screenWidth - margin) setShiftX(screenWidth - margin - right);
    else setShiftX(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, text]);

  // Close when tapping/clicking outside
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  if (!text) return null;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex shrink-0 items-center mx-1"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(true); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOpen(false); }}
    >
      <button
        type="button"
        aria-label={text}
        onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
        onClick={() => {
          // With a mouse the hover already opened it, so a click shouldn't close it again
          if (lastPointer.current === 'mouse') setOpen(true);
          else setOpen((o) => !o);
          lastPointer.current = '';
        }}
        onBlur={() => setOpen(false)}
        className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-500 text-xs font-bold italic font-serif text-gray-600 dark:border-gray-400 dark:text-gray-300 cursor-help select-none hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        i
      </button>

      {open && (
        <span
          ref={bubbleRef}
          role="tooltip"
          style={{ transform: `translateX(calc(-50% + ${shiftX}px))` }}
          className="absolute bottom-full left-1/2 mb-2 z-50 w-max max-w-64 rounded-lg bg-gray-800 px-3 py-2 text-left text-sm font-normal not-italic text-white shadow-lg dark:bg-gray-200 dark:text-gray-900 whitespace-normal pointer-events-none"
        >
          {text}
        </span>
      )}
    </span>
  );
}
