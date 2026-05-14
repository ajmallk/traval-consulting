import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import TrustBar from '../components/home/TrustBar';
import FeaturedDestinations from '../components/home/FeaturedDestinations';
import Reviews from '../components/home/Reviews';
import InsuranceStrip from '../components/home/InsuranceStrip';

export default function Home() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-6 h-auto md:h-[1200px]">
        {/* Row 1-4: Hero & Trust/Services */}
        <div className="md:col-span-8 md:row-span-4 h-full">
          <Hero />
        </div>
        
        <div className="md:col-span-4 md:row-span-1 h-full">
          <TrustBar />
        </div>

        <div className="md:col-span-4 md:row-span-3 h-full">
          <Services />
        </div>

        {/* Row 5-6: Destinations & Insurance */}
        <div className="md:col-span-9 md:row-span-2 h-full">
          <FeaturedDestinations />
        </div>

        <div className="md:col-span-3 md:row-span-2 h-full">
          <InsuranceStrip />
        </div>
      </div>
      
      <div className="mt-12">
        <Reviews />
      </div>
    </main>
  );
}
