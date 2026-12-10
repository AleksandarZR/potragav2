"use client";

import { X } from "lucide-react";

interface QuestPopupLockedProps {
    open: boolean;
    squareNumber: number | null;
    onCancel: () => void;
}

export default function QuestPopupLocked({ open, squareNumber, onCancel }: QuestPopupLockedProps) {
    if (!open || squareNumber === null) return null;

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
                    <p className='mt-1 text-sm text-indigo-200/80'>Polje je zaključano. <br/>Reši prethodna polja da otključaš ovo.</p>
                </div>
            </div>
        </div>
    );
}
