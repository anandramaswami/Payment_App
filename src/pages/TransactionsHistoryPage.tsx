import { useTransactions } from "../context/TransactionContext";
import { useNavigate } from "react-router-dom";

function TransactionHistoryPage() {
    const { transactions } = useTransactions();

    const navigate = useNavigate();

    return (
        <div className="min-h-screen p-4 sm:p-6 bg-blue-100">
            <h1 className="text-2xl sm:text-3xl text-[#2972ff] text-center font-bold mt-6 sm:mt-10 mb-6 sm:mb-10">
                Transaction History
            </h1>
            {transactions.length === 0 ? (
                <p className="text-center text-[#2972ff] font-semibold text-sm sm:text-base">
                    No transactions found
                </p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full bg-white border border-blue-400 shadow-md rounded-lg min-w-[600px]">
                        <thead className="bg-[#2972ff] text-white">
                            <tr>
                                <th className="p-2 sm:p-3 text-left text-sm sm:text-base">Transaction ID</th>
                                <th className="p-2 sm:p-3 text-left text-sm sm:text-base">To</th>
                                <th className="p-2 sm:p-3 text-left text-sm sm:text-base">Amount</th>
                                <th className="p-2 sm:p-3 text-left text-sm sm:text-base">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((tx, index) => (
                                <tr key={index} className="border border-blue-400 hover:bg-blue-50">
                                    <td className="p-2 sm:p-3 text-sm sm:text-base break-all">{tx.trnx_Id}</td>
                                    <td className="p-2 sm:p-3 text-sm sm:text-base break-all">{tx.to}</td>
                                    <td className="p-2 sm:p-3 text-sm sm:text-base font-semibold">₹{tx.amount}</td>
                                    <td className="p-2 sm:p-3 text-sm sm:text-base">{tx.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-5 w-full flex justify-center">
                        <button className="mt-4 bg-[#2972ff] text-white px-4 py-2 rounded hover:bg-blue-600" onClick={() => navigate('/')}>
                            Back to Home
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TransactionHistoryPage;
