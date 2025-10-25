import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Routes, useLocation  ,Route} from 'react-router-dom'
import Home from './pages/Home'
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars'
import MyBookings from './pages/MyBookings'
import Footer from './components/Footer'
import Layout from './pages/owner/Layout'
import Dashboard from './pages/owner/Dashboard'
import { AddCar } from './pages/owner/AddCar'
import ManageCars from './pages/owner/ManageCars'
import ManageBookings from './pages/owner/ManageBookings'
import Login from './components/Login'
import {Toaster} from 'react-hot-toast'
import { useAppContext } from './context/AppContext'


const App = () => {

    // const [showLogin, setShowLogin] = useState(false)
    const {showLogin} = useAppContext()
    const isOwnerPath = useLocation().pathname.startsWith('/owner')

    return (
    <>
     <Toaster/>
            {showLogin && <Login />}
            
            {!isOwnerPath && <Navbar />}


        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/car-details/:id' element={<CarDetails/>}/>
            <Route path='/cars' element={<Cars/>}/>
            <Route path='/my-bookings' element={<MyBookings/>}/>
            
            <Route path='/owner' element={<Layout/>}>
                    <Route index element={<Dashboard/>}/>
                    <Route path="add-car" element={<AddCar/>}/>
                    <Route path="manage-cars" element={<ManageCars/>}/>
                    <Route path="manage-bookings" element={<ManageBookings/>}/>
            </Route>
        
        </Routes> 
        {!isOwnerPath && <Footer/>}
        
    </>
    )
}
export default App




// // React import kiya aur useState hook bhi import kar liya (state handle karne ke liye)  
// import  { useState } from 'react'

// // apna Navbar component import kar liya  
// import Navbar from './components/Navbar'

// // react-router-dom se Routes, useLocation aur Route import kiya (routing ke liye)  
// import { Routes, useLocation , Route } from 'react-router-dom'

// // alag-alag pages import kiye  
// import Home from './pages/Home'
// import CarDetails from './pages/CarDetails'
// import Cars from './pages/Cars'
// import MyBookings from './pages/MyBookings'

// // Footer component bhi import kar liya  
// import Footer from './components/Footer'


// // yaha se apna main App component start ho raha hai  
// const App = () => {

//     // ek state banayi showLogin (default false) — login popup/feature dikhane ke liye  
//     const [showLogin, setShowLogin] = useState(false)

//     // current location (url path) nikal rahe hain aur check kar rahe hain agar '/owner' se start ho raha hai ya nahi  
//     const isOwnerPath = useLocation().pathname.startsWith('/owner')

//     // return ke andar pura UI render kar rahe hain  
//     return (<>
//         <div>
//             {/* agar URL '/owner' se start nahi hota to Navbar dikhayenge */}
//             {!isOwnerPath && <Navbar setShowLogin={setShowLogin} />}
//         </div>

//         {/* Routes define kiye — kaunsa path pe kaunsa page dikhna chahiye */}
//         <Routes>
//             {/* home page */}
//             <Route path='/' element={<Home/>}/>
//             {/* car details page (id dynamic hogi) */}
//             <Route path='/car-details/:id' element={<CarDetails/>}/>
//             {/* sabhi cars ka page */}
//             <Route path='/car' element={<Cars/>}/>
//             {/* mera bookings wala page */}
//             <Route path='/my-bookings' element={<MyBookings/>}/>
//         </Routes> 

//         {/* agar URL '/owner' wala nahi hai to footer bhi dikhayenge */}
//         {!isOwnerPath && <Footer/>}
        
//     </>
//     )
// }

// // App ko default export kar rahe hain taki dusri jagah use kar sake  
// export default App
