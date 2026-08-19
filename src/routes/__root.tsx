import {
    HeadContent,
    Scripts,
    createRootRouteWithContext,
} from '@tanstack/react-router'
import {TanStackRouterDevtoolsPanel} from '@tanstack/react-router-devtools'
import {TanStackDevtools} from '@tanstack/react-devtools'

import { ClerkProvider, useUser } from '@clerk/tanstack-react-start'
import { PostHogProvider } from 'posthog-js/react'
import { useEffect, useRef } from 'react'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import { posthog } from '../integrations/posthog'

import appCss from '../styles.css?url'

import type {QueryClient} from '@tanstack/react-query'
import Navbar from "#/components/Navbar";
import Crosshair from "#/components/Crosshair";


interface MyRouterContext {
    queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
    head: () => ({
        meta: [
            {
                charSet: "utf-8",
            },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1",
            },
            {
                title: "Luxel - Le registre de l'intelligence connectée",
            },
            {
                name: "description",
                content:
                    "Découvrez, publiez et exploitez des capacités d'agents réutilisables à partir d'un espace de travail axé sur les parcours.",
            },
        ],
        links: [
            {
                rel: "stylesheet",
                href: appCss,
            },
        ],
    }),
    errorComponent: RootErrorComponent,
    shellComponent: RootDocument,
});

function RootErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
    useEffect(() => {
        if (typeof window !== 'undefined') {
            posthog.captureException(error)
        }
    }, [error])

    return (
        <main className="frame">
            <h1>Une erreur est survenue</h1>
            <p>Veuillez réessayer.</p>
            <button onClick={reset} type="button">
                Réessayer
            </button>
        </main>
    )
}

function PostHogIdentity() {
    const { isLoaded, user } = useUser()
    const identifiedUserId = useRef<string | null>(null)

    useEffect(() => {
        if (!isLoaded) return

        if (!user) {
            if (identifiedUserId.current) {
                posthog.reset()
                identifiedUserId.current = null
            }
            return
        }

        if (identifiedUserId.current === user.id) return

        if (identifiedUserId.current) {
            posthog.reset()
        }

        posthog.identify(user.id, {
            email: user.primaryEmailAddress?.emailAddress,
            first_name: user.firstName,
            last_name: user.lastName,
        })
        identifiedUserId.current = user.id
    }, [isLoaded, user])

    return null
}

function RootDocument({children}: { children: React.ReactNode }) {
    return (
        <html lang="fr">
        <head>
            <HeadContent/>
        </head>
        <body className="font-sans antialiased wrap-anywhere">
        <PostHogProvider client={posthog}>
            <ClerkProvider>
                <PostHogIdentity />
                <div id="root-layout">
                    <header>
                        <div className="frame">
                            <Navbar/>
                            <Crosshair />
                            <Crosshair />

                        </div>
                    </header>

                    <main>
                        <div className="frame">{children}</div>
                    </main>
                </div>
                <TanStackDevtools
                    config={{
                        position: 'bottom-right',
                    }}
                    plugins={[
                        {
                            name: 'Tanstack Router',
                            render: <TanStackRouterDevtoolsPanel/>,
                        },
                        TanStackQueryDevtools,
                    ]}
                />
            </ClerkProvider>
        </PostHogProvider>
        <Scripts/>
        </body>
        </html>
    )
}
