import { SkillsForm } from "@/components/admin/skills-form"
import PageSpotlight from "@/components/page-spotlight"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getSiteSettings } from "@/lib/site-settings"

export default async function AdminPage() {
  const settings = await getSiteSettings()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Admin Home"
        description="Manage content shown on your portfolio home page."
        showSpotlight={false}
      />

      <section>
        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle>Skills</CardTitle>
            <CardDescription>
              Choose skills shown on home page. Changes save automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SkillsForm selected={settings.skills} />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
