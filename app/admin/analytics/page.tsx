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
        description="Manage GA4 websites and the tracker used by this portfolio."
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
          <CardTitle>Connected websites</CardTitle>
          <CardDescription>
            Only select the tag belonging to this portfolio as its tracker. Tags
            for other websites stay available for reports without being loaded
            here.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <AnalyticsTable websites={websites} />
        </CardContent>
      </Card>
    </div>
  )
}
