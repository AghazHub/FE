import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DateOnlyPicker } from "@/components/ui/DateOnlyPicker";

vi.mock("react-datepicker", () => {
  return {
    default: ({
      selected,
      onChange,
      placeholderText,
      className,
    }: {
      selected: Date | null;
      onChange: (date: Date | null) => void;
      placeholderText?: string;
      className?: string;
    }) => {
      const value = selected
        ? `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(2, "0")}-${String(selected.getDate()).padStart(2, "0")}`
        : "";

      return (
        <input
          aria-label={placeholderText || "date-input"}
          className={className}
          value={value}
          onChange={(event) => {
            const nextValue = event.target.value;
            if (!nextValue) {
              onChange(null);
              return;
            }

            const [year, month, day] = nextValue.split("-").map(Number);
            onChange(new Date(year, month - 1, day));
          }}
        />
      );
    },
  };
});

describe("DateOnlyPicker", () => {
  function renderWithMantine(component: React.ReactElement) {
    return render(<MantineProvider>{component}</MantineProvider>);
  }

  it("reflects controlled prop updates after rerender", () => {
    const onChange = vi.fn();
    const { rerender } = renderWithMantine(
      <DateOnlyPicker
        label="Due date"
        value="2026-03-10"
        onChange={onChange}
        placeholder="Pick date"
      />,
    );

    const input = screen.getByLabelText("Pick date") as HTMLInputElement;
    expect(input.value).toBe("2026-03-10");

    rerender(
      <MantineProvider>
        <DateOnlyPicker
          label="Due date"
          value="2026-03-12"
          onChange={onChange}
          placeholder="Pick date"
        />
      </MantineProvider>,
    );

    expect(input.value).toBe("2026-03-12");
  });

  it("emits an empty string when cleared", () => {
    const onChange = vi.fn();
    renderWithMantine(
      <DateOnlyPicker
        label="Due date"
        value="2026-03-10"
        onChange={onChange}
        placeholder="Pick date"
      />,
    );

    fireEvent.change(screen.getByLabelText("Pick date"), {
      target: { value: "" },
    });

    expect(onChange).toHaveBeenCalledWith("");
  });

  it("renders invalid values as empty instead of crashing", () => {
    renderWithMantine(
      <DateOnlyPicker
        label="Due date"
        value="invalid-date"
        onChange={vi.fn()}
        placeholder="Pick date"
      />,
    );

    expect(
      (screen.getByLabelText("Pick date") as HTMLInputElement).value,
    ).toBe("");
  });
});
