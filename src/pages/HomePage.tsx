import { NotebookTextIcon, WalletIcon } from "lucide-react"
import Navbar from "../components/Navbar"
import { useNavigate } from "react-router-dom"


function HomePage() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="w-[95%] sm:w-[90%] mx-auto mt-20 text-base sm:text-xl font-semibold grid grid-cols-3 sm:grid-cols-6 gap-6">
                <div className="h-full flex flex-col items-center gap-3 sm:gap-5">
                    <img src="https://i.pinimg.com/736x/0e/97/27/0e972709749e682fb5bf8d85dcb2e35d.jpg" className="w-14 h-14 sm:w-17 sm:h-15 rounded-full" alt="" />
                    <h2 className="text-center">QR Scan</h2>
                </div>
                <div className="h-full flex flex-col items-center gap-3 sm:gap-5">
                    <img src="https://w7.pngwing.com/pngs/213/438/png-transparent-payment-computer-icons-money-pay-per-click-cheque-telesales-logo-payment-mobile-payment.png" className="w-14 h-14 sm:w-17 sm:h-15 rounded-full" alt="" />
                    <h2 className="text-center">Pay</h2>
                </div>
                <div className="h-full flex flex-col items-center gap-3 sm:gap-5">
                    <img src="https://www.svgrepo.com/show/402994/bank.svg" className="w-14 h-14 sm:w-17 sm:h-15 rounded-full" alt="" />
                    <h2 className="text-center">Bank Transfer</h2>
                </div>
                <div className="h-full flex flex-col items-center gap-3 sm:gap-5">
                    <img src="https://www.shutterstock.com/image-vector/mobile-recharge-outline-icon-vector-260nw-2664101957.jpg" className="w-14 h-14 sm:w-17 sm:h-15 rounded-full" alt="" />
                    <h2 className="text-center">Mobile Recharge</h2>
                </div>
                <div className="h-full flex flex-col items-center gap-3 sm:gap-5">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNkSBj8fkiqS93VrjkDMyh14kuUfL-Xp2Stg&s" className="w-14 h-14 sm:w-17 sm:h-15 rounded-full" alt="" />
                    <h2 className="text-center">Electricity</h2>
                </div>
                <div className="h-full flex flex-col items-center gap-3 sm:gap-5">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgjqDWOEp47WOdKK9L6hBHc0UChjCMMbgMqQ&s" className="w-14 h-14 sm:w-17 sm:h-15 rounded-full" alt="" />
                    <h2 className="text-center">DTH/Cable TV</h2>
                </div>
            </div>
            <div className="mt-12 border-t border-gray-300">
                <div className="w-[95%] sm:w-[90%] mx-auto mt-10 flex flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-between">
                    <div onClick={() => navigate('/history')} className="bg-[#2972ff] w-full sm:w-[20%] text-white p-3 px-5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
                        <NotebookTextIcon />
                        <p>View Transaction History</p>
                    </div>
                    <div className="bg-[#2972ff] w-full sm:w-[20%] text-white p-3 px-5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
                        <WalletIcon />
                        <p>Check Current Balance</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage
