import { render,screen } from "@testing-library/react"
import Header from "../Header"
import { Provider } from "react-redux"
import { expect, it } from "vitest"
import appStore from "../../appStore"
import { BrowserRouter } from "react-router-dom"
import "@testing-library/jest-dom"

it("should the header component with image",()=>{
   render(
    <Provider store={appStore}>
         <BrowserRouter>
    <Header/>
     </BrowserRouter>
    </Provider>
   )

    const image=screen.getByRole("img")
    expect(image).toBeInTheDocument()

    const contact=screen.getByText("Contact")
    expect(contact).toBeInTheDocument()

    const topres=screen.getByText("FoodApp")
    expect(topres).toBeInTheDocument()
})


it("it should the header component with cart",()=>{
   render(
    <Provider store={appStore}>
         <BrowserRouter>
    <Header/>
     </BrowserRouter>
    </Provider>
   )

   const cart=screen.getByText("Cart (0)")
   expect(cart).toBeInTheDocument()


})