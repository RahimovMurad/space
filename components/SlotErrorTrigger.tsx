"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";

export default function SlotErrorTrigger({ slotName }: { slotName: string }) {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error(`Simulated failure inside @${slotName} parallel slot.`);
  }

  return (
    <button
      type="button"
      onClick={() => setShouldThrow(true)}
      className="inline-flex items-center gap-1 rounded-md border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[11px] font-medium text-rose-300 hover:bg-rose-500/20"
    >
      <AlertTriangle className="h-3 w-3" />
      Test Slot Error
    </button>
  );
}
