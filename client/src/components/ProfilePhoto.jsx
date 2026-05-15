import { useState } from "react"

function ProfilePhoto() {

    const [image, setImage] = useState(
        localStorage.getItem("profilePhoto") || ""
    )

    const handleImage = (e) => {

        const file = e.target.files[0]

        if (!file) return

        const reader = new FileReader()

        reader.onloadend = () => {

            localStorage.setItem(
                "profilePhoto",
                reader.result
            )

            setImage(reader.result)

        }

        reader.readAsDataURL(file)

    }

    return (

        <div className="bg-[#1e293b] p-6 rounded-2xl mt-8 flex flex-col items-center">

            <img
                src={
                    image ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-cyan-400"
            />

            <label className="mt-5 bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg cursor-pointer">

                Upload Photo

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                />

            </label>

        </div>

    )

}

export default ProfilePhoto