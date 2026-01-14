import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTransactions } from "../context/TransactionContext";

function PaymentResultPage() {
    const [params] = useSearchParams();

    const to = params.get("to");
    const orderId = params.get("orderId");
    const status = params.get("status");
    const amount = params.get("amount");

    const { addTransaction } = useTransactions();

    useEffect(() => {
        const ecommUrl = import.meta.env.VITE_ECOMM_APP_URL;

        if (status === "Payment_Success" && to) {
            const trnxID = "TRNX" + Date.now();
            const date = new Date().toLocaleString();

            addTransaction(
                to,
                trnxID,
                amount ? parseFloat(amount) : 0,
                date
            );

            const timer = setTimeout(() => {
                window.location.href =
                    `${ecommUrl}/orders?orderId=${orderId}&status=${status}`;
            }, 4000);

            return () => clearTimeout(timer);
        } else {
            const timer = setTimeout(() => {
                window.location.href =
                    `${ecommUrl}/orders?orderId=${orderId}&status=Failed`;
            }, 4000);

            return () => clearTimeout(timer);
        }
    }, [status, to, amount, orderId, addTransaction]);

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            {status === "Payment_Success" ? (
                <div className="flex flex-col items-center gap-3 sm:gap-4">
                    <img src="https://www.pngplay.com/wp-content/uploads/12/Check-Mark-Tick-PNG-HD-Free-File-Download.png" className="w-16 h-16 sm:w-20 sm:h-20" />
                    <h2 className="text-xl sm:text-2xl text-green-600 font-semibold text-center">Payment Successful</h2>
                    <p className="text-base sm:text-xl text-center">Redirecting to Merchant App...</p>
                </div>
            ) : (
                <h2 className="text-xl sm:text-2xl text-red-600 font-semibold text-center">Payment Failed</h2>
            )}
        </div>
    );
}

export default PaymentResultPage;
