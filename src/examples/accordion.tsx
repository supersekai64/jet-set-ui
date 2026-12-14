"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="radio">
        <AccordionTrigger>Qui anime la radio ?</AccordionTrigger>
        <AccordionContent>Professor K prend l’antenne à Tokyo-to.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="crew">
        <AccordionTrigger>Qui sont les GGs ?</AccordionTrigger>
        <AccordionContent>Le crew de Beat, Gum et Tab.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
