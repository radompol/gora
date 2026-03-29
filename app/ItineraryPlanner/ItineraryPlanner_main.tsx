import { LoopRoute } from "@/lib/types";
import { buildDateRange } from "@/lib/utils/dateRange";

export function ItineraryPlannerMain(props: { loop: LoopRoute }) {
  const sampleDates = buildDateRange("2026-04-01", props.loop.minDays);

  return (
    <div className="surface-card form-grid">
      <span className="eyebrow">Itinerary Planner</span>
      <div className="field">
        <label>Travel days</label>
        <input type="number" min={props.loop.minDays} max={props.loop.maxDays} defaultValue={props.loop.minDays} />
      </div>
      <div className="field">
        <label>Date from</label>
        <input type="date" defaultValue={sampleDates.dateFrom} />
      </div>
      <div className="field">
        <label>Date to</label>
        <input type="date" defaultValue={sampleDates.dateTo} readOnly />
      </div>
      <p className="muted" style={{ margin: 0 }}>If days exceed 1, the planner should load grouped accommodation suggestions for origin, midpoint, and end areas.</p>
    </div>
  );
}

export default ItineraryPlannerMain;
