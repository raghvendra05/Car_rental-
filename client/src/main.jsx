// import { StrictMode } from 'react'  
// React ka StrictMode import kiya (ye debugging aur warnings dikhane ke काम aata hai, par abhi use nahi kar rahe)

// react-dom/client se createRoot import kar rahe hain  
import { createRoot } from 'react-dom/client'

// apna main CSS file import kar rahe hain  
import './index.css'

// App.jsx file ko import kiya jisme hamara main React component hai  
import App from './App.jsx'

// BrowserRouter ko import kiya react-router-dom se (routing handle karne ke liye)  
import { BrowserRouter } from 'react-router-dom'

import { AppProvider } from './context/AppContext.jsx'

// react ka root banake DOM ke andar render karne ka kaam yaha se start hota hai  
createRoot(document.getElementById('root')).render(
  // pura App ko BrowserRouter ke andar wrap kiya taki routing properly kaam kare  
  <BrowserRouter>

    <AppProvider>
      <App />
    </AppProvider>
    {/* apna main App component render kar rahe hain */}

  </BrowserRouter>
)
