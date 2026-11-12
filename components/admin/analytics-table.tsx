"use client"

import { useTransition } from "react"
import { IconCheck, IconTrash } from "@tabler/icons-react"

import {
  deleteAnalyticsWebsite,
  trackAnalyticsWebsite,
} from "@/app/admin/actions"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type Website = {
  id: string
  name: string
  measurementId: string
  propertyId: string | null
  tracked: boolean
}

export function AnalyticsTable({ websites }: { websites: Website[] }) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-170 text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Website
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              GA4 connection
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Usage
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {websites.map((website) => (
            <tr
              key={website.id}
              className="transition-colors hover:bg-muted/30"
            >
              <td className="px-4 py-3">
                <p className="font-medium">{website.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {website.measurementId}
                </p>
              </td>
              <td className="px-4 py-3">
                <Badge variant={website.propertyId ? "default" : "secondary"}>
                  {website.propertyId
                    ? `Property ${website.propertyId}`
                    : "Not connected"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <Badge variant={website.tracked ? "default" : "outline"}>
                  {website.tracked ? "Tracking this portfolio" : "Reports only"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  {!website.tracked && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={pending}
                      onClick={() =>
                        startTransition(() => trackAnalyticsWebsite(website.id))
                      }
                    >
                      <IconCheck />
                      Use for portfolio tracking
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon-sm"
                    disabled={pending}
                    aria-label={`Delete ${website.name}`}
                    onClick={() => {
                      if (window.confirm(`Delete “${website.name}”?`)) {
                        startTransition(() =>
                          deleteAnalyticsWebsite(website.id)
                        )
                      }
                    }}
                  >
                    <IconTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {!websites.length && (
            <tr>
              <td
                colSpan={4}
                className="px-4 py-10 text-center text-muted-foreground"
              >
                No Google Analytics websites yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
