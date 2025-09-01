import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App Component Smoke Test", () => {
    test("renders App without crashing", () => {
        render(<App />);
    });

    test("renders FilterList component inside App", () => {
        render(<App />);

        const inputElement = screen.getByPlaceholderText(/Type e.g. 1101 1102/i);
        expect(inputElement).toBeInTheDocument();

        const resetButton = screen.getByText(/Reset/i);
        expect(resetButton).toBeInTheDocument();
    });
});
