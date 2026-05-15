import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Login() {

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }

    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                formData
            )

            console.log(res.data)

            localStorage.setItem(
                "token",
                res.data.token
            )

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            )

            alert("Login Successful")

            navigate("/dashboard")

        } catch (error) {

            console.log(error)

            alert(
                error.response?.data?.message ||
                "Login Failed"
            )

        }

    }

    return (

        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">

            <form
                onSubmit={handleSubmit}
                className="bg-[#1e293b] p-10 rounded-2xl w-[400px]"
            >

                <h2 className="text-3xl text-white font-bold mb-8 text-center">
                    Login
                </h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg mb-4 bg-[#0f172a] text-white"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg mb-6 bg-[#0f172a] text-white"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-cyan-500 p-3 rounded-lg text-white font-bold hover:bg-cyan-600"
                >
                    Login
                </button>

            </form>

        </div>

    )

}

export default Login