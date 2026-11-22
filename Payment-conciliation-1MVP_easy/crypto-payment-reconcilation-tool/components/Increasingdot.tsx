
import React from "react";

export const Increasingdot = ({ Number , Color }: { Number: number ; Color: string }) => {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: Number }, (_, index) => {
        const size = index + 1;
        return (
          <span
            key={index}
            style={{
              height: `${size * 4}px`,
              width: `${size * 4}px`,
              backgroundColor: Color,
            }}
            className="border-none rounded-full shrink-0"
          />
        );
      })}
    </div>
  );
};
