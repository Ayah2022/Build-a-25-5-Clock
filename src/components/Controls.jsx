import { useClockStore } from "../app/store";
export default function Controls() {

    const toggle = useClockStore(s => s.toggle);
    const reset = useClockStore(s => s.reset);
    const isRunning = useClockStore(s => s.isRunning);

    return (
        <div className="controls">

            <button
                id="start_stop"
                onClick={() => !isRunning && toggle()}
            >
                Start
            </button>

            <button
                onClick={() => isRunning && toggle()}
            >
                Stop
            </button>

            <button
                id="reset"
                onClick={reset}
            >
                Reset
            </button>

        </div>
    );
}