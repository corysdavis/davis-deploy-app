import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Cory Davis heading", () => {
  render(<App />);
  expect(screen.getByText(/cory davis/i)).toBeInTheDocument();
});
