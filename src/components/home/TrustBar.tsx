import { Star, Award, ShieldCheck, Globe } from 'lucide-react';

export default function TrustBar() {
  return (
    <div className="bento-card h-full p-6 flex items-center justify-around">
      <div className="text-center">
        <div className="text-2xl font-extrabold text-charcoal tracking-tight">50,000+</div>
        <div className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest mt-1">Happy Travelers</div>
      </div>
      <div className="h-10 w-px bg-slate-100 mx-2" />
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-1">
          <Star className="text-[#F9D342] fill-[#F9D342]" size={16} />
          <span className="text-2xl font-extrabold text-charcoal leading-none">4.8</span>
        </div>
        <div className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Global Rating</div>
      </div>
    </div>
  );
}
