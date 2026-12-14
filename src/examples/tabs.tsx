"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="beat" className="w-full items-center gap-5">
      <TabsList aria-label="Rider">
        <TabsTrigger value="beat">Beat</TabsTrigger>
        <TabsTrigger value="gum">Gum</TabsTrigger>
        <TabsTrigger value="tab">Tab</TabsTrigger>
      </TabsList>
      <TabsContent value="beat">Beat lance la course.</TabsContent>
      <TabsContent value="gum">Gum enchaîne les figures.</TabsContent>
      <TabsContent value="tab">Tab termine le graffiti.</TabsContent>
    </Tabs>
  )
}
