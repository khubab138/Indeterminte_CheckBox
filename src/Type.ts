export type CheckBoxNode = {
  id: number;
  name: string;
  Children?: CheckBoxNode[] | CheckBoxNode;
};

export type CheckBoxDataTypes = CheckBoxNode[];
export type CheckBoxProps = {
  data: CheckBoxDataTypes;
  setChecked: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  Checked: Record<number, boolean>;
};
