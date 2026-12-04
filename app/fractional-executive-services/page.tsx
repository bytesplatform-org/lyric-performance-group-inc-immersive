import type { Metadata } from "next";
import { FractionalPage } from "../_components/fractional-page";
import { InnerShell } from "../_components/inner/shell";

export const metadata: Metadata = {
  title: "Fractional Executive Services",
  description:
    "Strategic capacity without the full-time overhead: experienced operational leadership on a part-time basis, built on Navy NCO principles of discipline, accountability and execution.",
};

export default function Page() {
  return (
    <InnerShell>
      <FractionalPage />
    </InnerShell>
  );
}
