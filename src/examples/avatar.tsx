"use client"

import { Avatar, AvatarFallback, AvatarImage, AvatarGroup } from "@/components/ui/avatar"

export default function AvatarDemo() {
  return (
    <AvatarGroup>
      <Avatar className="size-16">
        <AvatarImage alt="Beat" src="/beat.png" className="object-cover object-[70%_50%]"/>
        <AvatarFallback>BT</AvatarFallback>
      </Avatar>
      <Avatar className="size-16">
        <AvatarImage alt="Gum" src="/gum.png" className="object-cover object-[80%_50%]"/>
        <AvatarFallback>GM</AvatarFallback>
      </Avatar>
      <Avatar className="size-16"><AvatarFallback>GGs</AvatarFallback></Avatar>
    </AvatarGroup>
  )
}
