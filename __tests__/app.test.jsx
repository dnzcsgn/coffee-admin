import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import App from "../src/App";
import { StoreProvider } from "../src/context/StoreContext";

function setup() {
  return render(
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>,
  );
}

beforeEach(() => {
  // Reset the local mock DB before each test
  localStorage.clear();
});

describe("Admin Portal", () => {
  it("renders landing page", async () => {
    setup();

    expect(
      await screen.findByRole("heading", { name: /Admin • Coffee R Us/i }),
    ).toBeInTheDocument();
  });

  it("adds a new product via the form", async () => {
    setup();

    fireEvent.click(screen.getByRole("link", { name: /Add Product/i }));

    // Fill the form
    fireEvent.change(screen.getByPlaceholderText(/Espresso Roast/i), {
      target: { value: "Test Roast" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Ethiopia/i), {
      target: { value: "Brazil" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Flavor notes, roast/i), {
      target: { value: "Bold and bright" },
    });
    fireEvent.change(screen.getByPlaceholderText(/11.50/i), {
      target: { value: "9.99" },
    });

    // Submit
    fireEvent.click(screen.getByRole("button", { name: /Create Product/i }));

    expect(
      await screen.findByRole("heading", { name: /Manage: Test Roast/i }),
    ).toBeInTheDocument();
  });

  it("updates price on detail page", async () => {
    setup();

    // Click the nav link labeled exactly "Products"
    fireEvent.click(screen.getByRole("link", { name: /^Products$/i }));

    // Wait for product list to load
    await screen.findByTestId("product-1");

    const manageLinks = await screen.findAllByRole("link", {
      name: /^Manage$/i,
    });
    fireEvent.click(manageLinks[0]);

    // Change the price and save
    const priceInput = await screen.findByLabelText(/Price/i);
    fireEvent.change(priceInput, { target: { value: "15.25" } });
    fireEvent.click(screen.getByRole("button", { name: /Save Changes/i }));

    // Verify updated price
    expect(await screen.findByText(/15\.25/)).toBeInTheDocument();
  });
});
