import {Link} from "react-router-dom"
import useOnlineStatus from "../../useOnlineStatus";
import { useContext } from "react";
import UserContext from "../UserContext";
import { useSelector } from "react-redux";
const Header=()=>{
  const onlineStatus=useOnlineStatus()
  const {loggedInUser}=useContext(UserContext)
  console.log(loggedInUser);
  const cartItems=useSelector((store)=>store.cart.items)
  console.log(cartItems)
  
  return (
    <div className="w-full bg-blue-600 flex justify-between px-4 py-2">
    <div className="logocontainer " style={{display:"flex"}}>

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjVVIf86eibvCRG6Szxa_8xXN-_GEz-9pm2Q&s" alt="logo" height={50} width={50}/>
      <p className="mt-2 mx-2"><b>FoodApp</b></p>
    </div>
    <div className="nav-container">
      <nav>
        <ul className="uls mt-2">
          <li className="text-yellow-400 font-extrabold">{onlineStatus ? "online✅":"offline❌" }</li>
          <li><Link to="/"><b className="text-white">Home</b></Link></li>
          <li><Link to="/about"><b className="text-white">About us</b></Link></li>
          <li><Link to="/contact"><b className="text-white">Contact</b></Link></li>
          <li><Link to='/cart'><b className="text-white">Cart ({cartItems.length})</b></Link></li>
        </ul>
      </nav>
    </div>
    </div>
  )
}
export default Header;