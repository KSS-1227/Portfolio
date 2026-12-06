"use client";

import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), {
  ssr: false,
});
const NeuralBackground = dynamic(
  () => import("@/components/canvas/NeuralBackground"),
  { ssr: false }
);

export default function ClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CustomCursor />
      <NeuralBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        {children}
      </div>
    </>
  );
}

