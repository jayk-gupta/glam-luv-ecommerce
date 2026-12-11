import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductColor {
  hex_value: string;
  colour_name: string;
}

interface ProductColorsProps {
  colors: ProductColor[];
}

const ProductColors: React.FC<ProductColorsProps> = ({ colors }) => {
  // Store the position, because some shades share a name or have none.
  const [selected, setSelected] = useState(0);

  if (colors.length === 0) return null;

  return (
    <div>
      <p className="mb-3 text-sm">
        <span className="font-semibold">Shade:</span>{" "}
        {colors[selected]?.colour_name || `Option ${selected + 1}`}
      </p>
      <div className="flex flex-wrap gap-2">
        {colors.map((color, index) => (
          <button
            key={index}
            type="button"
            title={color.colour_name}
            aria-label={color.colour_name || `Shade ${index + 1}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={cn(
              "cursor-pointer rounded-full border-2 p-0.5 transition duration-200 hover:scale-110",
              selected === index ? "border-primary" : "border-transparent"
            )}
          >
            <span
              className="block h-9 w-9 rounded-full border border-black/10"
              style={{ backgroundColor: color.hex_value }}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductColors;
