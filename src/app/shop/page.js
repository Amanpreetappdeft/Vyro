import { Suspense } from "react";
import ShopClient from "./ShopClient";

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ padding: "80px 24px", textAlign: "center" }}>Loading collection...</div>}>
      <ShopClient />
    </Suspense>
  );
}
