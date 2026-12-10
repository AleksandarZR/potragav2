"use client";

import { RotateCcw } from "lucide-react";

interface ResetButtonProps {
    onReset: () => void;
    disabled?: boolean;
}

export default function ResetButton({ onReset, disabled }: ResetButtonProps) {
    return (
        <button
            type='button'
            onClick={onReset}
            disabled={disabled}
            className='group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-blue-400 to-blue-600 px-10 py-4 text-base font-bold text-white shadow-[0_10px_25px_-5px_rgba(37,99,235,0.45)] ring-1 ring-blue-700/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_-8px_rgba(37,99,235,0.55)] hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 active:translate-y-0 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
        >
            <RotateCcw className='h-5 w-5 transition-transform duration-500 group-hover:-rotate-180' />
            Reset
        </button>
    );
}
