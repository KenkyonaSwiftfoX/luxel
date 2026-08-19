import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="p-8">
      <h1>Bonjour de TanStack 👋</h1>
    </div>
  )
}
