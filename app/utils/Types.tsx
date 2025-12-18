export type UserTypes = {
  id: number;
  name: string | null;
  email: string;
};

export type CustomButtonProps = {
  label: string;
  onClick: () => Promise<void> | void;
  variant?: VariantType;
  disabled?: boolean;
};

type VariantType = "create" | "edit" | "delete";
