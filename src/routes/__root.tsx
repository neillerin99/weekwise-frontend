import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const Route = createRootRoute({
    component: () => (
        <>
            {/* <ThemeProvider> */}
            <div className="min-h-screen flex scroll-smooth">
                <div className="flex-1 flex flex-col">
                    <Outlet />
                </div>
                <TanStackRouterDevtools position="bottom-right" />
            </div>
            {/* </ThemeProvider> */}
        </>
    ),
})