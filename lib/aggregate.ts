import { StravaActivity, getActivityCategory, ActivityCategory } from "./strava";
import { SortOrder } from "./receiptOptions";

export interface MonthSummary {
  key: string;                       // "YYYY-MM"
  label: string;                     // "Dec '26"
  count: number;
  distance: number;                  // meters
  averageSpeed: number;              // m/s, total distance / total moving time
  averageHeartrate: number | null;   // mean over activities that recorded HR
  category: ActivityCategory | null; // null when the month mixes categories
}

/** Roll activities up into one summary per calendar month (months without activities are omitted) */
export function summarizeByMonth(
  activities: StravaActivity[],
  sortOrder: SortOrder
): MonthSummary[] {
  const groups = new Map<string, StravaActivity[]>();
  for (const a of activities) {
    // start_date_local is already local time, so read the month from the string
    // rather than letting Date shift it into the browser's timezone
    const key = a.start_date_local.slice(0, 7);
    const group = groups.get(key);
    if (group) group.push(a);
    else groups.set(key, [a]);
  }

  const months = [...groups].map(([key, group]): MonthSummary => {
    const [year, month] = key.split("-").map(Number);
    const monthName = new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "short" });
    const distance = group.reduce((sum, a) => sum + a.distance, 0);
    const movingTime = group.reduce((sum, a) => sum + a.moving_time, 0);
    const heartrates = group.flatMap((a) => a.average_heartrate ?? []);
    const categories = new Set(group.map((a) => getActivityCategory(a.sport_type)));
    return {
      key,
      label: `${monthName} '${key.slice(2, 4)}`,
      count: group.length,
      distance,
      averageSpeed: movingTime > 0 ? distance / movingTime : 0,
      averageHeartrate:
        heartrates.length > 0
          ? heartrates.reduce((sum, hr) => sum + hr, 0) / heartrates.length
          : null,
      category: categories.size === 1 ? [...categories][0] : null,
    };
  });

  return months.sort((a, b) => {
    if (sortOrder === "longest") return b.distance - a.distance;
    if (sortOrder === "fastest") return b.averageSpeed - a.averageSpeed;
    return b.key.localeCompare(a.key);
  });
}
