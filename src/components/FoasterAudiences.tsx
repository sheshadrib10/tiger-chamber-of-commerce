import React from 'react';

interface FoasterAudiencesProps {
  onOpenModal: (role?: string) => void;
  onSelectTab: (tabId: string) => void;
}

export const FoasterAudiences: React.FC<FoasterAudiencesProps> = ({ onOpenModal, onSelectTab }) => {
  return (
    <section id="audiences" className="wrap home-audiences">
      
      {/* Section Heading */}
      <div className="home-section-heading">
        <span className="eyebrow">Who we convene</span>
        <h2 id="audiences-title">
          For high-growth enterprises<br className="hidden sm:inline" /> and institutional allocators.
        </h2>
      </div>

      {/* Two Inverting Panels with Photographic Previews */}
      <div className="audience-panels">
        
        {/* Panel 1 */}
        <div 
          onClick={() => onSelectTab('membership')}
          className="audience-panel cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          {/* Subtle background photography accent that appears on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
            <img 
              src="/images/roundtable.jpg" 
              alt="High-Growth Enterprise Roundtable" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="audience-copy relative z-10">
            <h3>High-growth enterprises & SMEs</h3>
            <p>
              Take on new international markets, access vetted suppliers and buyers across regional corridors, and participate in closed-door bilateral trade delegations with the Tiger Chamber.
            </p>
            <div className="audience-link">
              <span>Explore enterprise membership & fellowships</span>
              <span className="arr">↗</span>
            </div>
          </div>
        </div>

        {/* Panel 2 */}
        <div 
          onClick={() => onSelectTab('deal-desk')}
          className="audience-panel cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          {/* Subtle background photography accent that appears on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
            <img 
              src="/images/sovereign-boardroom.jpg" 
              alt="Sovereign Wealth Boardroom" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="audience-copy relative z-10">
            <h3>Sovereign funds & family offices</h3>
            <p>
              Direct mid-market co-investment pipelines, private credit allocation, and closed-door Chatham House roundtables with enterprise principals and ministers.
            </p>
            <div className="audience-link">
              <span>Explore institutional access & IBIC deal flow</span>
              <span className="arr">↗</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};
