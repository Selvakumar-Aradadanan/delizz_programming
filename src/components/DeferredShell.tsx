"use client";

import dynamic from "next/dynamic";

// These are client-only components that are not needed on initial paint.
// Dynamically importing them here (inside a Client Component) lets Next.js
// code-split them out of the critical bundle and load them after hydration.
const CartDrawer = dynamic(
  () => import("@/components/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);
const MobileActionBar = dynamic(
  () => import("@/components/MobileActionBar").then((m) => m.MobileActionBar),
  { ssr: false }
);

export function DeferredShell() {
  return (
    <>
      <CartDrawer />
      <MobileActionBar />
    </>
  );
}
