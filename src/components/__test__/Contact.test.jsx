import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import "@testing-library/jest-dom";
import Contact from "../Contact";

describe("this is to test contact page",()=>{
    test("should load contact component",()=>{
    render(<Contact/>)
    const heading=screen.getByText("this is Contact")
    expect(heading).toBeInTheDocument()
    })
test("should load by button",()=>{
    render(<Contact/>)
    const btn=screen.getByRole("button")
    expect(btn).toBeInTheDocument()
    })

it("should give correct count of input",()=>{
    render(<Contact/>)
    const notextboxes=screen.getAllByRole('textbox')
    console.log(notextboxes)
    expect(notextboxes.length).toBe(2)

    })


})

