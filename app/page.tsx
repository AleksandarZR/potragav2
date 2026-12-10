"use client";

import { useCallback, useEffect, useState } from "react";
import { Crown } from "lucide-react";
//import { getSupabase } from "@/lib/supabase";
import QuestSquare from "@/app/components/QuestSquare";
import QuestPopup from "@/app/components/QuestPopup";
import ResetButton from "@/app/components/ResetButton";

const SQUARE_COUNT = 20;

interface SquareRow {
    number: number;
    text: string;
}

export default function Home() {
    const [texts, setTexts] = useState<Record<number, string>>({});
    const [activeSquare, setActiveSquare] = useState<number | null>(null);
    //const [saving, setSaving] = useState(false);

    const data = [
        { number: 1, text: "Sample text for square 1" },
        { number: 2, text: "Sample text for square 2" },
        { number: 3, text: "Sample text for square 3" },
        { number: 4, text: "Sample text for square 1" },
        { number: 5, text: "Sample text for square 2" },
        { number: 6, text: "Sample text for square 3" },
        { number: 7, text: "Sample text for square 1" },
        { number: 8, text: "Sample text for square 2" },
        { number: 9, text: "Sample text for square 3" },
        { number: 10, text: "Sample text for square 1" },
        { number: 11, text: "Sample text for square 2" },
        { number: 12, text: "Sample text for square 3" },
        { number: 13, text: "Sample text for square 1" },
        { number: 14, text: "Sample text for square 2" },
        { number: 15, text: "Sample text for square 3" },
        { number: 16, text: "Sample text for square 1" },
        { number: 17, text: "Sample text for square 2" },
        { number: 18, text: "Sample text for square 3" },
        { number: 19, text: "Sample text for square 1" },
        { number: 20, text: "Sample text for square 2" },
    ];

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
            <div className='absolute inset-0 bg-[linear-gradient(120deg,#fbbf24,#fcd34d,#fde68a,#f59e0b,#fef3c7,#fbbf24)] bg-[length:400%_400%] animate-[gradientFlow_18s_ease_infinite]' />
            <div className='absolute inset-0 overflow-hidden'>
                <div className='absolute -top-24 -left-24 h-96 w-96 rounded-full bg-amber-400/70 blur-3xl animate-[drift_14s_ease-in-out_infinite]' />
                <div className='absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-yellow-500/60 blur-3xl animate-[drift_18s_ease-in-out_infinite_reverse]' />
                <div className='absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-amber-300/80 blur-3xl animate-[drift_22s_ease-in-out_infinite]' />
            </div>

            <header className='relative z-10 mb-8 text-center sm:mb-10'>
                <div className='mb-3 flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-widest text-blue-700/70'>
                    <Crown className='h-4 w-4' />
                    <span>Adventure Awaits</span>
                    <Crown className='h-4 w-4' />
                </div>
                <h1 className='bg-gradient-to-b from-slate-900 to-slate-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl'>
                    The Quest
                </h1>
            </header>

            <main className='relative z-10 w-full max-w-3xl flex-1'>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5'>
                    {Array.from({ length: SQUARE_COUNT }, (_, i) => i + 1).map((num, idx) => (
                        <QuestSquare key={num} number={num} index={idx} onClick={() => setActiveSquare(num)} />
                    ))}
                </div>
            </main>

            <footer className='relative z-10 mt-10 sm:mt-14'>
                <ResetButton onReset={handleReset}  />
            </footer>

            <QuestPopup
                open={activeSquare !== null}
                squareNumber={activeSquare}
                initialValue={activeSquare !== null ? (texts[activeSquare] ?? "") : ""}
                onConfirm={handleConfirm}
                onCancel={() => setActiveSquare(null)}
            />
        </div>
    );
}
