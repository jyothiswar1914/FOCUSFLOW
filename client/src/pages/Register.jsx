import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Register() {

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: "",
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
                "http://localhost:5000/api/auth/register",
                formData
            )

            alert(res.data.message)

            navigate("/login")

        } catch (error) {

            alert(error.response.data.message)

        }

    }

    return (

        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">

            <form
                onSubmit={handleSubmit}
                className="bg-[#1e293b] p-10 rounded-2xl w-[400px]"
            >

                <h2 className="text-3xl text-white font-bold mb-8 text-center">
                    Register
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    className="w-full p-3 rounded-lg mb-4 bg-[#0f172a] text-white"
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full p-3 rounded-lg mb-4 bg-[#0f172a] text-white"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="w-full p-3 rounded-lg mb-6 bg-[#0f172a] text-white"
                    onChange={handleChange}
                />

                <button
                    type="submit"
                    className="w-full bg-cyan-500 p-3 rounded-lg text-white font-bold hover:bg-cyan-600"
                >
                    Register
                </button>

            </form>

        </div>

    )
}

export default Register