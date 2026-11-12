import PageSpotlight from "@/components/page-spotlight"
import { AnalyticsForm } from "@/components/admin/analytics-form"
import { AnalyticsTable } from "@/components/admin/analytics-table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getAnalyticsWebsites } from "@/lib/google-analytics"

export default async function AnalyticsAdminPage() {
  const websites = await getAnalyticsWebsites()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Analytics"
        description="Manage GA4 properties for portfolio tracking and reports."
        showSpotlight={false}
      />
      <Card>
        <CardHeader>
          <CardTitle>Add Google Analytics website</CardTitle>
          <CardDescription>
            Paste a Measurement ID or complete Google tag snippet.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnalyticsForm />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Google Analytics properties</CardTitle>
          <CardDescription>
            One property tracks visits to this portfolio. Other properties
            remain available for viewing reports only.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <AnalyticsTable websites={websites} />
        </CardContent>
      </Card>
    </div>
  )
}
