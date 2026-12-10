"use client";

import { useCallback, useEffect, useState } from "react";
import { Crown } from "lucide-react";
import QuestPopupUnlocked from "@/app/components/QuestPopupUnlocked";
import ResetButton from "@/app/components/ResetButton";
import QuestPopupLocked from "@/app/components/QuestPopupLocked";
import data from "@/app/models/data";
import QuestSquare from "./components/QuestSquare";
import { State } from "@/app/enums/State";
import QuestPopupSolved from "./components/QuestPopupSolved";

export default function Home() {
    const [activeSquare, setActiveSquare] = useState<number | null>(null);
    const [activeSquareState, setActiveSquareState] = useState<State | null>(null);

    // const load = useCallback(async () => {
    //     const { data, error } = await getSupabase().from("squares").select("number, text");
    //     if (!error && data) {
    //         setTexts(Object.fromEntries((data as SquareRow[]).map((row) => [row.number, row.text])));
    //     }
    // }, []);

    // useEffect(() => {
    //     load();
    // }, [load]);

    const handleConfirm = async (value: string) => {
        // if (activeSquare === null) return;
        // const num = activeSquare;
        // setActiveSquare(null);
        // setSaving(true);
        // setTexts((prev) => ({ ...prev, [num]: value }));
        // const { error } = await getSupabase().from("squares").upsert({ number: num, text: value });
        // if (error) {
        //     setTexts((prev) => ({ ...prev, [num]: prev[num] ?? "" }));
        //     await load();
        // }
        // setSaving(false);
    };

    const handleReset = async () => {
        // setSaving(true);
        // const { error } = await getSupabase().from("squares").update({ text: "" }).gte("number", 1);
        // if (error) {
        //     // Fallback: reset one by one if a bulk update is not permitted
        //     await Promise.all(
        //         Array.from({ length: SQUARE_COUNT }, (_, i) =>
        //             getSupabase()
        //                 .from("squares")
        //                 .upsert({ number: i + 1, text: "" }),
        //         ),
        //     );
        // }
        // setTexts({});
        // await load();
        // setSaving(false);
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
                    {data.map((item) => (
                        <QuestSquare
                            key={item.id}
                            number={item.id}
                            index={item.id}
                            onClick={(state) => {
                                setActiveSquare(item.id);
                                setActiveSquareState(item.state);
                            }}
                            answerExpected={item.answerExpected}
                            question={item.question}
                            solvedValue={item.solvedValue}
                            state={item.state}
                        />
                    ))}
                </div>
            </main>

            <footer className='relative z-10 mt-10 sm:mt-14'>
                <ResetButton onReset={handleReset} />
            </footer>

            {activeSquareState === State.LOCKED ? (
                <QuestPopupLocked
                    open={activeSquare !== null}
                    squareNumber={activeSquare}
                    onCancel={() => {
                        setActiveSquare(null);
                        setActiveSquareState(null);
                    }}
                />
            ) : activeSquareState === State.UNLOCKED ? (
                <QuestPopupUnlocked
                    open={activeSquare !== null}
                    squareNumber={activeSquare}
                    initialValue={activeSquare !== null ? activeSquare.toString() : ""}
                    onConfirm={handleConfirm}
                    onCancel={() => {
                        setActiveSquare(null);
                        setActiveSquareState(null);
                    }}
                />
            ) : activeSquareState === State.SOLVED ? (
                <QuestPopupSolved
                    open={activeSquare !== null}
                    squareNumber={activeSquare}
                    onCancel={() => {
                        setActiveSquare(null);
                        setActiveSquareState(null);
                    }}
                />
            ) : null}
        </div>
    );
}
