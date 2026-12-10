"use client";
import { useState } from "react";
import { State } from "@/app/enums/State";

const PALETTE = {
    bg: "bg-gradient-to-br from-rose-400 to-pink-600",
    ring: "ring-pink-900/20",
};

interface QuestSquareProps {
    number: number;
    onClick: (state: State) => void;
    index: number;
    question?: string;
    answerExpected?: string[];
    solvedValue?: string;
    state?: State;
}

export default function QuestSquare({ number, onClick, index, state, question, answerExpected, solvedValue }: QuestSquareProps) {
    const [squareState] = useState<State>(State.LOCKED);

    return (
        <div style={{ animationDelay: `${index * 30}ms` }} className='animate-[fadeUp_0.5s_ease-out_both]'>
            <button
                type='button'
                onClick={() => onClick(squareState)}
                className={`group relative aspect-square w-full cursor-pointer rounded-2xl ${PALETTE.bg} ${PALETTE.ring} shadow-[0_18px_35px_-6px_rgba(15,23,42,0.4),0_10px_15px_-8px_rgba(15,23,42,0.3)] ring-1 transition-all duration-300 ease-out hover:-translate-y-3 hover:scale-[1.18] hover:rotate-[7deg] hover:shadow-[0_40px_70px_-8px_rgba(15,23,42,0.55),0_20px_30px_-10px_rgba(15,23,42,0.4)] hover:brightness-110 hover:ring-2 hover:ring-white/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 active:translate-y-0 active:scale-95 active:rotate-0`}
            >
                <span className='absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-white/20 opacity-60 transition-opacity duration-300 group-hover:opacity-30' />
                <span className='relative flex h-full w-full items-center justify-center text-6xl font-extrabold text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110 sm:text-4xl'>
                    {(state === State.LOCKED || state === State.UNLOCKED) ? number : solvedValue}
                </span>
            </button>
        </div>
    );
}
