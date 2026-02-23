import { expect } from "vitest";
import Grocrey from "../Grocrey";

test("this grocrey function",()=>{
    const res=Grocrey(3,4)
    expect(res).toBe(7)
})