import { useState } from "react"
import ItemList from "./ItemList"

function RestaurantCategory({data}){
    const [showItems,setshowItems]=useState(false)
    function handleclick(){
        console.log("btn clicked")
        setshowItems(!showItems)
    }
    return (
        <>
        <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4  ">
        <div className="flex justify-between cursor-pointer" onClick={handleclick}>
            <span className="font-bold text-lg">{data.title}({data.itemCards.length})</span>
            <span className="font-bold text-2xl">{showItems ? "-" : "+"}</span>
        </div>
            
        {showItems && <ItemList items={data.itemCards}/>}
        </div>
        </>
    )
}
export default RestaurantCategory