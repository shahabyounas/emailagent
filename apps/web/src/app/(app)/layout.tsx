import { Sidebar } from "@/components/app/sidebar"
import { TopBar } from "@/components/app/top-bar"
import { getCurrentUser } from "@/lib/session"

export default function AppLayout({ children }: LayoutProps<"/">) {
  const user = getCurrentUser()
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div className="desktop-navigation"><Sidebar user={user} /></div>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar user={user} />
        {children}
      </div>
    </div>
  )
}
