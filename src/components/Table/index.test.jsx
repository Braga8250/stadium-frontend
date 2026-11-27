import React from "react";
import { render } from "@testing-library/react";
import Table from ".";

describe("Table", () => {
  let columns;
  let rows;
  let props;

  beforeEach(() => {
    // Default props: two columns, two rows
    columns = ["name", "age"];

    rows = {
      data: [
        {
          name: "Chris",
          age: "14",
        },
        {
          name: "Heitor",
          age: "15",
        },
      ],
    };

    props = {
      columns,
      rows,
    };
  });

  it("renders the component", () => {
    const { container } = render(<Table {...props} />);

    expect(container).toMatchSnapshot();
  });

  describe("when dont exists data", () => {
    beforeEach(() => {
      // Override rows: empty table
      rows = {
        data: [],
      };

      props = {
        ...props,
        rows,
      };
    });

    it("renders the component", () => {
      const { container } = render(<Table {...props} />);

      expect(container).toMatchSnapshot();
    });
  });
});
