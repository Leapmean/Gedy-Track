import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Topbar from "../component/layout/TopBar";
import BottomBar from "../component/layout/BottomBar";
import ActivityCard from "../component/discover/Activities-dis";
import { activities,activityCategories} from "../data/discover";

export default function Discover() {

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Activities");
    const [selectedPace, setSelectedPace] = useState("All Paces & Times");
    const [visibleCount, setVisibleCount] = useState(9);

    // Filter activities
    const filteredActivities = activities.filter((activity) => {

        const matchesSearch =
            activity.title.toLowerCase().includes(search.toLowerCase()) ||
            activity.category.toLowerCase().includes(search.toLowerCase()) ||
            activity.text.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All Activities" ||
            activity.category === selectedCategory;

        const matchesPace =
            selectedPace === "All Paces & Times" ||
            activity.pace === selectedPace;

        return matchesSearch && matchesCategory && matchesPace;
    });

    // Display activities
    const displayedActivities = filteredActivities.slice(
        0,
        visibleCount
    );

    // Reset visible cards when filters change
    const resetFilters = () => {
        setSearch("");
        setSelectedCategory("All Activities");
        setSelectedPace("All Paces & Times");
    };

    return (
        <div className="min-h-screen bg-cream flex flex-col">
            <Topbar />
            <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 pt-45 md:pt-28">
                <section className="mb-7">
                    <h1 className="font-display font-bold text-4xl text-plum">Discover Something New</h1>
                    <p className="text-sm text-plum/65 mt-2">Explore new interests, find inspiration, and try something different.</p>
                </section>
                <section className="flex flex-col sm:flex-row justify-between gap-4 mb-5">
                    <div className="relative w-full sm:max-w-md">
                        <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setVisibleCount(9);}} placeholder="Search gardening, baking, yoga..." className="w-full bg-white border border-sage rounded-full py-3 pl-5 pr-12 text-sm text-plum placeholder:text-plum/40 outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10 transition"/>
                        {search ? (
                            <button onClick={() => { setSearch(""); setVisibleCount(9); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-plum/50 hover:text-plum" >
                                <X size={17} />
                            </button>
                        ) : (
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-sage text-white"><Search size={16} />
                            </span>
                        )}

                    </div>
                </section>

                {/* Category Filters */}
                <section className="flex flex-wrap gap-2 mb-7">
                    {activityCategories.map((category) => (
                        <button key={category} onClick={() => 
                            { setSelectedCategory(category); setVisibleCount(9);}} 
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition duration-200 ${ 
                                selectedCategory === category ? "bg-sage text-white shadow-sm": "bg-white border border-sage text-plum hover:bg-sage/40"}`}>{category}</button>

                    ))}
                </section>

                {/* Results Information */}
                <div className="flex justify-between items-center mb-5">
                    <p className="text-sm text-plum/70">Showing{" "}
                        <span className="font-bold text-plum">{displayedActivities.length}</span>{" "}of{" "}
                        <span className="font-bold text-plum">{filteredActivities.length} </span>{" "}activities
                    </p>
                    {(search ||
                        selectedCategory !== "All Activities" ||
                        selectedPace !== "All Paces & Times") && (
                        <button  onClick={resetFilters} className="text-xs font-semibold text-leaf hover:text-plum underline">Clear filters</button>
                    )}
                </div>
                {/* Activity Grid */}
                {displayedActivities.length > 0 ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">

                        {displayedActivities.map((activity) => (
                            <ActivityCard key={activity.id} activity={activity} />
                        ))}
                    </div>
                ) : (
                    /* Empty Search Result */
                    <div className="bg-butter border border-sage rounded-2xl py-20 px-5 text-center">
                        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-orange text-leaf mb-4"><Search size={25} />
                        </div>
                        <h2 className="font-display text-2xl font-bold text-plum">No activities found</h2>
                        <p className="text-sm text-plum/60 mt-2">Try another keyword or explore a different category.</p>
                        <button onClick={resetFilters} className="mt-5 bg-ink text-sand rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-plum transition">Explore All Activities</button>
                    </div>
                )}
                {/* Load More */}
                {visibleCount < filteredActivities.length && (
                    <div className="flex justify-center mt-10">
                         <button onClick={() => setVisibleCount((prev) => prev + 9)}
                            className="rounded-full border border-leaf text-leaf px-8 py-3 text-sm font-semibold bg-ink hover:bg-plum hover:text-white transition duration-300">Load More Activities</button>
                    </div>
                )}
            </main>
            <BottomBar />

        </div>
    );
}
