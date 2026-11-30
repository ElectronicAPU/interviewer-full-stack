import { usePathname } from "next/navigation";
import React from "react";

export default function AuthForm() {
    const pathname = usePathname()
  return (
    <>
      <div>AuthForm</div>
    </>
  );
}
