import { useClockStore } from "../app/store";

export default function LengthControl({
    label,
    length,
    incrementId,
    decrementId,
    lengthId,
    onInc,
    onDec,
}) {
    return (
        <div className="length-control">

            <h3 id={label + "-label"}>
                {label}
            </h3>

            <button id={incrementId} onClick={onInc}>
                +
            </button>

            <span id={lengthId}>
                {length}
            </span>

            <button id={decrementId} onClick={onDec}>
                -
            </button>

        </div>
    );
}