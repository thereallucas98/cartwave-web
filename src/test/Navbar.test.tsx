import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Navbar } from "@/components/sections/Navbar";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt = "", ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => <img alt={alt} {...props} />,
}));

describe("Navbar", () => {
  it("renders main nav links", () => {
    render(<Navbar />);
    expect(screen.getAllByText("Início").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Produtos").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Contato").length).toBeGreaterThan(0);
  });

  it("mobile nav is hidden by default", () => {
    render(<Navbar />);
    const mobileNav = document.getElementById("mobile-nav");
    expect(mobileNav).toHaveAttribute("aria-hidden", "true");
  });

  it("opens mobile menu when hamburger is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const hamburger = screen.getByRole("button");
    await user.click(hamburger);

    const mobileNav = document.getElementById("mobile-nav");
    expect(mobileNav).toHaveAttribute("aria-hidden", "false");
  });

  it("closes mobile menu when a mobile nav link is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const hamburger = screen.getByRole("button");
    await user.click(hamburger);

    const mobileNav = document.getElementById("mobile-nav")!;
    const mobileNavLink = within(mobileNav).getByRole("link", { name: "Início" });
    await user.click(mobileNavLink);

    expect(mobileNav).toHaveAttribute("aria-hidden", "true");
  });
});
