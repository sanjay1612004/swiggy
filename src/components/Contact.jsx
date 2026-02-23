import Header from "./Header"

function Contact(){
    return (
        <>
            {/* <Header/> */}
            <h1>this is Contact</h1>
            <h2>contact us for more info</h2>
            <input type="text" placeholder="enter your name"className="border my-2 mx-2"/><br />
            <input type="text" placeholder="enter placeholder" className="border my-2 mx-2"/><br />
            <button className=" bg-red-700 text-white font-bold px-2 mx-2">Submit</button>
        </>
    )
}
export default Contact;