import type { ReactNode } from "react"

type BlogCalloutVariant = "callout" | "tip" | "warning"

const variantStyles: Record<BlogCalloutVariant, string> = {
  callout: "border-[#bdd6c7] bg-[#eff5ef] text-[#172f2a]",
  tip: "border-[#b5d6c5] bg-[#e7f3ec] text-[#172f2a]",
  warning: "border-[#e4c98e] bg-[#fbf4e3] text-[#4c3711]",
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
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/80">{variantLabel[variant]}</p>
      <div className="text-sm leading-7">{children}</div>
    </aside>
  )
}
