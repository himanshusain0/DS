import { Star } from "lucide-react";
export function StarRating({rating,label}:{rating:number;label?:string}){return <span className="inline-flex gap-0.5" role="img" aria-label={label??`${rating} out of 5 stars`}>{Array.from({length:5},(_,i)=><Star key={i} size={15} className={i<rating?"fill-[var(--brand-gold)] text-[var(--brand-gold)]":"text-border"}/>)}</span>}
