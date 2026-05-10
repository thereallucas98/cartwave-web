import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Footer } from "@/components/sections/Footer";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
  },
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("Footer newsletter form", () => {
  it("shows error when submitted with empty email", async () => {
    const user = userEvent.setup();
    render(<Footer />);

    const submit = screen.getByRole("button", { name: /inscrever/i });
    await user.click(submit);

    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });

  it("shows error for invalid email", async () => {
    const user = userEvent.setup();
    render(<Footer />);

    const input = screen.getByPlaceholderText(/seu e-mail/i);
    await user.type(input, "notanemail");

    const submit = screen.getByRole("button", { name: /inscrever/i });
    await user.click(submit);

    expect(await screen.findByRole("alert")).toHaveTextContent(/e-mail inválido/i);
  });

  it("calls toast.success and resets on valid email", async () => {
    const { toast } = await import("sonner");
    const user = userEvent.setup();
    render(<Footer />);

    const input = screen.getByPlaceholderText(/seu e-mail/i);
    await user.type(input, "test@example.com");

    const submit = screen.getByRole("button", { name: /inscrever/i });
    await user.click(submit);

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        "Inscrição confirmada!",
        expect.objectContaining({ description: expect.any(String) }),
      );
    });

    expect((input as HTMLInputElement).value).toBe("");
  });
});
