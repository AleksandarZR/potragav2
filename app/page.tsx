"use client";

import { useState } from "react";
import { Crown } from "lucide-react";
import PopupLocked from "@/app/components/PopupLocked";
import PopupUnlocked from "@/app/components/PopupUnlocked";
import ResetButton from "@/app/components/ResetButton";
import PopupSolved from "@/app/components/PopupSolved";
import data from "@/app/models/data";
import Field from "@/app/components/Field";
import { State } from "@/app/enums/State";

export default function Home() {
    const [questData, setQuestData] = useState(data);
    const [activeFieldNumber, setActiveFieldNumber] = useState<number | null>(null);
    const [activeFieldState, setActiveFieldState] = useState<State | null>(null);

    const activeQuest = questData.find((item) => item.id === activeFieldNumber);

    const handleConfirm = (value: string) => {
        if (activeFieldNumber === null || activeFieldState !== State.UNLOCKED) return false;

        const activeIndex = questData.findIndex((item) => item.id === activeFieldNumber);
        const currentQuest = questData[activeIndex];
        const normalizedAnswer = value.trim().toLowerCase();

        if (
            !currentQuest ||
            !currentQuest.answerExpected.some((answer) => answer.trim().toLowerCase() === normalizedAnswer)
        ) {
            return false;
        }

        const nextQuestId = questData[activeIndex + 1]?.id;
        setQuestData((currentData) =>
            currentData.map((item) => {
                if (item.id === activeFieldNumber) return { ...item, state: State.SOLVED };
                if (item.id === nextQuestId && item.state === State.LOCKED) {
                    return { ...item, state: State.UNLOCKED };
                }
                return item;
            }),
        );
        setActiveFieldNumber(null);
        setActiveFieldState(null);
        return true;
    };

    const handleReset = async () => {
       
    };

    return (
        <div className='relative flex min-h-screen flex-col items-center overflow-hidden px-4 py-10 sm:py-14'>
            <div className='absolute inset-0 quest-background' />

            <header className='relative z-10 mb-8 text-center sm:mb-10'>
                <div className='mb-3 flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-widest text-blue-700/70'>
                    <Crown className='h-4 w-4' />
                    <span>Započni Avanturu</span>
                    <Crown className='h-4 w-4' />
                </div>
                <h1 className='bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-5xl leading-tight font-extrabold tracking-tight text-transparent sm:text-6xl'>
                    Potraga
                </h1>
            </header>

            <main className='relative z-10 w-full max-w-3xl flex-1'>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5'>
                    {questData.map((item) => (
                        <Field
                            key={item.id}
                            number={item.id}
                            index={item.id}
                            onClick={() => {
                                setActiveFieldNumber(item.id);
                                setActiveFieldState(item.state);
                            }}
                            solvedValue={item.solvedValue}
                            state={item.state}
                        />
                    ))}
                </div>
            </main>

            <footer className='relative z-10 mt-10 sm:mt-14'>
                <ResetButton onReset={handleReset} />
            </footer>

            {activeFieldState === State.LOCKED ? (
                <PopupLocked
                    open={activeFieldNumber !== null}
                    squareNumber={activeFieldNumber}
                    onCancel={() => {
                        setActiveFieldNumber(null);
                        setActiveFieldState(null);
                    }}
                />
            ) : activeFieldState === State.UNLOCKED ? (
                <PopupUnlocked
                    open={activeFieldNumber !== null}
                    squareNumber={activeFieldNumber}
                    question={activeQuest?.question ?? ""}
                    initialValue=""
                    onConfirm={handleConfirm}
                    onCancel={() => {
                        setActiveFieldNumber(null);
                        setActiveFieldState(null);
                    }}
                />
            ) : activeFieldState === State.SOLVED ? (
                <PopupSolved
                    open={activeFieldNumber !== null}
                    squareNumber={activeFieldNumber}
                    onCancel={() => {
                        setActiveFieldNumber(null);
                        setActiveFieldState(null);
                    }}
                />
            ) : null}
        </div>
    );
}
