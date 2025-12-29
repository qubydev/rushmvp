import { cn } from "@/lib/utils";

export default function Badge({ children, className, ...props }) {
  return (
    <span 
      className={cn(
        "px-4 py-1 border-2 border-dashed border-black rounded-lg font-medium bg-white shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
