import { useDispatch } from "react-redux";
import { addItem } from "../cartSlice";

function ItemList({items}){
    console.log(items)
    const dispatch=useDispatch()
    function handleitem(p) {
        dispatch(addItem(p))
    }
    return (
        <>
        {items.map((item)=>(
            <div key={item.card.info.id} className="border-b-2 border-gray-200 shadow-sm text-left p-2 flex">
            {/* <div className="flex"> */}
            <div className="w-9/12">
                <div className=""> 
                    <span className=" font-medium">{item.card.info.name}</span>
                    <span className="font-medium ">  - ₹{item.card.info.defaultPrice?item.card.info.defaultPrice/100:item.card.info.price/100}</span>
                </div>
                <p className="text-sm font-light">
                    <span className="line-clamp-2">{item.card.info.description}</span>
                </p>
            </div>
            <div className="w-3/12 flex flex-col items-center relative">
            <img src={
                    item.card.info.imageId ? "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/"+item.card.info.imageId : "https://cdn.dribbble.com/userupload/22570626/file/original-379b4978ee41eeb352e0ddacbaa6df96.jpg"
                    }  height={50} width={150} onError={(e) => {
             e.target.src =
      "https://cdn.dribbble.com/userupload/22570626/file/original-379b4978ee41eeb352e0ddacbaa6df96.jpg";
        }} />
        <button className="bg-red-600 w-1/2 text-center text-white rounded-md px-2 py-1 text-sm font-bold absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 cursor-pointer hover:bg-amber-950"
        onClick={()=>handleitem(item)}>ADD</button>
  {/* </div> */}
  </div>
            </div>
        ))}
        </>
    )
}
export default ItemList;