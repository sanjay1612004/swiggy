import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Body from '../Body'
import '@testing-library/jest-dom'
import { vi } from "vitest";
import { BrowserRouter } from "react-router-dom";
const data={  data: {
    cards: [
      {}, {}, {}, {},
      {
        card: {
          card: {
            gridElements: {
              infoWithStyle: {
                restaurants: [
                  {
                    info: {
                      id: "1",
                      name: "Test",
                      avgRating: 4.8,
                      veg: true
                    }
                  }
                ]
              }
            }
          }
        }
      }
    ]
  }
}

global.fetch=vi.fn(()=>{
    return Promise.resolve({
        json:()=>{
            return Promise.resolve(data)
        }
    })
})
it("testing topres",async()=>{
    render(
    <BrowserRouter>
        <Body/>
    </BrowserRouter>
    
)
    const rescards=screen.getAllByTestId('rescards')
    expect(rescards).toBe(8)
    const topres=await screen.findAllByRole('button')
      expect(topres.length).toBeGreaterThan(0)
    
})