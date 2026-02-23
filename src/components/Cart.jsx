import { useDispatch, useSelector } from "react-redux"
import Header from "./Header"
import ItemList from "./ItemList"
import ItemCart from "./ItemCart"
import { ClearCart } from "../cartSlice"

function Cart(){
    const cartItems=useSelector(store=>store.cart.items)
    const dispatch=useDispatch()
    function handleclear(){
        dispatch(ClearCart())
    }
    return (
        <>
        <Header/>
        <div className="flex justify-around my-2">
             <h1 className="text-center font-bold m-2 uppercase text-3xl text-amber-400">cart page</h1>
        <button className=" bg-gray-800 px-2 text-sm text-white rounded cursor-pointer " onClick={handleclear}>Clear cart</button>
        </div>
       
        <div className="w-6/12 mx-auto">
            {/* <ItemList items={cartItems}/> */}
            <ItemCart items={cartItems}/>
        </div>
        {cartItems.length==0?<h1 className="text-center text-3xl font-bold h-[60vh] flex justify-center items-center">Add items to cart</h1>:null}
        </>
    )
}
export default Cart