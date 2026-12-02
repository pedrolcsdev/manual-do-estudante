"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface LoaderProps {
  size?: number;
  text?: string;
  exiting?: boolean;
}

export function Component({ size = 180, text = "Generating", exiting = false }: LoaderProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const overlay = dialog.current;
    overlay?.showModal();
    return () => overlay?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={text}
      onCancel={(event) => event.preventDefault()}
      data-exiting={exiting}
      className="backdrop:bg-transparent fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none bg-linear-to-b from-[#1a3379] via-[#0f172a] to-black text-white dark:from-gray-100 dark:via-gray-200 dark:to-gray-300 dark:text-gray-800"
    >
      <header className="absolute inset-x-0 top-0 border-b border-white/20 bg-blue/80 text-white">
        <div className="header-inner mx-auto max-w-6xl px-6 md:px-5">
          <Image src="/images/ceuma-logo-white.png" alt="Universidade CEUMA" width={151} height={34} className="h-auto" />
          <span className="text-sm font-medium">Painel de setores</span>
        </div>
      </header>
      <div className="flex h-full items-center justify-center pt-20">
        <div
          role="status"
          className="relative flex max-w-[90vw] select-none items-center justify-center font-semibold"
          style={{ width: size, height: size }}
        >
          <span className="sr-only">{text}</span>
          <div aria-hidden="true" className="whitespace-pre">
            {Array.from(text).map((letter, index) => (
              <span
                key={index}
                className="loader-letter inline-block"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {letter}
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="loader-circle absolute inset-0 rounded-full" />
        </div>
      </div>

      <style jsx>{`
        dialog { transition: opacity 250ms ease-out; }
        dialog[data-exiting="true"] { opacity: 0; }

        @keyframes loaderCircle {
          0% {
            transform: rotate(90deg);
            box-shadow: 0 6px 12px #38bdf8 inset, 0 12px 18px #005dff inset,
              0 36px 36px #1e40af inset, 0 0 3px 1.2px #38bdf84d, 0 0 6px 1.8px #005dff33;
          }
          50% {
            transform: rotate(270deg);
            box-shadow: 0 6px 12px #60a5fa inset, 0 12px 6px #0284c7 inset,
              0 24px 36px #005dff inset, 0 0 3px 1.2px #38bdf84d, 0 0 6px 1.8px #005dff33;
          }
          100% {
            transform: rotate(450deg);
            box-shadow: 0 6px 12px #4dc8fd inset, 0 12px 18px #005dff inset,
              0 36px 36px #1e40af inset, 0 0 3px 1.2px #38bdf84d, 0 0 6px 1.8px #005dff33;
          }
        }

        @keyframes loaderLetter {
          0%, 100% { opacity: 0.4; }
          20% { opacity: 1; transform: scale(1.15); }
          40% { opacity: 0.7; transform: none; }
        }

        .loader-circle {
          animation: loaderCircle 5s linear infinite;
        }

        .loader-letter {
          animation: loaderLetter 3s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          dialog { transition: none; }
          .loader-circle {
            animation: none;
            box-shadow: 0 0 20px #38bdf8 inset;
          }
          .loader-letter { animation: none; }
        }
      `}</style>
    </dialog>
  );
}
