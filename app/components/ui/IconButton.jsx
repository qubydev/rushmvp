import { cn } from "@/lib/utils";

export default function IconButton({ children, className, onClick, ...props }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-12 h-12 bg-white border-2 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
