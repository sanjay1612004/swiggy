const Restcard = (props) => {
  const { name, cloudinaryImageId, cuisines, avgRating, sla, costForTwo ,areaName,veg} =
    props.all;

  return (
    <div className="Restcard hover:scale-110 transition  my-10 ">
      <img
        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/${cloudinaryImageId}`}
        alt="Restaurant food"
        className="rest-img"
      />

      <h3 className="rest-name line-clamp-1">{name}</h3>

      <p className="rest-cuisine line-clamp-1">{cuisines?.join(", ")}</p>

      <div className="rest-info">
        <span className="rating">⭐ {avgRating}</span>
        <span className="time">{sla?.slaString}</span>
        <span className="price">{costForTwo}</span>

      </div>
      <span className="area" style={{ display: "block", paddingTop: "20px" }}>{areaName}</span>

    </div>
  );
};


export const Withveglabel=(Restcard)=>{
  return (props)=>{
    return (
      <div className="relative">
        {/* <label htmlFor="" className=" absolute">Veg Only</label> */}
        <label className="absolute top-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow z-10">
          Veg Only
        </label>
        <Restcard {...props}/>
      </div>
    )
  }
}

export default Restcard;