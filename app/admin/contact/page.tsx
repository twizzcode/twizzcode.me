import { ContactForm } from "@/components/admin/contact-form"
import PageSpotlight from "@/components/page-spotlight"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getSiteSettings } from "@/lib/site-settings"

export default async function ContactAdminPage() {
  const settings = await getSiteSettings()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Contact"
        description="Manage contact links shown on your portfolio."
        showSpotlight={false}
      />

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Contact information</CardTitle>
            <CardDescription>
              Update social links and email shown on contact page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm contacts={settings} />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
