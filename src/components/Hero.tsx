import { ArrowRight, CheckCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const floatingBadgeRef1 = useRef(null);
  const floatingBadgeRef2 = useRef(null);

  // Simple floating animation
  useEffect(() => {
    const animate = (element) => {
      let y = 0;
      let dir = 1;
      const float = () => {
        y += dir * 0.3;
        if (y > 6 || y < -6) dir *= -1;
        if (element.current) {
          element.current.style.transform = `translateY(${y}px)`;
        }
        requestAnimationFrame(float);
      };
      float();
    };
    animate(floatingBadgeRef1);
    animate(floatingBadgeRef2);
  }, []);

  return (
    <section className="relative pt-28 pb-20 px-6 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0B1426] via-[#1A0B3D] to-[#0B1426] animate-gradient-slow"></div>
      
      {/* Soft lighting blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#6B46FF]/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -bottom-40 -right-32 w-[500px] h-[500px] bg-[#00BCD4]/15 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="relative z-10">
            <div className="backdrop-blur-lg bg-white/5 p-8 rounded-2xl shadow-xl border border-white/10">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                Professional Websites for{' '}
                <span className="bg-gradient-to-r from-[#6B46FF] to-[#00BCD4] bg-clip-text text-transparent">
                  Malaysian Businesses
                </span>
              </h1>
              
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Get a stunning, mobile-friendly website that attracts customers and grows your business.
              </p>

              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  'Fast 7-day delivery',
                  'Mobile-responsive design',
                  'SEO optimized for Malaysia',
                  'WhatsApp integration included'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#6B46FF]" />
                    <span className="text-white/80">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => window.location.href = '/contact'}
                  className="bg-gradient-to-r from-[#6B46FF] to-[#00BCD4] hover:scale-105 hover:shadow-[0_0_40px_rgba(107,70,255,0.35)] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                  Get Your Website Now
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => window.location.href = '/portfolio'}
                  className="border-2 border-[#00BCD4] text-white hover:bg-[#00BCD4]/10 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 bg-white/5 backdrop-blur-sm"
                >
                  View Our Work
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-sm text-white/70 mb-4">Trusted by Malaysian businesses:</p>
                <div className="flex flex-wrap gap-6 text-sm text-[#00BCD4]">
                  <span>✓ No setup fees</span>
                  <span>✓ Money-back guarantee</span>
                  <span>✓ Malaysian support team</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/10 hover:shadow-[0_0_40px_rgba(107,70,255,0.15)] transition-shadow duration-300">
              {/* Website Mockup */}
              <div className="bg-[#0B1426]/50 rounded-lg overflow-hidden">
                <img
                  src="/mockup.png" // replace with your mockup image
                  alt="Website Mockup"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#6B46FF] rounded-full"></div>
                  <span className="text-white/80">Mobile responsive design</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#00BCD4] rounded-full"></div>
                  <span className="text-white/80">SEO optimized for Google</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#00BCD4] rounded-full"></div>
                  <span className="text-white/80">WhatsApp integration</span>
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <div
              ref={floatingBadgeRef1}
              className="absolute -top-4 -right-4 bg-[#00BCD4] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg shadow-[rgba(0,188,212,0.35)]"
            >
              From RM147/month
            </div>
            <div
              ref={floatingBadgeRef2}
              className="absolute -bottom-4 -left-4 bg-[#6B46FF] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg shadow-[rgba(107,70,255,0.35)]"
            >
              7-day delivery
            </div>
          </div>
        </div>
      </div>

      {/* Gradient animation keyframes */}
      <style jsx>{`
        @keyframes gradient-slow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-slow {
          background-size: 200% 200%;
          animation: gradient-slow 15s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
