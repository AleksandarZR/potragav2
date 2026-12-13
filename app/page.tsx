"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Crown } from "lucide-react";
import PopupLocked from "@/app/components/PopupLocked";
import PopupUnlocked from "@/app/components/PopupUnlocked";
import SherlockSVG2 from "@/app/components/SherlockSVG2";
import ResetButton from "@/app/components/ResetButton";
import PopupSolved from "@/app/components/PopupSolved";
import data from "@/app/models/data";
import Field from "@/app/components/Field";
import { State } from "@/app/enums/State";

const FIELD_STATES_STORAGE_KEY = "potraga-field-states";
const fieldStateListeners = new Set<() => void>();
let fieldDataSnapshot: typeof data | null = null;

interface StoredFieldState {
    id: number;
    state: State;
}

function isStoredFieldState(value: unknown): value is StoredFieldState {
    if (typeof value !== "object" || value === null) return false;

    const fieldState = value as Record<string, unknown>;
    return (
        typeof fieldState.id === "number" &&
        Number.isInteger(fieldState.id) &&
        Object.values(State).some((state) => state === fieldState.state)
    );
}

/**
 * Reads field data from local storage or returns the default data.
 * @returns void
 */
function getFieldDataSnapshot() {
    if (fieldDataSnapshot !== null) return fieldDataSnapshot;

    let restoredData = data;
    try {
        const storedValue = window.localStorage.getItem(FIELD_STATES_STORAGE_KEY);
        if (storedValue) {
            const parsedValue: unknown = JSON.parse(storedValue);
            if (!Array.isArray(parsedValue) || !parsedValue.every(isStoredFieldState)) {
                throw new Error("Stored field states must be an array of { id, state } objects.");
            }

            if (parsedValue.length > 0) {
                const storedStates = new Map(parsedValue.map(({ id, state }) => [id, state]));
                restoredData = data.map((item) => {
                    const storedState = storedStates.get(item.id);
                    return storedState ? { ...item, state: storedState } : item;
                });
            }
        }
    } catch (error) {
        console.error("Could not load quest field states from local storage.", error);
    }

    fieldDataSnapshot = restoredData;
    return fieldDataSnapshot;
}

function subscribeToFieldData(listener: () => void) {
    fieldStateListeners.add(listener);
    const handleStorageChange = () => {
        fieldDataSnapshot = null;
        fieldStateListeners.forEach((notify) => notify());
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
        fieldStateListeners.delete(listener);
        window.removeEventListener("storage", handleStorageChange);
    };
}

/**Updates the field data and saves it to local storage.
 * @param nextData The updated field data.
 */
function updateFieldData(nextData: typeof data) {
    fieldDataSnapshot = nextData;
    try {
        const fieldStates: StoredFieldState[] = nextData.map(({ id, state }) => ({ id, state }));
        window.localStorage.setItem(FIELD_STATES_STORAGE_KEY, JSON.stringify(fieldStates));
    } catch (error) {
        console.error("Could not save quest field states to local storage.", error);
    }
    fieldStateListeners.forEach((notify) => notify());
}

function resetFieldData() {
    try {
        window.localStorage.removeItem(FIELD_STATES_STORAGE_KEY);
    } catch (error) {
        console.error("Could not remove quest field states from local storage.", error);
    }

    fieldDataSnapshot = data;
    fieldStateListeners.forEach((notify) => notify());
}

export default function Home() {
    const dataArray = useSyncExternalStore(subscribeToFieldData, getFieldDataSnapshot, () => data);
    const [activeFieldNumber, setActiveFieldNumber] = useState<number | null>(null);
    const [activeFieldState, setActiveFieldState] = useState<State | null>(null);
    const [centeredFieldNumber, setCenteredFieldNumber] = useState<number | null>(null);

    useEffect(() => {
        const mobileQuery = window.matchMedia("(max-width: 767px) and (hover: none)");
        let frameId: number | null = null;

        const updateCenteredField = () => {
            frameId = null;

            if (!mobileQuery.matches) {
                setCenteredFieldNumber(null);
                return;
            }

            const viewportCenter = window.innerHeight / 2;
            let closestFieldNumber: number | null = null;
            let closestDistance = Number.POSITIVE_INFINITY;

            document.querySelectorAll<HTMLElement>("[data-field-number]").forEach((field) => {
                const fieldNumber = Number(field.dataset.fieldNumber);
                const bounds = field.getBoundingClientRect();
                const distance = Math.abs(bounds.top + bounds.height / 2 - viewportCenter);

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestFieldNumber = fieldNumber;
                }
            });

            setCenteredFieldNumber(closestFieldNumber);
        };

        const scheduleUpdate = () => {
            if (frameId === null) frameId = window.requestAnimationFrame(updateCenteredField);
        };

        scheduleUpdate();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        mobileQuery.addEventListener("change", scheduleUpdate);

        return () => {
            if (frameId !== null) window.cancelAnimationFrame(frameId);
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            mobileQuery.removeEventListener("change", scheduleUpdate);
        };
    }, []);

    const activeField = dataArray.find((item) => item.id === activeFieldNumber);

    const handleConfirm = (value: string) => {
        if (activeFieldNumber === null || activeFieldState !== State.UNLOCKED) return false;

        const activeIndex = dataArray.findIndex((item) => item.id === activeFieldNumber);
        const currentQuest = dataArray[activeIndex];
        const normalizedAnswer = value.trim().toLowerCase();

        if (
            !currentQuest ||
            !currentQuest.answerExpected.some((answer) => answer.trim().toLowerCase() === normalizedAnswer)
        ) {
            return false;
        }

        const nextQuestId = dataArray[activeIndex + 1]?.id;
        updateFieldData(
            dataArray.map((item) => {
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

    const handleReset = () => {
        resetFieldData();
        setActiveFieldNumber(null);
        setActiveFieldState(null);
    };

    return (
        <div className='relative flex min-h-screen flex-col items-center overflow-hidden px-14 py-10 sm:py-14'>
            <div className='absolute inset-0 quest-background' />

            <header className='relative z-10 mb-8 text-center sm:mb-10'>
                <div className='mb-3 flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-widest text-blue-700/70'>
                    <Crown className='h-4 w-4' />
                    <span>Započni Avanturu</span>
                    <Crown className='h-4 w-4' />
                </div>
                <h1
                    aria-label='Potraga'
                    className='quest-title flex items-center justify-center gap-2 text-5xl leading-tight font-extrabold tracking-tight sm:text-6xl'
                >
                    {/* <SherlockSVG2 mirrored direction="clockwise" /> */}
                    <span className='quest-title-text'>
                        {"Potraga".split("").map((letter, index) => (
                            <span
                                key={`${letter}-${index}`}
                                aria-hidden='true'
                                className='quest-title-letter bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-transparent'
                            >
                                {letter}
                            </span>
                        ))}
                    </span>
                    {/* <SherlockSVG2 direction="counterclockwise" /> */}
                </h1>
            </header>

            <main className='relative z-10 w-full max-w-3xl flex-1'>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5'>
                    {dataArray.map((item) => (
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
                            isCentered={centeredFieldNumber === item.id}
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
                    question={activeField?.question ?? ""}
                    initialValue=''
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
