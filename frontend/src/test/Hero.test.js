import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extended-expect";
import Hero from "../landing_page/home/Hero";

describe("Hero Component", () => {
  test("renders hero image", () => {
    render(<Hero />);
    const heroImage = screen.getBuyAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "/Imgs/homeHero (1).png");
  });
});
