import { useEffect,useState  } from "react";
import {useParams} from 'react-router-dom'
import RestaurantCategory from "./RestaurantCategory";
import Header from "./Header";
function Restaurants(){
    useEffect(()=>{
        fetchdata()
    },[])
    const [resinfo,setresinfo]=useState(null)
    const {id}=useParams()
    console.log(id)

    async function fetchdata() {
        const data=await fetch("https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.01020&lng=76.97010&restaurantId="+id+"&submitAction=ENTER")
        const json=await data.json()
        console.log(data);
        setresinfo(json)
        console.log(json)
    }

    if (resinfo===null){
        return <h1>Loading...</h1>
       }
    const {name,cuisines,costForTwoMessage,avgRating}=resinfo?.data?.cards?.[2]?.card?.card?.info
    console.log(resinfo?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards)
    console.log(resinfo?.data?.cards)
    const items=resinfo?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards
    const categories=resinfo?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(c=>c?.card?.card?.["@type"]==='type.googleapis.com/swiggy.presentation.food.v2.ItemCategory')
    console.log(categories)
    return (
        <>
        <Header/>
        <h1 className="text-center text-3xl font-extrabold mt-2 text-yellow-500">{name}</h1>
        <p className="text-center text-red-700 font-bold">{cuisines.join(',')},{costForTwoMessage}</p>
        
        <div className="text-center">
                    {categories.map((c)=><RestaurantCategory data={c?.card?.card}/>)}

        </div>

        
        </>
    )
}
export default Restaurants;