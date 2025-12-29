import { cn } from "@/lib/utils";

export default function HighlightText({ children, className, ...props }) {
  return (
    <span 
      className={cn(
        "inline-block mx-2 bg-[#FFD700] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] px-3 py-0",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
