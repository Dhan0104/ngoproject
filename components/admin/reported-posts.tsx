"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ReportedPosts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reported Posts</CardTitle>
        <p className="text-sm text-muted-foreground">Review and moderate reported content</p>
      </CardHeader>
      <CardContent>
        <p className="text-center py-12 text-muted-foreground">No reported posts at the moment</p>
      </CardContent>
    </Card>
  )
}
