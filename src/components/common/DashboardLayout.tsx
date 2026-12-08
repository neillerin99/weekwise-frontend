import { Link } from "@tanstack/react-router";
import { CalendarDays, CheckSquare, ChevronsUpDown, Columns3, LayoutDashboard, ListTodo, Menu, Plus, Settings } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/calendar", label: "Calendar", icon: CalendarDays },
    { to: "/tasks", label: "My Tasks", icon: ListTodo },
    { to: "/kanban", label: "Kanban Board", icon: Columns3 },
    { to: "/settings", label: "Settings", icon: Settings },
];

function Logo() {
    return (
        <div className="flex items-center gap-2.5 px-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <CheckSquare className="size-4" strokeWidth={2.25} />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-sidebar-foreground">Weekwise</span>
        </div>
    );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {

    return (
        <div className="flex h-full flex-col gap-4 p-3">
            <div className="flex h-8 items-center"><Logo /></div>
            <nav aria-label="Primary" className="flex flex-col gap-0.5">
                {NAV.map(({ to, label, icon: Icon, end }) => (
                    <div
                        onClick={onNavigate}
                        // className={({ isActive }) => cn(
                        //     "group flex h-9 items-center gap-2.5 rounded-md px-2 text-sm text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                        //     isActive && "bg-sidebar-primary font-medium text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
                        //     label === "Settings" && "mt-3",
                        // )}
                        className="group flex h-9 items-center gap-2.5 rounded-md px-2 text-sm text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                    >
                        <Icon className="size-4" />
                        <span className="flex-1">{label}</span>
                        {/* {label === "My Tasks" && attention > 0 && <span className="tabular text-xs opacity-75" title="Overdue or due today">{attention}</span>} */}
                    </div>
                ))}
            </nav>
            {/* <div className="mt-auto border-t border-sidebar-border pt-3">
                <NavLink to="/settings" onClick={onNavigate} className="flex items-center gap-2.5 rounded-md p-2 transition-colors hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring">
                    <Avatar className="size-7"><AvatarFallback className="bg-sidebar-accent text-[11px] font-medium text-sidebar-accent-foreground">{initials}</AvatarFallback></Avatar>
                    <div className="min-w-0 flex-1 leading-tight">
                        <p className="truncate text-sm font-medium text-sidebar-foreground">{profile.name}</p>
                        <p className="truncate text-xs text-sidebar-foreground/65">{profile.email}</p>
                    </div>
                    <ChevronsUpDown className="size-3.5 text-sidebar-foreground/65" />
                </NavLink>
            </div> */}
        </div>
    );
}


export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex h-dvh overflow-hidden bg-background">
            <aside className="hidden w-60 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:block"><SidebarContent /></aside>
            {children}
        </div>
    )
}