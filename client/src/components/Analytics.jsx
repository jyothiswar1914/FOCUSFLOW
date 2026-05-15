import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js"

import { Doughnut } from "react-chartjs-2"

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
)

function Analytics({ tasks }) {

    const completedTasks =
        tasks.filter(task => task.completed).length

    const pendingTasks =
        tasks.filter(task => !task.completed).length

    const data = {

        labels: [
            "Completed",
            "Pending"
        ],

        datasets: [
            {
                data: [
                    completedTasks,
                    pendingTasks
                ],

                backgroundColor: [
                    "#22c55e",
                    "#ef4444"
                ],

                borderWidth: 1,
            },
        ],
    }

    return (

        <div className="bg-[#1e293b] p-8 rounded-2xl mt-10">

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
                Productivity Analytics
            </h2>

            <div className="w-[300px] mx-auto">

                <Doughnut data={data} />

            </div>

            <div className="mt-6 text-center">

                <p className="text-green-400 text-lg">
                    Completed Tasks: {completedTasks}
                </p>

                <p className="text-red-400 text-lg mt-2">
                    Pending Tasks: {pendingTasks}
                </p>

            </div>

        </div>

    )

}

export default Analytics