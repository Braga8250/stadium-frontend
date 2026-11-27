import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import * as hookGet from "../../hooks/useGetData";
import * as hookPost from "../../hooks/usePostData";
import { TabContext } from "../../contexts";
import Games from ".";

describe("Games", () => {
  let setGamesCountMock;
  let addDataMock;

  beforeEach(() => {
    // Mock GET hook: no games by default
    vi.spyOn(hookGet, "useGetData").mockReturnValue({
      data: {
        data: [],
      },
      isLoading: false,
    });

    // Fake functions to check if they were called
    addDataMock = vi.fn(() => {});
    setGamesCountMock = vi.fn();

    // Mock POST hook
    vi.spyOn(hookPost, "usePostData").mockReturnValue({
      addData: addDataMock,
      isLoading: false,
    });
  });

  // Wrap the component in the context provider, like in the app
  const renderComponent = (
    component,
    value = { setGamesCount: setGamesCountMock },
  ) => {
    return <TabContext.Provider value={value}>{component}</TabContext.Provider>;
  };

  it("renders the component", () => {
    const { container } = render(renderComponent(<Games />));

    expect(container).toMatchSnapshot();
  });

  describe("when the data has games", () => {
    beforeEach(() => {
      // Override GET mock: return one game
      vi.spyOn(hookGet, "useGetData").mockReturnValue({
        data: {
          data: [
            {
              id: 1,
              date: "22/10/2022",
              name: "Name",
              image: "url",
              team: {
                visitor: "visitor",
                home: "home",
              },
            },
          ],
        },
        isLoading: false,
      });
    });

    it("show must call the setGames", () => {
      render(renderComponent(<Games />));

      expect(setGamesCountMock).toHaveBeenCalledWith(1);
    });
  });

  describe("when is loading games", () => {
    beforeEach(() => {
      // Override GET mock: still loading
      vi.spyOn(hookGet, "useGetData").mockReturnValue({
        data: {
          data: [],
        },
        isLoading: true,
      });
    });

    it("renders the component with loading", () => {
      render(renderComponent(<Games />));

      expect(screen.getByText("Is Loading")).toBeInTheDocument();
    });
  });

  describe("when is happens an error", () => {
    beforeEach(() => {
      // Override GET mock: error
      vi.spyOn(hookGet, "useGetData").mockReturnValue({
        data: {
          data: [],
        },
        isError: true,
      });
    });

    it("renders the component with error", () => {
      render(renderComponent(<Games />));

      expect(screen.getByText("UPPSSSS")).toBeInTheDocument();
    });
  });

  describe("when is posting", () => {
    beforeEach(() => {
      // Override POST mock: saving
      vi.spyOn(hookPost, "usePostData").mockReturnValue({
        addData: () => {},
        isLoading: true,
      });
    });

    it("renders the component with loading", () => {
      render(renderComponent(<Games />));

      expect(screen.getByText("Is Loading")).toBeInTheDocument();
    });
  });

  describe("when is fill the all inputs", () => {
    it("renders the component with inputs filled", async () => {
      render(renderComponent(<Games />));

      // Find input by role and name
      await userEvent.type(
        screen.getByRole("textbox", { name: /name/i }),
        "Game Porto",
      );
      expect(screen.getByRole("textbox", { name: /name/i })).toHaveValue(
        "Game Porto",
      );

      // Find date input by data-testid
      await userEvent.clear(screen.getByTestId(/date/i));
      await userEvent.type(screen.getByTestId(/date/i), "2020-01-02");
      expect(screen.getByTestId(/date/i)).toHaveValue("2020-01-02");

      await userEvent.type(
        screen.getByRole("textbox", { name: /image/i }),
        "url",
      );
      expect(screen.getByRole("textbox", { name: /image/i })).toHaveValue(
        "url",
      );

      // Find input by label text
      await userEvent.type(screen.getByLabelText(/Visitor/i), "Porto");
      expect(screen.getByLabelText(/Visitor/i)).toHaveValue("Porto");

      await userEvent.type(screen.getByLabelText(/Home/i), "home");
      expect(screen.getByLabelText(/Home/i)).toHaveValue("home");
    });

    it("show call add data with correct values", async () => {
      render(renderComponent(<Games />));

      // Fill only the required fields
      await userEvent.type(
        screen.getByRole("textbox", { name: /name/i }),
        "Game Porto",
      );

      await userEvent.clear(screen.getByTestId(/date/i));
      await userEvent.type(screen.getByTestId(/date/i), "2020-01-02");

      await userEvent.type(
        screen.getByRole("textbox", { name: /image/i }),
        "url",
      );

      await userEvent.type(screen.getByLabelText(/Home/i), "home");

      expect(screen.getByTestId(/submitButton/i)).toBeInTheDocument();
      await userEvent.click(screen.getByTestId(/submitButton/i));

      // Check the form sent the right values to addData
      await waitFor(() => {
        expect(addDataMock).toHaveBeenCalled();
        expect(addDataMock).toHaveBeenCalledWith(
          expect.objectContaining({
            date: "2020-01-02",
            name: "Game Porto",
            image: "url",
            team: {
              home: "home",
              visitor: "",
            },
          }),
          expect.anything(),
        );
      });
    });
  });
});
