import { useState, type ChangeEvent } from "react";
import type { CheckBoxNode, CheckBoxProps } from "./Type";
import { CheckBoxData } from "./Data";

function CheckBox({ data, setChecked, Checked }: CheckBoxProps) {
  function handleChange(isChecked: boolean, node: CheckBoxNode) {
    setChecked((prev) => {
      const newState: Record<number, boolean> = {
        ...prev,
        [node.id]: isChecked,
      };

      function CheckForChild(node: any): void {
        if (!node?.Children) return;

        const children = Array.isArray(node.Children)
          ? node.Children
          : [node.Children];

        for (const child of children) {
          newState[child.id] = isChecked;
          CheckForChild(child);
        }
      }

      CheckForChild(node);

      function CheckForParent(node: any): boolean {
        if (!node?.Children) return newState[node.id] || false;

        const children = Array.isArray(node.Children)
          ? node.Children
          : [node.Children];

        const allChecked = children.every((child: any) =>
          CheckForParent(child)
        );

        newState[node.id] = allChecked;
        return allChecked;
      }

      CheckBoxData.forEach((node) => CheckForParent(node));

      return newState;
    });
  }

  return (
    <div>
      {data.map((node) => (
        <div style={{ margin: "1.5rem" }} key={node.id}>
          <label>
            {node.name}{" "}
            <input
              type="checkbox"
              checked={Checked[node.id] || false}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleChange(e.target.checked, node)
              }
            />
          </label>
          {node.Children && (
            <CheckBox
              data={
                Array.isArray(node.Children) ? node.Children : [node.Children]
              }
              setChecked={setChecked}
              Checked={Checked}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [Checked, setChecked] = useState<Record<number, boolean>>({});

  return (
    <div>
      <CheckBox data={CheckBoxData} Checked={Checked} setChecked={setChecked} />
    </div>
  );
}
