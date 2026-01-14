import { useState } from "react"
import { useUser } from "../context/LoginContext"
import { useNavigate, useSearchParams } from "react-router-dom"

function LoginPage() {
    const [name, setName] = useState("")
    const [mobile_no, setMobileNo] = useState("")
    const [pin_no, setPinNo] = useState("")
    const [pin_password, setPinPassword] = useState(false)

    const navigate = useNavigate()
    const [params] = useSearchParams()

    const to = params.get("to")
    const orderId = params.get("orderId")
    const amount = params.get("amount")
    const merchant = params.get("merchant")

    const { login } = useUser()

    const handleLogin = (e:any) => {
        e.preventDefault()
        if (name === "anand" && mobile_no === "8075065843" && pin_no === "1234") {
            login(name,mobile_no, pin_no)
            if (to && orderId && amount && merchant !== null) {
            navigate(`/payment?to=${to}&orderId=${orderId}&amount=${amount}&merchant=${merchant}`)
            } else {
                navigate('/')
            }
        } else {
            alert("Invalid Credentials")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-[#2972ff] w-[40%] rounded-2xl">
                <h1 className="text-center text-4xl text-white font-extrabold mt-5">Login</h1>
                <form action="" className="w-full mt-7 mb-7 flex flex-col gap-5 items-center">
                    <input type="text" placeholder="Enter name" onChange={(e)=>setName(e.target.value)} value={name} className="w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <input type="text" placeholder="Enter mobile number" onChange={(e)=>setMobileNo(e.target.value)} value={mobile_no} className="w-[70%] p-2 px-5 bg-white rounded-2xl focus:outline-0" />
                    <div className="w-[70%] p-2 px-5 bg-white rounded-2xl flex items-center ">
                        <input type={pin_password ? "text" : "password"} placeholder="Enter login pin-number" onChange={(e)=>setPinNo(e.target.value)} className="w-[90%] focus:outline-0" />
                        <button type="button" onClick={() => setPinPassword(!pin_password)} className="ml-2 text-blue-900 text-sm font-semibold">{pin_password ? "Hide" : "Show"}</button>
                    </div>
                    <button onClick={handleLogin} className="bg-blue-900 text-white text-xl font-semibold mt-2 p-2 px-12 rounded-2xl">Login</button>
                </form>
                <div className="text-white mb-7 flex gap-3 justify-center items-center">
                    <p>New User? Create Account</p>
                    <button onClick={()=>navigate('/reg')} className="bg-blue-900 p-1 px-6 rounded-2xl">Sign Up</button>
                </div>
            </div>
        </div>
    )
}

export default LoginPage