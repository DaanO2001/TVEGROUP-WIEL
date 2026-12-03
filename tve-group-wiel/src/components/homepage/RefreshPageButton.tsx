'use client'

export function RefreshPageButton({ children }: { children: string }) {
  return (
    <button
      aria-label={`${children} – pagina vernieuwen`}
      className="presentation-subtitle"
      onClick={() => window.location.reload()}
      type="button"
    >
      {children}
    </button>
  )
}
