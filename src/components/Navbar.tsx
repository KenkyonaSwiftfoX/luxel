import { Show, UserButton } from "@clerk/tanstack-react-start";
import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";
import { usePostHog } from "posthog-js/react";

const Navbar = () => {
    const posthog = usePostHog();

    return (
        <nav className="navbar">
            <div className="brand">
                <div className="mark">
                    <div className="glyph" />
                </div>
                <Link to="/">
                    <span>Luxel</span>
                </Link>
            </div>

            <div className="actions">
                <Show when="signed-in">
                    <span className="text-sm text-white">
                        Connecté
                    </span>
                    <UserButton />
                </Show>

                <Show when="signed-out">
                    <Link
                        to="/sign-in/$"
                        className="btn-primary"
                        onClick={() => posthog.capture("sign_in_clicked")}
                    >
                        <LogIn size={16} />
                        Se connecter
                    </Link>
                </Show>
            </div>
        </nav>
    );
};

export default Navbar;