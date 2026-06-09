// src/components/ClientOnlyComponents.tsx
"use client";

import dynamic from "next/dynamic";

const CartDrawer = dynamic(
  () => import("@/components/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);

const MobileActionBar = dynamic(
  () => import("@/components/MobileActionBar").then((m) => m.MobileActionBar),
  { ssr: false }
);

export function ClientOnlyComponents() {
  return (
    <>
      <CartDrawer />
      <MobileActionBar />
    </>
  );
}