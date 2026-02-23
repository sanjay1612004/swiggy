import { useDispatch } from "react-redux";
import { removeItem } from "../cartSlice";

function ItemCart({items}){
    const dispatch=useDispatch()
    function removeitem(p){
        dispatch(removeItem(p))
        console.log(p)
    }
    return (
        <>
                    {items.map((item)=>(
            <div key={item.card.info.id} className="border-b-2 border-gray-200 shadow-sm text-left p-2 flex">
            {/* <div className="flex"> */}
            <div className="w-9/12">
                <div className=""> 
                    <span className=" font-medium">{item.card.info.name}</span><br/>
                    <span className="font-medium ">  - ₹{item.card.info.defaultPrice?item.card.info.defaultPrice/100:item.card.info.price/100}</span><br />
                    <button className="bg-red-600 text-white font-bold rounded px-2 text-sm cursor-pointer" onClick={()=>removeitem(item.card.info.id)}>remove</button>

                </div>
                
            </div>
            <div className="w-3/12 flex flex-col items-center relative">
            <img src={
                    item.card.info.imageId ? "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/"+item.card.info.imageId : "https://cdn.dribbble.com/userupload/22570626/file/original-379b4978ee41eeb352e0ddacbaa6df96.jpg"
                    }  height={75} width={75} onError={(e) => {
             e.target.src =
      "https://cdn.dribbble.com/userupload/22570626/file/original-379b4978ee41eeb352e0ddacbaa6df96.jpg";
        }} />


  </div>
            </div>

        ))}

        </>
    )
}
export default ItemCart