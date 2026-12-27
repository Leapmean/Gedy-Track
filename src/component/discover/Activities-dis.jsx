import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";

export default function ActivityCard({ activity }) {
    const [isAdded, setIsAdded] = useState(() => {
        const saved = JSON.parse(
            localStorage.getItem("myJourney") || "[]"
        );

        return saved.some(
            (item) => item.id === activity.id
        );
    });

    const addToJourney = () => {
        const saved = JSON.parse(
            localStorage.getItem("myJourney") || "[]"
        );

        const alreadyAdded = saved.some(
            (item) => item.id === activity.id
        );

        if (!alreadyAdded) {
            localStorage.setItem(
                "myJourney",
                JSON.stringify([...saved, activity])
            );

            setIsAdded(true);
        }
    };

    return (
        <article className="group h-full flex flex-col bg-white rounded-2xl border border-sage/70 shadow-sm overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            {/* Activity Image */}
            <div className="h-48 sm:h-52 shrink-0 overflow-hidden">
                <img src={activity.image}  alt={activity.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            {/* Activity description*/}
            <div className="flex flex-col flex-1 p-4">
                <div className="flex justify-between items-center gap-2 mb-3">
                    <span className="bg-orange text-leaf text-[11px] font-semibold px-3 py-1 rounded-full">{activity.category}</span>
                    <span className="text-[11px] text-plum/65 whitespace-nowrap">{activity.minutes} min · {activity.pace}</span>

                </div>
                <h3 className="font-display text-lg font-bold text-plum mb-2">{activity.title}</h3>
                <p className="text-sm text-plum/65 leading-relaxed line-clamp-3">{activity.text}</p>
                <div className="flex gap-2 mt-auto pt-5">

                    <Link to={`/activity/${activity.id}`} className="flex-1 flex items-center justify-center gap-1 border border-sage rounded-full py-2 px-2 text-xs font-semibold text-leaf bg-sage hover:bg-sage/75 transition">View Details <ArrowUpRight size={14} /> </Link>
                    <button onClick={addToJourney} disabled={isAdded} className={`flex-1 flex items-center justify-center gap-1 rounded-full py-2 px-2 text-xs font-semibold transition ${ isAdded
                                ? "bg-sage/50 text-plum cursor-default"
                                : "bg-orange-rizz text-white hover:bg-plum"}`}>
                        {isAdded ? (
                            <>
                                <Check size={14} />
                                In My Journey
                            </>
                        ) : (
                            "Add to My Journey"
                        )}
                    </button>
                </div>
            </div>
        </article>
    );
}
