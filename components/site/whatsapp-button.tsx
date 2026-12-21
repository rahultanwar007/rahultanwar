import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { getWhatsAppUrl, isExternalWhatsAppUrl } from "@/lib/whatsapp";

export interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  showIcon?: boolean;
  className?: string;
  trackingContext?: string;
  onClick?: () => void;
}

export function WhatsAppButton({
  message = "Hi, I'd like to discuss a website for my business.",
  label = "Chat on WhatsApp",
  variant = "default",
  size = "default",
  showIcon = true,
  className,
  trackingContext = "button",
  onClick,
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message);
  const external = isExternalWhatsAppUrl(href);
  const classes = cn(
    buttonVariants({ variant, size }),
    "text-sm font-semibold gap-2 active:scale-[0.98] transition-transform",
    className
  );

  const content = (
    <>
      {showIcon && <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-context={trackingContext}
        onClick={onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      data-wa-context={trackingContext}
      onClick={onClick}
      className={classes}
    >
      {content}
    </Link>
  );
}
