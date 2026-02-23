import Restcard,{Withveglabel} from "./RestCard";
import { useState, useEffect } from "react";
import {Link} from "react-router-dom"
import useOnlineStatus from "../../useOnlineStatus";

const Body = () => {
  const [restaurantList1, setRestaurantList1] = useState([]);
  const[filtered,setfiltered]=useState([])
  const [searchval,setsearchval]=useState('')
  const onlineStatus=useOnlineStatus()
  const Restaurantveg= Withveglabel(Restcard)

  useEffect(() => {
    fetchdata();
  }, []);

  async function fetchdata() {
    const res = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.01020&lng=76.97010&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const resjson = await res.json();

    const restaurants =
      resjson?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    console.log(resjson?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants.info)

    setRestaurantList1(restaurants || []);
    setfiltered(restaurants || [])
  }
  
  {console.log(restaurantList1)}
  if (restaurantList1.length===0){
    return <h1>Loading....</h1>
  }
  return (
    <div className="body mb-2" >
      <div className="container3 mt-2">
        <button onClick={()=>{
        let newres=restaurantList1.filter((res)=>res.info.avgRating>4.6)
        setfiltered(newres)
      }} className="bg-red-600 text-white px-1 mx-2 text-sm rounded font-bold">Top Restaurants</button>
        <div className="serachbxs">
          <input type="text" value={searchval} onChange={(e)=>{setsearchval(e.target.value)
          }} className="border border-gray-300 px-2"/>
          <button onClick={()=>{
            const filtered=restaurantList1.filter((res)=>res.info.name
            .toLowerCase()
            .includes(searchval.toLowerCase()))
        setfiltered(filtered)}} className=" bg-blue-800 text-white m-2 p-1 text-sm rounded">Search</button>
        </div>
      </div>
      
      <div className="restrocontainer " >
        {filtered.map((res) => (


         <Link to={"/restaurants/"+res.info.id}>

          {/* <Restcard key={res.info.id} all={res.info} /> */}

          {res.info?.veg ? <Restaurantveg key={res.info.id} all={res.info} />:<Restcard key={res.info.id} all={res.info} />}

          </Link> 


        ))}
      </div>
    </div>
  );
};

export default Body;