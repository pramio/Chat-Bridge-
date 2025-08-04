import Navbar from "./components/Navbar";
import{Routes,Route,Navigate} from 'react-router-dom'
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import SignupPage from "./pages/SignUpPage";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";
import {Loader} from "lucide-react"; 


const App = () => {
 
 const {authUser,checkAuth,isCheckingAuth} = useAuthStore();

 useEffect(() =>{
   checkAuth()
 },[checkAuth] );


console.log({authUser});

if (isCheckingAuth && !authUser) 
  return(
 <div className="flex items-center justify-center h-screen"> 
  <Loader className="size-10 animate-spin" />

 </div>
)


  return (
    <div>
      <Navbar/>
    
      <Routes>
        <Route path="/" element={authUser ? <HomePage/> : <Navigate to="/Login"/> } />
        <Route path="/signup" element={ !authUser ? <SignupPage/>: <Navigate to="/"/>} />
        <Route path="/login" element={!authUser ? <LoginPage/>: <Navigate to="/"/>} />
        <Route path="/profile" element={authUser ?<ProfilePage/>: <Navigate to="/Login"/>} />
        <Route path="/settings" element={ <SettingsPage/> } />


      </Routes>
    </div>
  )
}

export default App






// const App = () => {
//   return (
//     <div>
//       <Navber/>
//       <Routes>
//         <Route path="/" element={<HomePage/>}/>
//         <Route path="/login" element={<LoginPage/>}/>
//         <Route path="/signup" element={<SignupPage/>}/>
//         <Route path="/profile" element={<ProfilePage/>}/>
//         <Route path="/settings" element={<SettingsPage/>}/>
//       </Routes>

      

      
//     </div>
//   )
// }

// export default App

