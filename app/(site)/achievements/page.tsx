import PageSpotlight from "@/components/page-spotlight"

export default function AchievementsPage() {
  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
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
