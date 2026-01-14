

function RegPage() {




    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="bg-[#2972ff] w-full sm:w-[80%] lg:w-[40%] rounded-2xl p-4 sm:p-0">
                <h1 className="text-center text-2xl sm:text-3xl text-white font-bold mt-5">Sign Up</h1>
                <form action="" className="w-full mt-7 mb-7 flex flex-col gap-5 items-center">
                    <input type="text" placeholder="Enter mobile number" className="w-full sm:w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <input type="text" placeholder="Enter account holder name" className="w-full sm:w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <input type="text" placeholder="Enter bank name" className="w-full sm:w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <input type="text" placeholder="Enter login pin-number" className="w-full sm:w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <input type="text" placeholder="Enter 4-digit transaction pin" className="w-full sm:w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <button className="bg-blue-900 text-white font-semibold mt-2 p-2 px-7 rounded-2xl">Login</button>
                </form>
            </div>
        </div>
    )
}

export default RegPage