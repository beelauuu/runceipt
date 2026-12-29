export type SortOrder = "date" | "longest" | "fastest";
export type UnitSystem = "imperial" | "metric";
export type DateRange = "week" | "month" | "3months" | "year";

export interface ReceiptOptions {
  dateRange: DateRange;           // client-side date filter
  minDistanceMiles: number;       // 0 = no filter; set via preset buttons
  maxRuns: number | null;         // null = unlimited; set via preset buttons
  sortOrder: SortOrder;
  showPace: boolean;
  showHeartRate: boolean;
  truncateTitle: boolean;
  unitSystem: UnitSystem;
  enabledSportTypes: Set<string>; // populated after activities load
  athleteName: string | null;
  athleteId: number | null;
}

export const YEAR_DEFAULT_MAX_RUNS = 10;

/** The year range always caps its rows; "All" (null) falls back to the default cap */
export function effectiveMaxRuns({
  dateRange,
  maxRuns,
}: Pick<ReceiptOptions, "dateRange" | "maxRuns">): number | null {
  return dateRange === "year" ? maxRuns ?? YEAR_DEFAULT_MAX_RUNS : maxRuns;
}

export const DEFAULT_OPTIONS: ReceiptOptions = {
  dateRange: "month",
  minDistanceMiles: 0,
  maxRuns: null,
  sortOrder: "date",
  showPace: false,
  showHeartRate: false,
  truncateTitle: true,
  unitSystem: "imperial",
  enabledSportTypes: new Set(),
  athleteName: null,
  athleteId: null,
};
