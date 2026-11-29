import { render, screen } from "@testing-library/react";
import { useAuth } from "react-oidc-context";
import { afterEach, describe, expect, it, vi } from "vitest";
import SignedOutPage from "./SignedOutPage";

vi.mock("react-oidc-context", () => ({
  useAuth: vi.fn(),
}));

afterEach(() => {
  vi.clearAllMocks();
});

describe("SignedOutPage", () => {
  it("shows the signed-out message", () => {
    vi.mocked(useAuth).mockReturnValue({ signinRedirect: vi.fn() } as unknown as ReturnType<typeof useAuth>);
    render(<SignedOutPage />);

    expect(screen.getByText(/signed out/i)).toBeInTheDocument();
  });

  it("starts a new sign-in when the button is clicked", async () => {
    const signinRedirect = vi.fn().mockResolvedValue(undefined);
    vi.mocked(useAuth).mockReturnValue({ signinRedirect } as unknown as ReturnType<typeof useAuth>);
    render(<SignedOutPage />);

    screen.getByRole("button", { name: "Enter demo again" }).click();

    expect(signinRedirect).toHaveBeenCalled();
  });
});
