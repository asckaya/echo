import { RefreshCw } from 'lucide-react'

export function RouteError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : String(error)
  const stack = error instanceof Error ? error.stack : undefined

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl rounded-md border border-t-border bg-t-panel shadow-sm">
        <div className="flex items-center gap-2 border-b border-t-border bg-t-header px-3 py-1.5 text-xs text-t-muted">
          <span className="text-t-danger">[ FAIL ]</span>
          <span>route crashed</span>
        </div>
        <div className="space-y-3 px-4 py-5 text-sm">
          <p className="text-t-danger">{message}</p>
          <pre className="max-h-48 overflow-auto rounded-sm bg-t-code p-2 text-xs text-t-muted">
            {stack?.split('\n').slice(0, 6).join('\n')}
          </pre>
          <button
            className="inline-flex items-center gap-1.5 rounded-sm border border-t-border px-2 py-1 text-xs text-t-muted transition-colors hover:bg-t-hover hover:text-t-text"
            onClick={() => window.location.reload()}
            type="button"
          >
            <RefreshCw className="size-3" /> reload
          </button>
        </div>
      </div>
    </div>
  )
}
