import type { ReactNode } from "react"

type BlogCalloutVariant = "callout" | "tip" | "warning"

const variantStyles: Record<BlogCalloutVariant, string> = {
  callout: "border-emerald-600/45 bg-emerald-600/10 text-[#324f43]",
  tip: "border-emerald-300/45 bg-emerald-300/10 text-[#324f43]",
  warning: "border-amber-300/55 bg-amber-300/10 text-[#324f43]",
}

const variantLabel: Record<BlogCalloutVariant, string> = {
  callout: "Callout",
  tip: "Tip",
  warning: "Warning",
}

export function BlogCallout({
  variant,
  children,
}: {
  variant: BlogCalloutVariant
  children: ReactNode
}) {
  return (
    <aside className={`my-6 rounded-xl border px-4 py-3 ${variantStyles[variant]}`}>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-studio-link">{variantLabel[variant]}</p>
      <div className="text-sm leading-7">{children}</div>
    </aside>
  )
}
