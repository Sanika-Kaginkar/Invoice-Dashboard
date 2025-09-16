// Container.tsx
import type { ContainerProps } from "./Container.types";

const Container = ({ children, size = "p-4", className = "" }: ContainerProps) => {   
  return (
    <div className={`border-2 border-[#F2F2F2] rounded-md ${size} ${className}`}> 
      {children}
    </div>
  );
};

export default Container;
