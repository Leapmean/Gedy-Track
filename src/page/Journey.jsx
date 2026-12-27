import { useState, useEffect } from "react";
import TopBar from "../component/layout/TopBar";
import BottomBar from "../component/layout/BottomBar";
import { Link } from "react-router-dom";
import { ArrowUpRight, Trash2, Check, Pencil, Save } from "lucide-react";

export default function Journey() {
    const [editingNote, setEditingNote] = useState(null);
    // Mark activity as completed
    const markAsDone = (id) => {
        const updatedActivities = myActivities.map((item) =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        );

    setMyActivities(updatedActivities);
    localStorage.setItem("myJourney", JSON.stringify(updatedActivities));
    };

    // Update activity note
    const updateNote = (id, note) => {
        const updatedActivities = myActivities.map((item) =>
            item.id === id
                ? { ...item, note: note }
                : item
    );

    setMyActivities(updatedActivities);
    localStorage.setItem("myJourney", JSON.stringify(updatedActivities));
    };

    const [myActivities, setMyActivities] = useState([]);
    // Load saved activities
    useEffect(() => {
        const saved = JSON.parse(
            localStorage.getItem("myJourney") || "[]"
        );
        setMyActivities(saved);
    }, []);
    // Remove activity from My Journey
    const removeActivity = (id) => {
        const updatedActivities = myActivities.filter(
            (item) => item.id !== id
        );
        setMyActivities(updatedActivities);
        localStorage.setItem(
            "myJourney",
            JSON.stringify(updatedActivities)
        );
    };

    return (
        <section>
            <TopBar />
            <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 pt-45 md:pt-25">
                <h1 className="font-display text-4xl font-bold text-plum"> My Journey</h1>
                <p className="text-plum/70 mb-8">Every little step is part of your journey.</p>
                {myActivities.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-sage">
                        <h2 className="font-display text-2xl font-bold text-plum">
                            Your journey starts here!
                        </h2>

                        <p className="text-plum/60 mt-2">
                            You haven't added any activities yet.
                            Discover something new today.
                        </p>

                        <Link
                            to="/discover"
                            className="inline-block mt-6 bg-plum text-white px-6 py-3 rounded-xl font-semibold hover:bg-plum/75 transition"
                        >
                            Explore Activities
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 space-y-4">
                        {myActivities.map((activity) => (
                            <article key={activity.id} className="bg-white rounded-2xl overflow-hidden border border-sage shadow-sm grid grid-cols-1 md:grid-cols-2">
                                <div className="relative min-h-64 w-full">
                                    <img src={activity.image} alt={activity.alt} className="absolute inset-0 w-full h-full object-cover"/>
                                </div>
                                <div className="p-5">
                                    <span className="text-xs font-bold uppercase tracking-wider text-butter bg-plum hover:bg-ink p-2 rounded-[15px]">{activity.category}</span>
                                    <h3 className="font-display text-xl font-bold text-plum mt-2">{activity.title}</h3>
                                    <p className="text-sm text-plum/65 mt-2 line-clamp-2">{activity.text}</p>
                                    {/* mark as done */}
                                    <div className="mt-4">
                                        <button onClick={() => markAsDone(activity.id)} className={`bg-orange flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${activity.completed? " text-white": "bg-sage text-plum hover:bg-sage/60"}`}> <Check size={16} />{activity.completed ? "Completed" : "Mark as Done"}</button>
                                     </div>
                                    {/* add some note */}
                                     <div className="mt-5 bg-cream p-4 rounded-xl">
                                        <div className="flex justify-between items-center">
                                            <h4 className="font-bold text-plum">My Notes</h4>
                                            <button onClick={() => setEditingNote(editingNote === activity.id ? null : activity.id)}className="text-plum hover:text-orange-rizz"><Pencil size={17} /></button>
                                        </div>
                                        {editingNote === activity.id ? (
                                            <div className="mt-3">
                                                <textarea value={activity.note || ""} onChange={(e) =>updateNote(activity.id, e.target.value)} placeholder="Write about your experience..." className="w-full min-h-24 p-3 rounded-lg border border-sage bg-white text-sm text-plum outline-none focus:border-plum resize-y"/>
                                                    <button onClick={() => setEditingNote(null)} className="mt-2 flex items-center gap-2 bg-plum text-white px-4 py-2 rounded-lg text-sm hover:bg-plum/80"> <Save size={15} />Save Note </button>
                                            </div>
                                            ) : (
                                            <p className="text-sm text-plum/65 mt-2 whitespace-pre-wrap">{activity.note || "No notes yet. Write about your experience!"}</p>)}
                                    </div>
                                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-sage/60">
                                        <Link to={`/activity/${activity.id}`} className="flex items-center gap-1 text-sm font-semibold bg-orange-rizz p-2 rounded-[20px] text-leaf hover:text-leaf-deep hover:bg-orange">View Detail<ArrowUpRight size={16} /></Link>
                                        <button
                                            onClick={() => removeActivity(activity.id)}
                                            className="text-red-400 hover:text-red-600 transition"
                                            title="Remove activity"><Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
            <BottomBar /> 
        </section>

    );
}
