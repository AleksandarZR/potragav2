"use client";
import { State } from "@/app/enums/State";

const PALETTE = {
    bg: "bg-gradient-to-br from-rose-400 to-pink-600",
    ring: "ring-pink-900/20",
};

interface FieldProps {
    number: number;
    onClick: (state: State) => void;
    index: number;
    solvedValue?: string;
    state: State;
    isCentered?: boolean;
}

export default function Field({ number, onClick, index, state, solvedValue, isCentered = false }: FieldProps) {
    return (
        <div
            data-field-number={number}
            style={{ animationDelay: `${index * 30}ms` }}
            className={`relative z-0 animate-[fadeUp_0.5s_ease-out_both] hover:z-50 ${isCentered ? "field-centered" : ""}`}
        >
            <button
                type='button'
                onClick={() => onClick(state)}
                className={`field-tile group relative aspect-square w-full transform-gpu cursor-pointer rounded-2xl ${PALETTE.bg} ${PALETTE.ring} shadow-[0_18px_35px_-6px_rgba(15,23,42,0.4),0_10px_15px_-8px_rgba(15,23,42,0.3)] ring-1 transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-[1.18] hover:rotate-[7deg] hover:shadow-[0_40px_70px_-8px_rgba(15,23,42,0.55),0_20px_30px_-10px_rgba(15,23,42,0.4)] hover:brightness-110 hover:ring-2 hover:ring-white/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 active:translate-y-0 active:scale-95 active:rotate-0`}
            >
                <span className='absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-white/20 opacity-60 transition-opacity duration-1000 ease-in-out group-hover:opacity-30' />
                <span className={`relative flex h-full w-full items-center justify-center font-extrabold text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out group-hover:scale-110 ${state === State.SOLVED ? "field-solved-text px-3 text-2xl leading-tight sm:text-xl" : "text-7xl sm:text-6xl md:text-5xl"}`}>
                    {(state === State.LOCKED || state === State.UNLOCKED) ? number : solvedValue}
                </span>
            </button>
        </div>
    );
}
