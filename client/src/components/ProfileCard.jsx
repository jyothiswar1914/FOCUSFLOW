function ProfileCard() {

    const user = JSON.parse(
        localStorage.getItem("user")
    )

    return (

        <div className="bg-[#111827] p-6 rounded-2xl mt-10 shadow-lg">

            <div className="flex items-center gap-5">

                <img
                    src="https://i.pravatar.cc/150?img=12"
                    alt="profile"
                    className="w-20 h-20 rounded-full border-4 border-cyan-500"
                />

                <div>

                    <h2 className="text-2xl font-bold text-cyan-400">
                        {user?.name || "FocusFlow User"}
                    </h2>

                    <p className="text-gray-400 mt-1">
                        {user?.email || "user@gmail.com"}
                    </p>

                    <p className="mt-3 text-sm text-green-400">
                        Welcome back 🚀
                    </p>

                </div>

            </div>

        </div>

    )

}

export default ProfileCard