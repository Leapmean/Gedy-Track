import { Link } from "react-router-dom";
import {ChevronRight} from "lucide-react";
import { recommendedActivity } from "../../data/Home";

export default function Recommend(){
    return(
        <section id="Recomended">
            <h1 className="font-display font-bold text-4xl text-plum">Something New For You</h1>
            <div className="flex flex-wrap justify-between">
                <p className="text-plum/75">Pick your most interest activity.</p>
                <Link to="/discover" className="flex shrink-0 items-center gap-1 py-2 text-xs font-medium hover:underline">View all activity <ChevronRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-7">

                {recommendedActivity.map(
          ({ id, title, category, minutes, text, image, alt, fallback }) => {
            return (
              <article key={id} className="group h-full flex flex-col bg-white rounded-2xl border border-sage/70 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className={`h-60 shrink-0 overflow-hidden ${fallback}`}>
                  <img src={image} alt={alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex justify-between items-center gap-2 mb-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink bg-orange/50 p-1 rounded-[8px]">{category}</p>
                  <span className="text-xs font-medium text-plum/60 bg-butter px-3 py-1 rounded-full">{minutes}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-plum mb-2">{title}</h3>
                  <p className="text-sm text-plum/70 leading-relaxed">{text}</p>
                  <div className="mt-auto pt-6">
                  </div>

                </div>
              </article>
            );
          }
        )}
            </div>
        </section>
    )
}