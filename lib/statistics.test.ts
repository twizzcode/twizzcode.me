import assert from "node:assert/strict"

import {
  extractMeasurementId,
  mergeGoogleAnalyticsReports,
} from "./google-analytics"

assert.equal(extractMeasurementId("G-LNDBPYJ3T8"), "G-LNDBPYJ3T8")
assert.equal(
  extractMeasurementId(
    '<script src="https://googletagmanager.com?id=G-abc123"></script>'
  ),
  "G-ABC123"
)

const analytics = mergeGoogleAnalyticsReports(2026, [
  {
    monthly: {
      rows: [
        {
          dimensionValues: [{ value: "202601" }],
          metricValues: [
            { value: "5" },
            { value: "3" },
            { value: "4" },
            { value: "9" },
          ],
        },
      ],
      totals: [
        {
          metricValues: [
            { value: "5" },
            { value: "3" },
            { value: "4" },
            { value: "9" },
          ],
        },
      ],
    },
    countries: {
      rows: [{ dimensionValues: [{ value: "Indonesia" }] }],
    },
  },
])

assert.equal(analytics.chart.length, 12)
assert.deepEqual(analytics.chart[0], {
  month: "Jan",
  pageViews: 5,
  sessions: 4,
})
assert.deepEqual(
  analytics.metrics.map((metric) => metric.value),
  [5, 3, 4, 1, 9]
)
