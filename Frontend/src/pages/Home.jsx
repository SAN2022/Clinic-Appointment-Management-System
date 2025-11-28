import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home(){
    return (
        <>  
            <Navbar/>
            <div className="flex justify-center items-center"> 
            <div>
                <h2>Welcome to the clinic manager!</h2>
                
                {/* <button className="text-2xl cursor-pointer"> */}
                <Link to={'register'} className="text-2xl cursor-pointer bg-green-800 text-white p-2">Register</Link>
                {/* </button> */}
                
                {/* <button className="text-2xl cursor-pointer bg-red-200"> */}
                <Link to={'login'} className="text-2xl cursor-pointer bg-blue-800 text-white p-2">Login</Link>
                {/* </button> */}
                
            </div>
            </div>
        </>
    )
}