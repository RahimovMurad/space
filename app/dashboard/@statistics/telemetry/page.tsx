import { Suspense } from "react";
import { TelemetrySkeleton } from "@/components/Skeletons";
import TelemetryPromiseReader from "@/components/TelemetryPromiseReader";
import { getLiveTelemetry } from "@/lib/space-service";

function LiveTelemetryStream() {
  const telemetryPromise = getLiveTelemetry(600);
  return <TelemetryPromiseReader telemetryPromise={telemetryPromise} compact />;
}

export default function StatisticsTelemetryPage() {
  return (
    <Suspense fallback={<TelemetrySkeleton />}>
      <LiveTelemetryStream />
    </Suspense>
  );
}
