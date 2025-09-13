import type { CheckBoxDataTypes } from "./Type";

export const CheckBoxData: CheckBoxDataTypes = [
  {
    id: 1,
    name: "parent_1",
    Children: {
      id: 2,
      name: "Parent_1,Child_1",
      Children: [
        { id: 3, name: "Parent_1,Child_1_child_1" },
        { id: 4, name: "Parent_1,Child_1_child_2" },
      ],
    },
  },
  {
    id: 5,
    name: "Parent_2",
    Children: [
      { id: 6, name: "Parent_2_Child_1" },
      { id: 7, name: "Parent_2_Child_2" },
    ],
  },
  {
    id: 8,
    name: "parent_3",
    Children: {
      id: 9,
      name: "Parent_3,Child_1",
      Children: [
        { id: 10, name: "Parent_3,Child_1_child_1" },
        {
          id: 11,
          name: "Parent_3,Child_1_child_2",
          Children: [
            { id: 12, name: "Parent_3,Child_1_child_2,Child_1" },
            { id: 13, name: "Parent_3,Child_1_child_2,Child_2" },
          ],
        },
      ],
    },
  },
];
