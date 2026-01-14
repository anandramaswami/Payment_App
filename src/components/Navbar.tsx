import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useUser } from "../context/LoginContext"

function Navbar() {

    const [dropdown, setDropdown] = useState(false)

    const navigate = useNavigate()

    const { user_login, logout, isAuthenticated } = useUser()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }


    return (
        <header className="bg-[#2972ff] w-full h-16 sm:h-20 flex items-center justify-between px-4 sm:px-10">
            <div className="flex items-center">
                <h1 className="font-extrabold text-xl sm:text-2xl text-white">Easy-Pay</h1>
            </div>
            <input type="text" placeholder="Enter number/name for pay..." className="hidden sm:block bg-white w-[40%] pl-7 p-2 sm:p-3 h-9 sm:h-10 rounded-2xl focus:outline-0" />
            <nav className="h-full text-sm sm:text-xl text-white font-semibold flex gap-4 sm:gap-10 items-center justify-center relative">
                <Link to={'/'} className="hidden sm:block">Home</Link>
                <Link to={'/payment'} className="hidden sm:block">Payment</Link>
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => setDropdown(!dropdown)}>
                    <img src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80" alt="" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full" />
                    {isAuthenticated && (<p className="text-xs sm:text-sm">{user_login?.name}</p>)}
                </div>
                {dropdown && (
                    <div className="absolute right-0 top-16 sm:top-20 p-2 px-3 text-blue-600 text-sm border border-blue-600 bg-white rounded-md space-y-1 flex flex-col">
                        <p onClick={() => navigate('/profile')} className="cursor-pointer">View Profile</p>
                        {isAuthenticated ? (<p onClick={handleLogout} className="cursor-pointer">Logout</p>) : (<p onClick={() => navigate('/login')} className="cursor-pointer">Login</p>)}
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Navbar