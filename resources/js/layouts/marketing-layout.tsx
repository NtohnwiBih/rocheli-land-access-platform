import { Footer } from "@/layouts/site/site-footer";
import type { SiteLayoutProps } from "@/types";
import { usePage } from "@inertiajs/react";

export default function MarketingLayout({ children }: SiteLayoutProps) {
  const { footer } = usePage<{ footer?: Record<string, any> }>().props;
   
  return (
    <>
       <main className="overflow-x-hidden pt-20">{children}</main>
    </>
  );
}