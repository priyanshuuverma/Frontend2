import React from 'react'
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CreateAccount from './Auth/CreateAccount'
import Body from './Body.jsx'
import SignUp from './Auth/SignUp.jsx'
import Page from './Component/page.jsx'
import { ToastContainer, toast } from 'react-toastify';
import Homepage from './Component/Homepage.jsx'
import TrainList from './Component/TrainList.jsx'
import BookTicket from './Component/BookTicket.jsx'
const App = () => {
  return (  
 <Body>
   <ToastContainer position='bottom-center' />
    <Routes>
        <Route path='/homepage' element={<Homepage />} />
        <Route path='/Irctc/bookTicket/checkTrain' element={<TrainList/>} />
        <Route path='/Irctc/bookTicket/checkTrain/book/ConfirmationPage' element={<Page />} />
        <Route path='/Irctc/bookTicket/checkTrain/book/:trainNumber/:class' element={<BookTicket />} />
        <Route path="/Sign-up?" element={<SignUp />} />
        <Route path="/Create-account-irctc-auth?" element={<CreateAccount />} /> 
    </Routes>
  </Body>
  )
}

export default App

