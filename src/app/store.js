import { create } from "zustand";

export const useClockStore = create((set, get) => ({
    breakLength: 5,
    sessionLength: 25,

    timeLeft: 25 * 60,
    isRunning: false,
    mode: "Session",

    setBreak: (value) =>
        set((s) => {
            if (s.isRunning) return s;

            if (value < 1 || value > 60) return s;

            return { breakLength: value };
        }),

    setSession: (value) =>
        set((s) => {
            if (s.isRunning) return s;

            if (value < 1 || value > 60) return s;

            return {
                sessionLength: value,
                timeLeft: value * 60,
            };
        }),
    toggle: () =>
        set((s) => ({ isRunning: !s.isRunning })),
    reset: () => {
        const audio = document.getElementById("beep");

        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }

        set({
            breakLength: 5,
            sessionLength: 25,
            timeLeft: 25 * 60,
            isRunning: false,
            mode: "Session",
        });
    },

    tick: () => {
        const {
            timeLeft,
            mode,
            breakLength,
            sessionLength,
        } = get();

        if (timeLeft > 0) {
            set({ timeLeft: timeLeft - 1 });
        } else {
            const audio = document.getElementById("beep");

            if (audio) {
                audio.currentTime = 0;
                audio.play();
            }

            if (mode === "Session") {
                set({
                    mode: "Break",
                    timeLeft: breakLength * 60,
                });
            } else {
                set({
                    mode: "Session",
                    timeLeft: sessionLength * 60,
                });
            }
        }
    },
}));