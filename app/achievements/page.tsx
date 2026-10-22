import PageSpotlight from "@/components/page-spotlight"

export default function AchievementsPage() {
  return (
    <div className="mx-auto relative flex w-full flex-col p-4 pt-0 -mt-12 gap-4">
      <PageSpotlight
        title="Achievements"
        description="Milestones, awards, and accomplishments collected along the way."
      />
      <div className="min-h-48 rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
        Dummy content for Achievements page.
      </div>
    </div>
  )
}
