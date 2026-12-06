import { render, screen } from "@testing-library/react";
import { LoginPage } from "./page";

describe("LoginPage", () => {
  it("renders the sign in heading", () => {
    render(<LoginPage />);
    expect(screen.getByRole("heading", { name: /sign in to the portal/i })).toBeInTheDocument();
  });
});
