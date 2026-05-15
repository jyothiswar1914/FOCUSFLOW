import { useState } from "react"
import axios from "axios"

function Profile() {

    const storedUser = JSON.parse(
        localStorage.getItem("user")
    )

    const [name, setName] = useState(
        storedUser?.name || ""
    )

    const [email, setEmail] = useState(
        storedUser?.email || ""
    )

    const [password, setPassword] = useState("")

    const updateProfile = async () => {

        try {

            const res = await axios.put(
                "http://localhost:5000/api/auth/update-profile",
                {
                    userId: storedUser._id,
                    name,
                    email,
                    password
                }
            )

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            )

            alert("Profile Updated Successfully")

        } catch (error) {

            console.log(error)

            alert("Update Failed")

        }

    }

    return (

        <div className="bg-[#1e293b] p-6 rounded-2xl mt-8">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
                My Profile
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                    className="p-3 rounded-lg bg-[#0f172a] text-white"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    className="p-3 rounded-lg bg-[#0f172a] text-white"
                />

                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    className="p-3 rounded-lg bg-[#0f172a] text-white"
                />

            </div>

            <button
                onClick={updateProfile}
                className="bg-cyan-500 px-6 py-3 rounded-lg mt-5 hover:bg-cyan-600"
            >
                Update Profile
            </button>

        </div>

    )

}

export default Profile