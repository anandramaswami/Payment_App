import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";


function PaymentPinPage() {
    const [transpin, setTranspin] = useState("")
    const [pin_password, setPinPassword] = useState(false);

    const [params] = useSearchParams();

    const to = params.get("to");
    const orderId = params.get("orderId");
    const amount = params.get("amount");

    const navigate = useNavigate()

    const handleTransx = () => {
        if (transpin === "1221") {
            navigate(`/paymentresult?status=Payment_Success&to=${to}&orderId=${orderId}&amount=${amount}`)
        }
        else {
            navigate(`/paymentresult?status=Payment Failed&to=${to}&orderId=${orderId}&amount=${amount}`)
        }
    }


    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="flex justify-center items-center px-4">
                <div className="w-full sm:w-[80%] lg:w-[55%] mt-10 sm:mt-20 bg-[#2972ff] text-white space-y-4 rounded-2xl flex flex-col gap-3 items-center p-4 sm:p-0">
                    <h1 className="text-2xl sm:text-4xl text-center font-semibold mt-4 p-3">PAYMENT</h1>
                    <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                        <p className="text-base sm:text-xl font-semibold">Payment to</p><span className="bg-white w-full sm:w-[70%] text-black p-3 px-5 rounded-2xl flex items-center break-all">{to}</span>
                    </div>
                    <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                        <p className="text-base sm:text-xl font-semibold">Transaction ID</p><span className="bg-white w-full sm:w-[70%] text-black p-3 px-5 rounded-2xl flex items-center break-all">{orderId}</span>
                    </div>
                    <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                        <p className="text-base sm:text-xl font-semibold">Amount</p><span className="bg-white w-full sm:w-[70%] text-black p-3 px-5 rounded-2xl flex items-center">{amount}</span>
                    </div>
                    <div className="w-full sm:w-[80%] lg:w-[65%] flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center">
                        <p className="text-base sm:text-xl font-semibold">Transaction Pin</p>
                        <div className="w-full sm:w-[70%] bg-white rounded-2xl flex items-center">
                            <input type={pin_password ? "text" : "password"} placeholder="Enter your 4-digit pin" onChange={(e) => setTranspin(e.target.value)} className="w-full text-black p-3 px-5 flex items-center focus:outline-0" />
                            <button type="button" onClick={() => setPinPassword(!pin_password)} className="mr-3 text-blue-900 text-sm font-semibold">{pin_password ? "Hide" : "Show"}</button>
                        </div>
                    </div>
                    <button onClick={handleTransx} className="bg-blue-900 text-base sm:text-xl font-semibold mt-2 p-3 px-10 sm:px-15 mb-7 rounded-2xl w-full sm:w-auto">Pay {amount}</button>
                </div>
            </div>
        </div>
    )
}

export default PaymentPinPage