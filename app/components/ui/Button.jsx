import { cn } from "@/lib/utils";

export default function Button({ children, className, ...props }) {
  return (
    <button 
      className={cn(
        "bg-[#FFD700] hover:bg-[#FFC700] text-black font-bold py-2 px-6 rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
