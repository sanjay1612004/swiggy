import Products from "./components/products"
import Users from "./components/users"
import './App.css'
import restaurantList from "./components/dummy"
import Header from "./components/Header";
import Body from "./components/Body";
import { Provider } from "react-redux";
import appStore from "./appStore";
import Contact from "./components/Contact";


function App() {
  return (
    <>
      <Header/>
      <Body/>
      {/* <Contact/> */}
   
    </>
  )
}
export default App