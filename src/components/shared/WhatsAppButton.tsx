import { ArrowRight, MessageSquareText } from "lucide-react";
import type { Service } from "@/config/business";
import { createGeneralInquiry, createServiceInquiry, createWhatsAppLink } from "@/lib/whatsapp";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface Props {
  label: string;
  /** Pre-filled WhatsApp message. Ignored when `service` is given. */
  message?: string;
  /** Use the service's configured WhatsApp template. */
  service?: Pick<Service, "slug" | "whatsappMessage">;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Label used when WhatsApp isn't configured. Defaults to `label`. */
  fallbackLabel?: string;
  showIcon?: boolean;
}

/**
 * Opens WhatsApp with a prefilled, encoded message.
 * If no WhatsApp number is configured, it links to the contact form instead
 * (preselecting the service when known) — never to a broken wa.me URL.
 */
export function WhatsAppButton({
  label,
  message,
  service,
  variant = "whatsapp",
  size = "md",
  className,
  fallbackLabel,
  showIcon = true,
}: Props) {
  const href = service ? createServiceInquiry(service) : message ? createWhatsAppLink(message) : createGeneralInquiry();

  if (!href) {
    const fallbackHref = service ? `/contact?service=${service.slug}#inquiry` : "/contact#inquiry";
    return (
      <ButtonLink
        href={fallbackHref}
        variant={variant === "whatsapp" ? "primary" : variant}
        size={size}
        className={className}
        data-whatsapp="fallback"
        title="Send us your inquiry through the contact form"
      >
        {showIcon && <MessageSquareText className="h-4 w-4" aria-hidden />}
        {fallbackLabel ?? label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
      </ButtonLink>
    );
  }

  return (
    <ButtonLink
      href={href}
      external
      variant={variant}
      size={size}
      className={className}
      data-whatsapp="link"
      data-service={service?.slug ?? "general"}
      aria-label={`${label} (opens WhatsApp)`}
    >
      {showIcon && <WhatsAppIcon className="h-4 w-4" />}
      {label}
    </ButtonLink>
  );
}
