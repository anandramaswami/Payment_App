import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";


function PaymentPage() {

    const [params] = useSearchParams();

    const to = params.get("to");
    const orderId = params.get("orderId");
    const amount = params.get("amount");

    console.log(orderId);

    const [processing, setProcessing] = useState(false)
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const handlePay = () => {
        if (to || orderId || amount !== null) {
            setProcessing(true)
            setTimeout(() => {
                navigate(`/paymentpin?to=${to}&orderId=${orderId}&amount=${amount}`)
            }, 3000)
        } else {
            setError("Complete all fields properly...")
            navigate('/payment')
        }
    }

    return (
        <div>
            <Navbar />
            <div className="min-h-screen flex flex-col items-center justify-center px-4">
                {processing ? (<p className="text-lg sm:text-2xl font-semibold text-center">Payment {amount} processing to {to}</p>) :
                    (<div className="w-full sm:w-[80%] lg:w-[55%] bg-[#2972ff] text-white space-y-4 rounded-2xl flex flex-col gap-3 items-center p-4 sm:p-0">
                        <h1 className="text-2xl sm:text-4xl text-center font-semibold mt-4 p-3">PAYMENT</h1>
                        <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                            <p className="text-base sm:text-xl font-semibold">Payment to</p><span className="bg-white w-full sm:w-[70%] text-black p-3 sm:p-4 px-4 sm:px-5 rounded-2xl flex items-center break-all">{to}</span>
                        </div>
                        <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                            <p className="text-base sm:text-xl font-semibold">Transaction ID</p><span className="bg-white w-full sm:w-[70%] text-black p-3 sm:p-4 px-4 sm:px-5 rounded-2xl flex items-center break-all">{orderId}</span>
                        </div>
                        <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                            <p className="text-base sm:text-xl font-semibold">Amount</p><span className="bg-white w-full sm:w-[70%] text-black p-3 sm:p-4 px-4 sm:px-5 rounded-2xl flex items-center">{amount}</span>
                        </div>
                        <button onClick={handlePay} className="bg-blue-900 text-base sm:text-xl font-semibold mt-2 p-3 px-10 sm:px-15 mb-7 rounded-2xl w-full sm:w-auto">Pay {amount}</button>
                    </div>)}
                <h1 className="text-red-600 text-lg sm:text-2xl font-semibold mt-6 text-center">{error}</h1>
            </div>
        </div>
    )
}

export default PaymentPage