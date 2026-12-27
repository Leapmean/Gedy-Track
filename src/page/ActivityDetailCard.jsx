import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, BookmarkPlus, Check } from "lucide-react";
import { activities } from "../data/discover";

// Reads the saved list safely (a broken or empty value gives an empty list)
const readJourney = () => {
    try {
        const saved = JSON.parse(localStorage.getItem("myJourney") || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
};

export default function ActivityDetailCard() {
    const { id } = useParams();

    // Find the selected activity
    const activity = activities.find(
        (item) => String(item.id) === id
    );

    // React state for the button. Changing it makes the page redraw.
    // Hooks must stay ABOVE the early return below.
    const [isAdded, setIsAdded] = useState(() =>
        readJourney().some((item) => String(item.id) === id)
    );

    // If the URL changes to another activity, check that activity instead
    useEffect(() => {
        setIsAdded(readJourney().some((item) => String(item.id) === id));
    }, [id]);

    // Handle invalid activity ID
    if (!activity) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold text-plum">
                    Activity not found
                </h1>
                <Link to="/discover" className="mt-4 text-ink bg-butter-deep">
                    Back to Discover
                </Link>
            </div>
        );
    }

    // Add activity to My Journey
    const addToJourney = () => {
        const savedActivities = readJourney();

        // Prevent duplicate activities
        const alreadyAdded = savedActivities.some(
            (item) => String(item.id) === String(activity.id)
        );

        if (!alreadyAdded) {
            localStorage.setItem(
                "myJourney",
                JSON.stringify([...savedActivities, activity])
            );
        }

        // This line is what makes the button text change right away
        setIsAdded(true);
    };

    return (
        <main className="min-h-screen bg-cream px-6 py-10">

            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <Link to="/Discover" className="inline-flex items-center gap-2 text-leaf/70 bg-plum hover:bg-plum/75 p-2 rounded-[20px] hover:text-leaf mb-8"><ArrowLeft size={18} />Back</Link>
                {/* Activity Image */}
                <div className="h-72 md:h-96 overflow-hidden rounded-3xl">
                    <img src={activity.image} alt={activity.alt} className="w-full h-full object-cover"/>
                </div>
                {/* Activity Information */}
                <div className="mt-8">
                    <div className="flex flex-wrap items-center gap-3 mb-4 justify-between">
                        <span className="bg-orange-rizz text-leaf px-4 py-2 rounded-full text-sm font-semibold">
                            {activity.category}
                        </span>
                        <span className="flex items-center gap-2 text-sm text-plum/60">
                            <Clock size={16} />
                            {activity.minutes} min
                        </span>
                    </div>
                    <h1 className="font-display text-3xl md:text-5xl font-bold text-plum">{activity.title}</h1>
                    <p className="text-plum/70 leading-relaxed mt-5 max-w-3xl">{activity.text}</p>
                    {/* Add to Journey */}
                    <button onClick={addToJourney} disabled={isAdded} className={`mt-8 flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold transition ${
                            isAdded
                                ? "bg-sage text-plum cursor-not-allowed"
                                : "bg-ink text-white hover:bg-plum"
                        }`}>
                        {isAdded ? (
                            <>
                                <Check size={19} />
                                In My Journey
                            </>
                        ) : (
                            <>
                                <BookmarkPlus size={19} />
                                Add to My Journey
                            </>
                        )}
                    </button>

                    <p className="pt-3">{activity.des}</p>

                </div>
            </div>
        </main>
    );
}