'use client'

import React,{ useState , useEffect , useMemo } from 'react'
import { TimeDurationType } from '@/types/time.type'
import Optioncard from './Optioncard';
import { LineChart, chartsTooltipClasses } from "@mui/x-charts";
import { ChartNoAxesCombined, Layers, CheckCircle2, Archive, Users, TrendingUp, TrendingUpIcon } from "lucide-react";
import { keyValuePair } from '@/types/keyvalue.type';

export function WorkspaceOverview () {
  const [Loading, setLoading] = useState<boolean>(false);
  const [ActiveDuration, setActiveDuration]  = useState<keyValuePair>({ label: 'Last 30 Days', value: 'LAST_30_DAYS' });

const TimeDuration: { label: string; value: TimeDurationType }[] = [
  { label: 'Last 24 Hours', value: 'LAST_24_HOURS' },
  { label: 'Last 7 Days', value: 'LAST_7_DAYS' },
  { label: 'Last 30 Days', value: 'LAST_30_DAYS' },
  { label: 'Last 90 Days', value: 'LAST_90_DAYS' },
  { label: 'Last 6 Months', value: 'LAST_6_MONTHS' },
  { label: 'Last 12 Months', value: 'LAST_12_MONTHS' },
  { label: 'All Time', value: 'ALL_TIME' },
];

const overviewStats = [
  {
    label: "Total Workspaces",
    value: "3",
    change: "+1",
    icon: Layers,
    type: "default",
  },
  {
    label: "Active Workspaces",
    value: "2",
    change: "+0",
    icon: CheckCircle2,
    type: "success",
  },
  {
    label: "Archived",
    value: "1",
    change: "+0",
    icon: Archive,
    type: "default",
  },
  {
    label: "Total Members",
    value: "8",
    change: "+2",
    icon: Users,
    type: "default",
  },
];

// getting the stats card data...
const getWorkspaceTrend = (duration:keyValuePair) => {
  const selected = String(duration ?? "").toLowerCase();

  if (selected.includes("7") || selected.includes("week")) {
    return {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [12, 18, 15, 24, 20, 29, 35],
    };
  }

  if (selected.includes("90") || selected.includes("quarter")) {
    return {
      labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10"],
      values: [12, 20, 17, 28, 24, 35, 29, 42, 37, 49],
    };
  }

  return {
    labels: ["01", "04", "07", "10", "13", "16", "19", "22", "25", "30"],
    values: [14, 22, 19, 31, 27, 25, 36, 43, 34, 48],
  };
};

const chartData = useMemo(() => getWorkspaceTrend(ActiveDuration),[ActiveDuration]);

useEffect(() => {


}, [ActiveDuration])



return (
  <div className="relative flex min-h-fit min-w-0 flex-2 flex-col gap-3 overflow-hidden rounded-xl border border-gray-200 p-3">
    {/* HEADER */}
    <header className="flex items-center justify-between gap-3 px-4.5">
      <div className="flex min-w-0 items-center gap-3">
        <ChartNoAxesCombined
          size={30}
          strokeWidth={2}
          className="shrink-0 text-black"
        />
        <h2 className="truncate text-base font-bold tracking-tight text-gray-800 md:text-xl">
          Workspace Overview
        </h2>
      </div>
      <div className="shrink-0">
        <Optioncard
          onChange={(td) => setActiveDuration(td)}
          options={TimeDuration}
          selectedValue={ActiveDuration}
          placeholder="Last 30 Days"
        />
      </div>
    </header>

    {/* CONTENT */}
    <main className="flex min-h-0 flex-1 flex-col gap-3">
      {/* STATISTICS */}
      <section className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {overviewStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article
              key={stat.label}
              className="group flex min-w-0 items-center gap-2.5 hover:ring-3 hover:ring-gray-500/10 border border-white hover:border-gray-500 rounded-xl bg-gray-50 px-2.5 py-3 transition-all duration-300 md:gap-3 md:px-3"
            >
              {/* ICON */}
              <div className={`
                flex size-9 shrink-0 items-center justify-center rounded-xl md:size-11
                ${
                  stat.type
                    ? "bg-[#f7fffb] text-[#078A45]"
                    : "bg-white text-[#17181B]"
                }
              `}>
                <Icon size={21} strokeWidth={2.1} />
              </div>

              {/* DETAILS */}
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-extrabold leading-none tracking-tight text-gray-800 md:text-xl
                ">
                  {stat.value}
                </h3>
                <p className="mt-1 truncate text-xs font-medium text-gray-400 group-hover:text-gray-500 transition-colors duration-200 md:text-xs
                ">
                  {stat.label}
                </p>
                <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-[#078A45]
                ">
                  <TrendingUp size={12} strokeWidth={2.5} />
                  <span>{stat.change}</span>
                </div>
              </div>
            </article>
          );
        })}
      </section>


      {/* ANALYTICS GRAPH */}
      <section className="relative h-full w-full flex-1 rounded-xl">
        {/* GROWTH BADGE */}
        <div className="absolute right-2 top-1 z-10 flex items-center justify-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-xs font-bold text-white shadow-lg">
          <span>+24%</span>
          <TrendingUpIcon size={14} strokeWidth={2.5} />
        </div>

        {/* CHART */}
        <LineChart
          height={180}
          width={900}
          xAxis={[{ data: chartData.labels, scaleType: "linear", disableLine: true, disableTicks: true }]}
          yAxis={[{min: 0, disableLine: true, disableTicks: true }]}

          series={[
            {
              id: "workspace-activity",
              label: "Workspace Activity",
              data: chartData.values,
              color: "#17181B",
              area: true,
              baseline: 'min',
              curve: "natural",

              showMark: ({ index }) => index % 2 === 0,

              valueFormatter: (value) => value == null ? "—" : `${value} activities`,
             },
          ]}

          grid={{ horizontal: false , vertical: false }}
          axisHighlight={{ x: "none", y: "none" }}

          slotProps={{ tooltip: { trigger: "axis" },
          }}

         sx={{
           // Floating tooltip panel
           [`& .${chartsTooltipClasses.root} .${chartsTooltipClasses.paper}`]: {
             background: "rgba(255, 255, 255, 0.97)",
             backdropFilter: "blur(14px)",
             borderRadius: "18px",
             padding: "15px 14px",
             boxShadow: `
               0px 8px 12px rgba(0,0,0,0.025),
               0px 20px 40px rgba(0,0,0,0.10)
             `,
           },

           // X-axis value
           [`& .${chartsTooltipClasses.axisValueCell}`]: {
             color: "#92949E",
             fontSize: "10px",
             fontWeight: 600,
             letterSpacing: "0.7px",
             textTransform: "uppercase",
             padding: "0 0 8px 0",
           },

           // Series name
           [`& .${chartsTooltipClasses.labelCell}`]: {
             color: "#626675",
             fontSize: "12px",
             fontWeight: 500,
             padding: "5px 16px 5px 0",
           },

           // Actual value
           [`& .${chartsTooltipClasses.valueCell}`]: {
             color: "#101114",
             fontSize: "15px",
             fontWeight: 550,
             padding: "5px 0",
             textAlign: "right",
             fontVariantNumeric: "tabular-nums",
           },

           // Series indicator
           [`& .${chartsTooltipClasses.mark}`]: {
             borderRadius: "50%",
           },
          }}
        >
        </LineChart>
      </section>
    </main>
  </div>
);
}

