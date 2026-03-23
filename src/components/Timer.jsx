import { useClockStore } from "../app/store";

export default function Timer() {
    const timeLeft = useClockStore((s) => s.timeLeft);
    const mode = useClockStore((s) => s.mode);

    const format = (time) => {
        const m = Math.floor(time / 60);
        const s = time % 60;

        return (
            String(m).padStart(2, "0") +
            ":" +
            String(s).padStart(2, "0")
        );
    };

    return (
        <div className="timer">

            <h2 id="timer-label">{mode}</h2>

            <h1 id="time-left">
                {format(timeLeft)}
            </h1>

        </div>
    );
}