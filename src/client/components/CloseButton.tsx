import { X } from "lucide-react";
import SmallIconButton from "./SmallIconButton";

export default function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <SmallIconButton
      label="Close"
      size={32}
      onClick={onClose}
      sx={{ borderRadius: "var(--radius-md)" }}
    >
      <X size={16} />
    </SmallIconButton>
  );
}
