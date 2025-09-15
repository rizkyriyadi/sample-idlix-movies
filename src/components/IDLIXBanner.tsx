'use client';

interface IDLIXBannerProps {
  className?: string;
}

const IDLIXBanner = ({ className = '' }: IDLIXBannerProps) => {
  const bannerAds = [
    {
      id: 'contoh1',
      title: 'CONTOH IKLAN',
      subtitle: 'Lorem Ipsum Dolor',
      bgColor: 'from-slate-700 to-slate-900',
      bgImage: 'https://via.placeholder.com/600x120/334155/ffffff?text=CONTOH+IKLAN',
    },
    {
      id: 'contoh2', 
      title: 'LOREM IPSUM',
      subtitle: 'Sit Amet Consectetur',
      bgColor: 'from-gray-700 to-gray-900',
      bgImage: 'https://via.placeholder.com/600x120/374151/ffffff?text=LOREM+IPSUM',
    },
    {
      id: 'contoh3',
      title: 'BANNER DEMO',
      subtitle: 'Adipiscing Elit',
      bgColor: 'from-zinc-700 to-zinc-900',
      bgImage: 'https://via.placeholder.com/600x120/3f3f46/ffffff?text=BANNER+DEMO',
    }
  ];

  return (
    <div className={`space-y-3 px-4 md:px-8 ${className}`}>
      {bannerAds.map((ad, index) => (
        <div 
          key={ad.id}
          className={`relative h-24 rounded-lg overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-[1.01] bg-gradient-to-r ${ad.bgColor} border border-gray-700`}
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url(${ad.bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="flex items-center justify-between h-full px-8">
            <div className="flex items-center space-x-6">
              <div className="text-white">
                <div className="text-xl font-bold tracking-wide">
                  {ad.title}
                </div>
                <div className="text-sm font-medium opacity-80">
                  {ad.subtitle}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {index === 0 && (
                <div className="text-white text-right">
                  <div className="text-sm font-semibold">SAMPLE</div>
                  <div className="text-lg font-bold">ADVERTISEMENT</div>
                </div>
              )}
              {index === 1 && (
                <div className="text-white text-right">
                  <div className="text-sm font-semibold">PLACEHOLDER</div>
                  <div className="text-lg font-bold">CONTENT</div>
                </div>
              )}
              {index === 2 && (
                <div className="text-white text-right">
                  <div className="text-sm font-semibold">DEMO</div>
                  <div className="text-lg font-bold">BANNER</div>
                </div>
              )}
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20">
                <span className="text-white font-semibold text-xs">
                  SAMPLE AD
                </span>
              </div>
            </div>
          </div>
          
          {/* Subtle border effect */}
          <div className="absolute inset-0 border border-transparent group-hover:border-white/20 rounded-lg transition-colors duration-300"></div>
        </div>
      ))}
      
      {/* Sample Notice */}
      <div className="bg-blue-600 text-white p-3 rounded-lg text-sm">
        <span className="font-bold">INFO:</span> Ini adalah contoh website streaming untuk demo.{' '}
        <span className="text-yellow-300">Lorem ipsum dolor sit amet</span>, consectetur adipiscing elit.{' '}
        <span className="text-yellow-300">Sed do eiusmod tempor incididunt</span> ut labore et dolore magna aliqua. 
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
      </div>
    </div>
  );
};

export default IDLIXBanner;