import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/cn";

type CTAButtonProps = {
  href: string;
  label: string;
  isDarkHeader?: boolean;
};

export default function CTAButton({
  href,
  label,
  isDarkHeader = false,
}: CTAButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
        isDarkHeader
          ? "bg-[#ADFF2F] text-black hover:bg-[#9ae622]"
          : "bg-neutral-950 text-white hover:bg-neutral-800"
      )}
    >
      <span>{label}</span>

      <ArrowUpRight
        size={15}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
