import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "../landing_page/home/Hero.jsx"; // make sure relative path is correct

describe("Hero Component", () => {
  it("renders hero image with correct attributes", () => {
    render(<Hero />);
    
    // check alt text
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
    
    // check src path
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });

  it("renders heading and button text", () => {
    render(<Hero />);
    
    expect(
      screen.getByRole("heading", { name: /Invest in everything/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /Sign up for free/i })
    ).toBeInTheDocument();
  });
});
