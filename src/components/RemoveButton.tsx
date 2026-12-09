import { CloseIcon } from "./Icons";

type RemoveButtonProps = {
    onClick: () => void;
    label: string;
    width?: number;
    marginTop?: number;
    color: string;
}

export default function RemoveButton({ onClick, label, width = 44, marginTop = 0, color }: RemoveButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      style={{
        flex: 'none',
        width,
        height: 44,
        marginTop,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        cursor: 'pointer',
        border: 'none'
      }}
    >
      <CloseIcon color={color} />
    </button>
  );
}