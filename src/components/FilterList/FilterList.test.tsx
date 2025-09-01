import { render, screen, fireEvent } from "@testing-library/react";
import FilterList from "./FilterList";

describe("FilterList Component with exact + partial match logic", () => {
  test("renders initial list", () => {
    render(<FilterList />);
    expect(screen.getByText("1101")).toBeInTheDocument();
    expect(screen.getByText("1102")).toBeInTheDocument();
    expect(screen.getByText("1103")).toBeInTheDocument();
  });

  test("filters exact input only when exact matches exist", () => {
    render(<FilterList />);
    const input = screen.getByPlaceholderText(/Type e.g. 1101 1102/i);
    fireEvent.change(input, { target: { value: "1101 1102" } });

    expect(screen.getByText("1101")).toBeInTheDocument();
    expect(screen.getByText("1102")).toBeInTheDocument();
    expect(screen.queryByText("1103")).not.toBeInTheDocument();
  });

  test("filters with partial input match when no exact input", () => {
    render(<FilterList />);
    const input = screen.getByPlaceholderText(/Type e.g. 1101 1102/i);
    fireEvent.change(input, { target: { value: "110" } });

    expect(screen.getByText("1101")).toBeInTheDocument();
    expect(screen.getByText("1102")).toBeInTheDocument();
    expect(screen.getByText("1103")).toBeInTheDocument();
  });

  test("exact input takes priority over partial input", () => {
    render(<FilterList />);
    const input = screen.getByPlaceholderText(/Type e.g. 1101 1102/i);
    fireEvent.change(input, { target: { value: "110 1103" } });

    expect(screen.getByText("1103")).toBeInTheDocument();
    expect(screen.queryByText("1101")).not.toBeInTheDocument();
    expect(screen.queryByText("1102")).not.toBeInTheDocument();
  });

  test("resets input when Reset button clicked", () => {
    render(<FilterList />);
    const input = screen.getByPlaceholderText(/Type e.g. 1101 1102/i);
    const resetButton = screen.getByText(/Reset/i);

    fireEvent.change(input, { target: { value: "1101" } });
    expect(screen.getByText("1101")).toBeInTheDocument();
    expect(screen.queryByText("1102")).not.toBeInTheDocument();

    fireEvent.click(resetButton);

    // After reset, all items visible again
    expect(screen.getByText("1101")).toBeInTheDocument();
    expect(screen.getByText("1102")).toBeInTheDocument();
    expect(screen.getByText("1103")).toBeInTheDocument();
  });

  test("shows no matches message when nothing found", () => {
    render(<FilterList />);
    const input = screen.getByPlaceholderText(/Type e.g. 1101 1102/i);
    fireEvent.change(input, { target: { value: "9999" } });

    expect(screen.getByText(/No matches found ❌/i)).toBeInTheDocument();
    expect(screen.queryByText("1101")).not.toBeInTheDocument();
    expect(screen.queryByText("1102")).not.toBeInTheDocument();
    expect(screen.queryByText("1103")).not.toBeInTheDocument();
  });
});
