import { useEffect, useState } from "react"

function PomodoroTimer() {

    const [minutes, setMinutes] = useState(25)
    const [seconds, setSeconds] = useState(0)

    const [isActive, setIsActive] = useState(false)

    useEffect(() => {

        let interval = null

        if (isActive) {

            interval = setInterval(() => {

                if (seconds > 0) {

                    setSeconds(seconds - 1)

                }

                if (seconds === 0) {

                    if (minutes === 0) {

                        clearInterval(interval)

                        alert("Focus Session Completed 🎉")

                    } else {

                        setMinutes(minutes - 1)
                        setSeconds(59)

                    }

                }

            }, 1000)

        }

        return () => clearInterval(interval)

    }, [isActive, seconds])

    const startTimer = () => {
        setIsActive(true)
    }

    const pauseTimer = () => {
        setIsActive(false)
    }

    const resetTimer = () => {

        setIsActive(false)

        setMinutes(25)
        setSeconds(0)

    }

    return (

        <div className="bg-[#1e293b] p-8 rounded-2xl mt-10 text-center">

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
                Pomodoro Timer
            </h2>

            <div className="text-6xl font-bold mb-8">

                {minutes < 10 ? `0${minutes}` : minutes}
                :
                {seconds < 10 ? `0${seconds}` : seconds}

            </div>

            <div className="flex justify-center gap-4">

                <button
                    onClick={startTimer}
                    className="bg-green-500 px-6 py-3 rounded-xl hover:bg-green-600"
                >
                    Start
                </button>

                <button
                    onClick={pauseTimer}
                    className="bg-yellow-500 px-6 py-3 rounded-xl hover:bg-yellow-600"
                >
                    Pause
                </button>

                <button
                    onClick={resetTimer}
                    className="bg-red-500 px-6 py-3 rounded-xl hover:bg-red-600"
                >
                    Reset
                </button>

            </div>

        </div>

    )

}

export default PomodoroTimer