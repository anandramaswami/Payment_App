import { createContext, useContext, useState, useEffect } from "react";

type TransactionType = {
    to: string;
    trnx_Id: string;
    amount: number;
    date: string;
}
type TransactionContextType = {
    transactions: TransactionType[];
    addTransaction: (to: string, trnx_Id: string, amount: number, date: string) => void;
}

export const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider = ({ children }: { children: React.ReactNode }) => {
    const [transactions, setTransactions] = useState<TransactionType[]>(() => {
        const stored = localStorage.getItem("transactions");
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }, [transactions]);

    const addTransaction = (to: string, trnx_Id: string, amount: number, date: string) => {
        setTransactions(prev => {
            const exists = prev.some(tx => tx.trnx_Id === trnx_Id);
            if (exists) return prev;
            return [...prev, { to, trnx_Id, amount, date }]
            }
        );
    };

    return (
        <TransactionContext.Provider value={{ transactions, addTransaction }}>
            {children}
        </TransactionContext.Provider>
    );
}

export const useTransactions = () => {
    const context = useContext(TransactionContext);
    if (context === undefined) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }   
    return context;
}