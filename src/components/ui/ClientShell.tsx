"use client";
import { media } from "@/lib/media";

import { useState, useEffect } from "react";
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
  const [cursor, setCursor] = useState(false);
  useEffect(() => {
    const mouse = matchMedia(media.mouse);
    const sync = () => setCursor(mouse.matches);
    sync();
    mouse.addEventListener("change", sync);
    return () => mouse.removeEventListener("change", sync);
  }, []);
  return (
    <>
      {cursor && <CustomCursor />}
      <NeuralBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        {children}
      </div>
    </>
  );
}

