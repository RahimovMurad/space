"use client";

import { use } from "react";
import { Activity, Battery, Gauge, Radio, Thermometer } from "lucide-react";
import type { TelemetryData } from "@/types/space";
import { Sparkline } from "./SpaceVisuals";

export default function TelemetryPromiseReader({
  telemetryPromise,
  compact = false,
}: {
  telemetryPromise: Promise<TelemetryData>;
  compact?: boolean;
}) {
  const data = use(telemetryPromise);

  const metrics = [
    {
      label: "Temperature",
      value: `${data.temperatureC} °C`,
      icon: Thermometer,
      series: data.tempSeries,
    },
    {
      label: "Velocity",
      value: `${data.velocityKms} km/s`,
      icon: Gauge,
      series: data.velocitySeries,
    },
    {
      label: "Signal Strength",
      value: `${data.signalStrengthPct} %`,
      icon: Radio,
      series: data.signalSeries,
    },
    {
      label: "Battery",
      value: `${data.batteryPct} %`,
      icon: Battery,
      series: data.batterySeries,
    },
  ];

  return (
    <div className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" />
          <h3 className="text-base font-semibold text-white">Live Telemetry</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded border border-cyan-400/40 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
            Simulated · React use()
          </span>
          <span className="font-mono text-xs text-slate-400">
            {new Date(data.timestamp).toLocaleTimeString("en-GB", {
              hour12: false,
            })}
          </span>
        </div>
      </div>

      <div className={compact ? "space-y-2.5" : "grid gap-3 sm:grid-cols-2"}>
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#081224] px-3.5 py-3"
            >
              <div>
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Icon className="h-3.5 w-3.5 text-cyan-400" />
                  {metric.label}
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  {metric.value}
                </p>
              </div>
              <Sparkline values={metric.series} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
