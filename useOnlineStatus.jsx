import { useEffect, useState } from "react"

function useOnlineStatus(){
    const [onlineStatus,setonlineStatus]=useState(true)

    useEffect(()=>{
        const handleonline=()=>{setonlineStatus(true)}
        const handleoffline=()=>{setonlineStatus(false)}
        window.addEventListener("online",handleonline)
        window.addEventListener("offline",handleoffline)

        return ()=>{
            window.removeEventListener("online",handleonline)
            window.removeEventListener("offline",handleoffline) 
        }
    },[])

    return onlineStatus


}
export default useOnlineStatus