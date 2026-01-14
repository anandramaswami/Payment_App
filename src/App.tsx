import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProfilePage from "./pages/ProfilePage"
import LoginPage from "./pages/LoginPage"
import RegPage from "./pages/RegPage"
import PaymentPage from "./pages/PaymentPage"
import PaymentPinPage from "./pages/PaymentPinPage"
import PaymentResultPage from "./pages/PaymentResultPage"
import TransactionHistoryPage from "./pages/TransactionsHistoryPage"


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/profile" element={<ProfilePage />}></Route>
      <Route path="/login" element={<LoginPage />}></Route>
      <Route path="/reg" element={<RegPage />}></Route>
      <Route path="/payment" element={<PaymentPage />}></Route>
      <Route path="/paymentpin" element={<PaymentPinPage />}></Route>
      <Route path="/paymentresult" element={<PaymentResultPage />}></Route>
      <Route path="/history" element={<TransactionHistoryPage />}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
