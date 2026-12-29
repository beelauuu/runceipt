import { MonthSummary } from "@/lib/aggregate";
import {
  mpsToMinPerUnit,
  mpsToSpeedPerUnit,
  metersToDistance,
  distanceLabel,
  paceLabel,
  speedLabel,
} from "@/lib/format";
import { ReceiptOptions } from "@/lib/receiptOptions";

interface Props {
  month: MonthSummary;
  options: Pick<ReceiptOptions, "showPace" | "showHeartRate" | "unitSystem">;
}

export default function MonthRow({ month, options }: Props) {
  const { showPace, showHeartRate, unitSystem } = options;
  // One decimal keeps three- and four-digit monthly totals inside the column
  const distance = Number(metersToDistance(month.distance, unitSystem)).toFixed(1);

  function renderPace() {
    if (month.category === "ride") {
      return `${mpsToSpeedPerUnit(month.averageSpeed, unitSystem)} ${speedLabel(unitSystem)}`;
    }
    if (month.category === "run") {
      return `${mpsToMinPerUnit(month.averageSpeed, unitSystem)}${paceLabel(unitSystem)}`;
    }
    return "--";
  }

  return (
    <div className="flex text-xs font-mono py-0.5">
      <span className="flex-1 mx-1.5 whitespace-nowrap">
        {month.label} x{month.count}
      </span>
      <span className="shrink-0 w-16 text-right">
        {distance}&nbsp;{distanceLabel(unitSystem)}
      </span>
      {showPace && <span className="shrink-0 w-16 text-right">{renderPace()}</span>}
      {showHeartRate && (
        <span className="shrink-0 w-12 text-right">
          {month.averageHeartrate !== null ? Math.round(month.averageHeartrate) : "—"}
        </span>
      )}
    </div>
  );
}
