import ProfilePhoto from "../components/ProfilePhoto"
import Profile from "../components/Profile"
import Analytics from "../components/Analytics"
import CalendarView from "../components/CalendarView"
import PomodoroTimer from "../components/PomodoroTimer"

import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Dashboard() {

    const navigate = useNavigate()

    // USER
    const user = JSON.parse(localStorage.getItem("user"))

    // TASK STATES
    const [tasks, setTasks] = useState([])

    const [title, setTitle] = useState("")
    const [priority, setPriority] = useState("Medium")
    const [dueDate, setDueDate] = useState("")
    const [startTime, setStartTime] = useState("")
    const [endTime, setEndTime] = useState("")
    const [category, setCategory] = useState("Personal")

    // SEARCH + FILTER
    const [search, setSearch] = useState("")
    const [filter, setFilter] = useState("All")

    // DARK MODE
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "light"
            ? false
            : true
    )

    // CATEGORIES
    const categories = [
        "Personal",
        "Work",
        "Study",
        "Fitness"
    ]

    // PROTECT ROUTE
    useEffect(() => {

        const token = localStorage.getItem("token")

        if (!token) {
            navigate("/login")
        }

        fetchTasks()

        // NOTIFICATION PERMISSION
        if (Notification.permission !== "granted") {
            Notification.requestPermission()
        }

    }, [])

    // SAVE THEME
    useEffect(() => {

        localStorage.setItem(
            "theme",
            darkMode ? "dark" : "light"
        )

    }, [darkMode])

    // TASK REMINDER
    useEffect(() => {

        const interval = setInterval(() => {

            const now = new Date()

            tasks.forEach((task) => {

                if (
                    task.dueDate &&
                    task.startTime &&
                    !task.completed
                ) {

                    const taskTime = new Date(
                        `${task.dueDate.split("T")[0]}T${task.startTime}`
                    )

                    const diff = taskTime - now

                    if (
                        diff > 0 &&
                        diff < 300000
                    ) {

                        new Notification(
                            "⏰ Task Reminder",
                            {
                                body: `${task.title} starts in 5 minutes`
                            }
                        )

                    }

                }

            })

        }, 60000)

        return () => clearInterval(interval)

    }, [tasks])

    // FETCH TASKS
    const fetchTasks = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/tasks",
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )

            setTasks(res.data)

        } catch (error) {

            console.log(error)

        }

    }

    // ADD TASK
    const addTask = async () => {

        if (!title) {
            alert("Please enter task")
            return
        }

        try {

            await axios.post(
                "http://localhost:5000/api/tasks",
                {
                    title,
                    priority,
                    dueDate,
                    startTime,
                    endTime,
                    category
                },
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )

            setTitle("")
            setPriority("Medium")
            setDueDate("")
            setStartTime("")
            setEndTime("")
            setCategory("Personal")

            fetchTasks()

        } catch (error) {

            console.log(error)

        }

    }

    // TOGGLE COMPLETE
    const toggleComplete = async (id) => {

        try {

            await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                {},
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )

            fetchTasks()

        } catch (error) {

            console.log(error)

        }

    }

    // DELETE TASK
    const deleteTask = async (id) => {

        try {

            await axios.delete(
                `http://localhost:5000/api/tasks/${id}`,
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            )

            fetchTasks()

        } catch (error) {

            console.log(error)

        }

    }

    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token")
        localStorage.removeItem("user")

        navigate("/login")

    }

    // FILTER TASKS
    const filteredTasks = tasks.filter((task) => {

        const matchesSearch =
            task.title.toLowerCase().includes(
                search.toLowerCase()
            )

        if (filter === "Completed") {
            return matchesSearch && task.completed
        }

        if (filter === "Pending") {
            return matchesSearch && !task.completed
        }

        return matchesSearch

    })

    // STATS
    const completedTasks =
        tasks.filter((task) => task.completed).length

    const pendingTasks =
        tasks.filter((task) => !task.completed).length

    return (

        <div
            className={`w-full min-h-screen overflow-y-auto p-4 md:p-10 transition-all duration-500 ${
                darkMode
                    ? "bg-[#0f172a] text-white"
                    : "bg-gray-100 text-black"
            }`}
        >

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                <div>

                    <h1 className="text-3xl md:text-5xl font-bold text-cyan-400">
                        FocusFlow Dashboard
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Manage your tasks smartly 🚀
                    </p>

                    <div className="mt-4">

                        <p className="text-lg font-semibold">
                            Welcome, {user?.name}
                        </p>

                        <p className="text-sm text-gray-400">
                            {user?.email}
                        </p>

                    </div>

                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="bg-cyan-500 px-4 py-2 rounded-lg hover:bg-cyan-600 mt-4"
                    >
                        {darkMode ? "Light Mode" : "Dark Mode"}
                    </button>

                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 px-5 py-2 rounded-lg hover:bg-red-600"
                >
                    Logout
                </button>

            </div>

            {/* PROFILE PHOTO */}
            <div className="mt-8">
                <ProfilePhoto />
            </div>

            {/* PROFILE */}
            <div className="mt-8">
                <Profile />
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">

                <div className="bg-[#1e293b] p-5 rounded-xl">
                    <h2 className="text-xl font-bold">
                        Total Tasks
                    </h2>

                    <p className="text-3xl mt-2">
                        {tasks.length}
                    </p>
                </div>

                <div className="bg-green-600 p-5 rounded-xl">
                    <h2 className="text-xl font-bold">
                        Completed
                    </h2>

                    <p className="text-3xl mt-2">
                        {completedTasks}
                    </p>
                </div>

                <div className="bg-yellow-500 p-5 rounded-xl">
                    <h2 className="text-xl font-bold">
                        Pending
                    </h2>

                    <p className="text-3xl mt-2">
                        {pendingTasks}
                    </p>
                </div>

            </div>

            {/* SEARCH */}
            <div className="mt-10 flex flex-col md:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search task..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 p-3 rounded-lg bg-[#1e293b] text-white"
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                >
                    <option value="All">All</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                </select>

            </div>

            {/* ADD TASK */}
            <div className="mt-10 grid md:grid-cols-3 gap-4">

                <input
                    type="text"
                    placeholder="Enter task..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                />

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                />

                <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                />

                <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="p-3 rounded-lg bg-[#1e293b] text-white"
                />

            </div>

            <button
                onClick={addTask}
                className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 mt-5"
            >
                Add Task
            </button>

            {/* TASK LIST */}
            <div className="mt-10 grid gap-5">

                {filteredTasks.map((task) => (

                    <div
                        key={task._id}
                        className={`p-5 rounded-xl ${
                            task.completed
                                ? "bg-green-900"
                                : "bg-[#1e293b]"
                        }`}
                    >

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                            <div>

                                <h2 className={`text-xl font-bold ${
                                    task.completed
                                        ? "line-through text-gray-400"
                                        : ""
                                }`}>
                                    {task.title}
                                </h2>

                                <p className="text-gray-400 mt-2">
                                    {task.category}
                                </p>

                                <p className="text-sm mt-2">
                                    Priority: {task.priority}
                                </p>

                                <p className="text-sm">
                                    Due: {
                                        task.dueDate
                                            ? new Date(task.dueDate).toLocaleDateString()
                                            : "No Date"
                                    }
                                </p>

                            </div>

                            <div className="flex gap-3 flex-wrap">

                                <button
                                    onClick={() => toggleComplete(task._id)}
                                    className="bg-green-500 px-4 py-2 rounded-lg"
                                >
                                    {task.completed ? "Undo" : "Complete"}
                                </button>

                                <button
                                    onClick={() => deleteTask(task._id)}
                                    className="bg-red-500 px-4 py-2 rounded-lg"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {/* EXTRA COMPONENTS */}
            <div className="mt-10">
                <PomodoroTimer />
            </div>

            <div className="mt-10">
                <CalendarView />
            </div>

            <div className="mt-10 mb-10">
                <Analytics tasks={tasks} />
            </div>

        </div>

    )

}

export default Dashboard