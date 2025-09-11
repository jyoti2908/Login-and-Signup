// _______________________________________________________________________
// useState → lets you keep track of values (seconds, isRunning).
// useEffect → lets you run side effects (like starting/stopping a timer).
import { useState, useEffect } from "react"
// _____________________________________________________

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
// _____________________________________________________
    useEffect(() => {
        let interval = null;
        if (isRunning) {
            interval = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);

        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isRunning]);
// ____________________________________________________
    const handleStart = () => {
        setIsRunning(true);
    };
    const handlePause = () => {
        setIsRunning(false);
    }
    const handleReset = () => {
        setSeconds(0)
    }
    return (
        <div>
            <h2> { seconds} Timer</h2>
            <button onClick={handleStart}>Start</button>
            <button onClick={handlePause}>Pause</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    )
}
export default Timer;