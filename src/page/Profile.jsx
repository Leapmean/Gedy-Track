
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { UserRound, ArrowUpRight, Compass } from "lucide-react";
import TopBar from "../component/layout/TopBar";
import BottomBar from "../component/layout/BottomBar";

export default function Profile() {
    const [username, setUsername] = useState("Guest");
    const [myActivities, setMyActivities] = useState([]);

    // Load user information and saved activities
    useEffect(() => {
        const savedUsername = localStorage.getItem("gedyUsername");
        const savedActivities = JSON.parse(
            localStorage.getItem("myJourney") || "[]"
        );

        setUsername(savedUsername || "Guest");
        setMyActivities(savedActivities);
    }, []);

    return (
        <section className="min-h-screen bg-cream flex flex-col">
            <TopBar />

            <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 pt-45 md:pt-25">

                {/* Profile Section */}
                <div className="bg-white border border-sage rounded-2xl p-8 mb-10">
                    <div className="flex items-center gap-5">
                        <div className="w-20 h-20 rounded-full bg-sage/40 flex items-center justify-center text-plum">
                            <UserRound size={38} />
                        </div>

                        <div>
                            <p className="text-sm text-plum/60">
                                Welcome to your profile
                            </p>

                            <h1 className="font-display text-3xl font-bold text-plum">
                                {username}
                            </h1>

                            <p className="text-sm text-plum/60 mt-1">
                                Every journey begins with a little curiosity.
                            </p>
                        </div>
                    </div>
                </div>

                {/* My Journey Section */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-display text-3xl font-bold text-plum">
                                My Journey
                            </h2>

                            <p className="text-sm text-plum/65 mt-1">
                                Activities you've discovered and saved.
                            </p>
                        </div>

                        <span className="bg-sage/40 text-plum px-4 py-2 rounded-full text-sm font-semibold">
                            {myActivities.length} Activities
                        </span>
                    </div>

                    {myActivities.length === 0 ? (
                        <div className="bg-white border border-sage rounded-2xl text-center py-12 px-5">
                            <Compass size={38} className="mx-auto text-sage" />

                            <h3 className="font-display text-xl font-bold text-plum mt-4">
                                Your journey starts here!
                            </h3>

                            <p className="text-sm text-plum/60 mt-2">
                                Discover activities and start creating your journey.
                            </p>

                            <Link
                                to="/discover"
                                className="inline-flex items-center gap-2 mt-5 bg-plum text-white px-5 py-3 rounded-xl font-semibold hover:bg-plum/80 transition"
                            >
                                Explore Activities
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>
                    ) : (
                        <div className="bg-white border border-sage rounded-2xl p-5">
                            <div className="space-y-3">
                                {myActivities.map((activity) => (
                                    <div key={activity.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-sage/50 last:border-0 pb-3 last:pb-0">
                                        <h3 className="font-semibold text-plum">{activity.title}</h3>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold bg-plum text-butter px-3 py-2 rounded-full">{activity.category}</span>
                                                <span className={`text-xs font-bold px-3 py-2 rounded-full ${ activity.completed ? "bg-orange text-sand": "bg-sage text-plum"}`}>{activity.completed ? "Completed" : "Continue"} </span>
                                            </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    )}
                </div>
            </main>
            <BottomBar />
        </section>
    );
}
