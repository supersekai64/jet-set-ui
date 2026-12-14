import { useState, type ComponentProps } from "react"
import { Zap } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type ButtonVariant = NonNullable<ComponentProps<typeof Button>["variant"]>
type BadgeVariant = NonNullable<ComponentProps<typeof Badge>["variant"]>
type Size = NonNullable<ComponentProps<typeof Button>["size"]>

const looks = ["default", "secondary", "outline", "accent", "destructive", "ghost", "link"] as const
const sizes = ["xs", "sm", "default", "lg", "icon-xs", "icon-sm", "icon", "icon-lg"] as const

function Choice<T extends string>({ value, options, onChange, label }: {
  value: T; options: readonly T[]; label: string; onChange: (value: T) => void
}) {
  return (
    <Label className="grid gap-2">
      {label}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label} className="w-full"><SelectValue/></SelectTrigger>
        <SelectContent>
          {options.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
    </Label>
  )
}

export default function Variants({ badge, renderCode }: {
  badge: boolean
  renderCode: (code: string) => React.ReactNode
}) {
  const [look, setLook] = useState<BadgeVariant>("default")
  const [size, setSize] = useState<Size>("default")
  const [disabled, setDisabled] = useState(false)
  const [icon, setIcon] = useState(true)
  const [label, setLabel] = useState("Boost")
  const iconOnly = size.startsWith("icon")
  const name = badge ? "Badge" : "Button"
  const title = label.trim() || "Boost"
  const content = <>{(iconOnly || icon) && <Zap fill="currentColor"/>}{!iconOnly && title}</>
  const props = ['variant="' + look + '"']
  if (!badge) {
    props.push('size="' + size + '"')
    if (disabled) props.push("disabled")
    if (iconOnly) props.push("aria-label={" + JSON.stringify(title) + "}")
  }
  const lines = [
    'import { ' + name + ' } from "@/components/ui/' + name.toLowerCase() + '"',
    ...(iconOnly || icon ? ['import { Zap } from "lucide-react"'] : []),
    '',
    'export default function Demo() {',
    '  return (',
    '    <' + name + ' ' + props.join(" ") + '>',
    ...(iconOnly || icon ? ['      <Zap fill="currentColor" />'] : []),
    ...(!iconOnly ? ['      {' + JSON.stringify(title) + '}'] : []),
    '    </' + name + '>',
    '  )',
    '}',
  ]

  return (
    <>
      <div className="flex min-h-20 items-center justify-center bg-muted px-3 py-5">
        {badge ? <Badge variant={look}>{content}</Badge> :
          <Button variant={look as ButtonVariant} size={size} disabled={disabled}
            aria-label={iconOnly ? title : undefined} onClick={() => toast("Action · " + title)}>
            {content}
          </Button>}
      </div>
      <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-3">
        <Choice label="Variante" options={badge ? [...looks, "boost"] : looks} value={look} onChange={setLook}/>
        {!badge && <Choice label="Taille" options={sizes} value={size} onChange={setSize}/>}
        <Label className="grid gap-2">{iconOnly ? "Nom accessible" : "Texte"}
          <Input maxLength={14} value={label} onChange={e => setLabel(e.target.value)}/>
        </Label>
        <Label><Switch disabled={iconOnly} checked={iconOnly || icon} onCheckedChange={setIcon}/> Icône</Label>
        {!badge && <Label><Switch checked={disabled} onCheckedChange={setDisabled}/> Désactivé</Label>}
      </div>
      {renderCode(lines.join("\n"))}
    </>
  )
}
