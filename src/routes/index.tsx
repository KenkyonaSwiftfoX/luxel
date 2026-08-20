import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Terminal } from "lucide-react";
import { usePostHog } from "posthog-js/react";
import SkillCard from "#/components/SkillCard";
import { getSkills } from "#/dataconnect-generated";
import { dataConnect } from "#/lib/firebase";

const getSkillsFn = createServerFn({ method: "GET" }).handler(async () => {
    try {
        const { data } = await getSkills(dataConnect, {
            searchTerm: "",
            limit: 10,
        });

        return data.skills;
    } catch (error) {
        console.error(error);
        return [];
    }
});

export const Route = createFileRoute("/")({
    component: App,
    loader: () => getSkillsFn(),
});

function App() {
    const posthog = usePostHog();

    const skills = Route.useLoaderData();

    return (
        <div id="home">
            <section className="hero">
                <div className="copy">
                    <h1>
                        Le registre de <br/>
                        <span className="text-gradient">capacités agentielles</span>
                    </h1>
                    <p>
                        Le hub haute performance dédié aux compétences procédurales des agents. Découvrez, publiez et
                        exploitez des capacités d'agents réutilisables depuis un espace de travail centré sur les
                        parcours.
                    </p>
                </div>

                <div className="actions">
                    <Link
                        to="/skills"
                        className="btn-primary"
                        onClick={() => posthog?.capture("browse_registry_clicked")}
                    >
                        <Terminal size={18}/>
                        <span>Parcourir le registre</span>
                    </Link>
                    <Link
                        to="/skills/new"
                        className="btn-secondary"
                        onClick={() => posthog?.capture("publish_skill_clicked")}
                    >
                        Publier une compétence
                    </Link>
                </div>
            </section>

            <section className="latest">
                <div className="space-y-2">
                    <h2>
                        Compétences récemment <span className="text-gradient">Skills</span>
                    </h2>
                    <p>Dernières compétences chargées depuis la base de données, classées par ordre décroissant de date
                        de création.</p>
                </div>

                <div>
                    {skills.length > 0 ? (
                        <div className="skills-grid">
                            {skills.map((skill) => (
                                <SkillCard key={skill.id} {...skill} />
                            ))}
                        </div>
                    ) : (
                        <p>Aucune compétence n'a encore été créée.</p>
                    )}
                </div>
            </section>
        </div>
    );
}