import { siteConfig } from "@/config/site";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Logo({ onDark = false }: { onDark: boolean }) {
  return (
    <>
      <Image
        src="/images/logo-light.png"
        alt={siteConfig.company}
        width={344}
        height={65}
        priority
        className={cn("h-8 w-auto dark:hidden", onDark && "hidden")}
      />
      <Image
        src="/images/logo-dark.png"
        alt={siteConfig.company}
        width={344}
        height={65}
        priority
        className={cn("hidden h-8 w-auto dark:block", onDark && "block")}
      />
    </>
  );
}
