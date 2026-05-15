import { useState } from "react"
import Calendar from "react-calendar"

import "react-calendar/dist/Calendar.css"

function CalendarView() {

    const [date, setDate] = useState(new Date())

    return (

        <div className="bg-[#1e293b] p-8 rounded-2xl mt-10">

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
                Productivity Calendar
            </h2>

            <div className="bg-white rounded-2xl p-5 text-black">

                <Calendar
                    onChange={setDate}
                    value={date}
                />

            </div>

            <p className="mt-6 text-lg">
                Selected Date:
                <span className="text-cyan-400 ml-2">
                    {date.toDateString()}
                </span>
            </p>

        </div>

    )

}

export default CalendarView