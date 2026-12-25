import { benchmarkSource } from './projectPages';

// Snapshots of the cited reports, independent of live GitHub availability.
const transit = 'https://github.com/loxleyftsck/transit-demand-forecasting/blob/f4b817a09e020d596f500c46a912a878966dbfd2/';
const routing = 'https://github.com/loxleyftsck/Routing-Berbasis-Sadar-Konteks/blob/59bb8ba5611381c1e67b8b4cb5ce5b7297282f38/';

// models/chronos_patchtst_benchmark_metrics.csv, all 677,952 paired station-hours.
// The chart uses per-horizon MAE rounded to two decimals, not the separate one-step study.
const baseline = 42.394412994384766;
const chronos = 32.782955169677734;
export const forecast = {
  model: [12.82, 12.81, 10.05, 8.87, 7.76, 12.82, 22.80, 43.01, 51.06, 38.45, 32.21, 34.16,
    37.67, 39.74, 45.40, 53.63, 55.83, 57.66, 51.19, 41.05, 35.95, 31.65, 30.13, 20.06],
  weekly: [14.77, 8.07, 5.65, 4.84, 6.91, 13.42, 29.99, 63.47, 64.06, 46.88, 42.83, 46.50,
    51.53, 54.75, 65.20, 76.86, 75.24, 71.38, 65.66, 53.05, 47.14, 41.94, 40.04, 27.27],
};

// End-to-end milliseconds. The report marks the final three requests as approximate.
export const timings = [3320, 80, 80, 80, 80];

// Count both participants in every non-self CONN up in Haggle3-Infocom5.csv, by node ID.
export const encounters = [
  1373, 675, 1052, 1402, 1101, 999, 1056, 1339, 1118, 1338, 901, 236, 998, 944, 1157,
  1244, 1209, 827, 1498, 848, 887, 1601, 904, 1264, 1052, 1143, 1455, 693, 1231, 1142,
  81, 1368, 1062, 1226, 1334, 1032, 1336, 872, 1392, 1868, 660,
];
export const tests = { client: 127, server: 22 };

export const results = [
  {
    id: 'transit-demand', name: 'Transit Demand', metric: 'Lower 24h forecast error',
    value: (1 - chronos / baseline) * 100, unit: '%', precision: 1,
    title: 'Forecasting subway demand',
    summary: `I compared Chronos-2 with counts from the same hour last week. Across 428 stations, mean absolute error fell from ${baseline.toFixed(2)} to ${chronos.toFixed(2)} entries per station-hour.`,
    note: 'This exploratory test reused a 66-day window.',
    source: transit + 'README.md#L95-L111',
    data: transit + 'models/chronos_patchtst_horizon_metrics.csv',
  },
  {
    id: 'microllm', name: 'MicroLLM', metric: 'Second request latency',
    value: timings[1], unit: 'ms', precision: 0,
    title: 'Repeating a local prompt',
    summary: 'I sent the same prompt to DeepSeek-R1-1.5B five times. The first response took 3.32 seconds, including model loading. The second took 80 ms.',
    note: 'This test combined model warm-up and caching, so the cache’s contribution is unknown.',
    source: benchmarkSource + 'docs/STRESS_TEST_RESULTS_2026-02-05.md#L35-L47',
  },
  {
    id: 'carl-dtn', name: 'CARL-DTN', metric: 'Recorded encounters',
    value: encounters.reduce((sum, n) => sum + n, 0) / 2, unit: '', precision: 0,
    title: 'Mapping device encounters',
    summary: 'I found 793 distinct pairs among 41 devices in the Haggle contact trace. More than 96% of encounters linked devices that had met before.',
    note: 'Each encounter counts once in the total and once for each participant in the chart.',
    source: routing + 'Haggle3-Infocom5.csv',
  },
  {
    id: 'balicall', name: 'BaliCall', metric: 'Tests passed',
    value: tests.client + tests.server, unit: '', precision: 0,
    title: 'Testing live meetings',
    summary: 'Our automated tests cover camera controls and screen sharing in the browser, plus transcript deduplication and model timeouts on the server.',
    note: 'These counts come from the team’s published test report.',
    source: 'https://github.com/raflishaista/balicall/blob/69a3d21eb5d9bc160612f2e7edf4aeb8be313e03/README.md#L235-L249',
  },
] as const;
