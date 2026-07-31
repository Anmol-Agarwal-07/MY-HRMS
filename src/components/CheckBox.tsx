import { COLORS } from "@/themes";

type CheckBoxSize = "sm" | "md" | "lg" | "xl";

const baseSizes = {
  xSm: 14,
  sm: 16,
  md: 20,
  lg: 24,
};

const sizeMap: Record<CheckBoxSize, number> = {
  sm: baseSizes.xSm,
  md: baseSizes.sm,
  lg: baseSizes.md,
  xl: baseSizes.lg,
};

interface CheckBoxProps {
  name: string;
  label?: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: "checkbox" | "toggle";
  size?: CheckBoxSize;
}

const CheckBox = ({
  name,
  label,
  checked,
  onChange,
  type = "checkbox",
  size = "md",
}: CheckBoxProps) => {
  const actualSize = sizeMap[size];

  if (type === "toggle") {
    const toggleWidth = actualSize * 2;
    const knobSize = actualSize - 4;

    return (
      <label
        className="flex items-center gap-3 cursor-pointer select-none"
        style={{ color: COLORS.TEXT.PRIMARY }}
      >
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="hidden"
        />

        <span
          className="flex items-center rounded-full transition-all"
          style={{
            width: toggleWidth,
            height: actualSize,
            backgroundColor: checked
              ? COLORS.BRAND.PRIMARY
              : COLORS.BORDER.DEFAULT,
          }}
        >
          <span
            className="rounded-full shadow-md transition-transform"
            style={{
              width: knobSize,
              height: knobSize,
              backgroundColor: COLORS.COMMON.WHITE,
              transform: checked
                ? `translateX(${toggleWidth - knobSize - 4}px)`
                : "translateX(4px)",
            }}
          />
        </span>

        {label && (
          <span
            style={{
              color: COLORS.TEXT.PRIMARY,
              fontSize: 14,
            }}
          >
            {label}
          </span>
        )}
      </label>
    );
  }

  return (
    <label
      className="flex items-center gap-2 cursor-pointer select-none"
      style={{ color: COLORS.TEXT.PRIMARY }}
    >
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="cursor-pointer"
        style={{
          width: actualSize,
          height: actualSize,
          accentColor: COLORS.BRAND.PRIMARY,
        }}
      />

      {label && (
        <span
          style={{
            color: COLORS.TEXT.PRIMARY,
            fontSize: 14,
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
};

export default CheckBox;
