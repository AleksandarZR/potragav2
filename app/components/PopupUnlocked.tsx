"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface QuestPopupProps {
    open: boolean;
    squareNumber: number | null;
    question: string;
    initialValue: string;
    onConfirm: (value: string) => boolean;
    onCancel: () => void;
}

export default function QuestPopup({ open, squareNumber, question, initialValue, onConfirm, onCancel }: QuestPopupProps) {
    const [value, setValue] = useState(initialValue);
    const [error, setError] = useState<string | null>(null);

    if (!open || squareNumber === null) return null;

    const handleConfirm = () => {
        setError(onConfirm(value) ? null : "Netačan odgovor. Pokušaj ponovo.");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleConfirm();
        if (e.key === "Escape") onCancel();
    };

    return (
        <div
            className='fixed inset-0 z-50 flex items-center justify-center p-4'
            role='dialog'
            aria-modal='true'
            aria-label={`Square ${squareNumber}`}
        >
            <button
                type='button'
                aria-label='Close'
                onClick={onCancel}
                className='absolute inset-0 cursor-default bg-fuchsia-950/60 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]'
            />
            <div className='relative w-full max-w-sm rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 p-[2px] shadow-[0_25px_60px_-12px_rgba(139,92,246,0.6)] animate-[popIn_0.25s_cubic-bezier(0.34,1.56,0.64,1)]'>
                <div className='relative rounded-[22px] bg-gradient-to-br from-slate-900 to-indigo-950 p-6'>
                    <div className='absolute -top-10 left-1/2 h-20 w-40 -translate-x-1/2 rounded-full bg-fuchsia-500/40 blur-3xl' />

                    <button
                        type='button'
                        onClick={onCancel}
                        aria-label='Close popup'
                        className='absolute right-4 top-4 z-10 rounded-full p-1.5 text-white/60 transition-all duration-200 hover:rotate-90 hover:bg-white/10 hover:text-white'
                    >
                        <X className='h-4 w-4' />
                    </button>

                    <h2 className='bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-xl font-bold text-transparent'>
                        Polje {squareNumber}
                    </h2>
                    <p className='mt-1 text-sm text-indigo-200/80'>{question}</p>

                    <input
                        type='text'
                        autoFocus
                        value={value}
                        onChange={(e) => {
                            setValue(e.target.value);
                            setError(null);
                        }}
                        onKeyDown={handleKeyDown}
                        placeholder='Upiši nešto...'
                        className='mt-4 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-indigo-300/50 shadow-inner backdrop-blur transition-all duration-200 outline-none focus:border-fuchsia-400/60 focus:bg-white/15 focus:ring-2 focus:ring-fuchsia-400/40'
                    />
                    {error && <p className='mt-2 text-sm text-rose-300' role='alert'>{error}</p>}

                    <div className='mt-6 flex justify-between gap-1 md:gap-3'>
                        <button
                            type='button'
                            onClick={onCancel}
                            className='rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-indigo-100 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15 hover:shadow active:translate-y-0'
                        >
                            Otkaži
                        </button>
                        <button
                            type='button'
                            onClick={handleConfirm}
                            className='rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2 text-sm font-bold text-white shadow-[0_6px_20px_-4px_rgba(251,146,60,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:translate-y-0'
                        >
                            OK
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
