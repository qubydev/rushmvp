import { cn } from "@/lib/utils";

export default function Card({ children, className, ...props }) {
  return (
    <div 
      className={cn(
        "bg-white rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
