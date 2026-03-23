import { useEffect } from "react";
import { useClockStore } from "../app/store";

import Timer from "./Timer";
import Controls from "./Controls";
import LengthControl from "./LengthControl";
import AudioPlayer from "./AudioPlayer";

export default function Clock() {

    const {
        breakLength,
        sessionLength,
        setBreak,
        setSession,
        isRunning,
        tick,
    } = useClockStore();

    useEffect(() => {
        if (!isRunning) return;

        const id = setInterval(() => {
            tick();
        }, 1000);

        return () => clearInterval(id);

    }, [isRunning]);

    return (
        <div className="clock">

            <LengthControl
                label="break"
                length={breakLength}
                lengthId="break-length"
                incrementId="break-increment"
                decrementId="break-decrement"
                onInc={() => setBreak(breakLength + 1)}
                onDec={() => setBreak(breakLength - 1)}
            />

            <LengthControl
                label="session"
                length={sessionLength}
                lengthId="session-length"
                incrementId="session-increment"
                decrementId="session-decrement"
                onInc={() => setSession(sessionLength + 1)}
                onDec={() => setSession(sessionLength - 1)}
            />

            <Timer />

            <Controls />

            <AudioPlayer />

        </div>
    );
}