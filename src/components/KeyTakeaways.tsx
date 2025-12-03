import { ImageWithFallback } from './figma/ImageWithFallback';
import { Lightbulb } from 'lucide-react';

export function KeyTakeaways() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full mb-6">
                <Lightbulb className="w-5 h-5" />
                <span>Key Takeaways</span>
              </div>
              
              <h2 className="text-4xl mb-6">Lessons Learned</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-indigo-500 pl-6">
                  <h3 className="text-xl mb-2">Flow State is Productive State</h3>
                  <p className="text-gray-700">
                    Protecting uninterrupted work time led to exponentially better output than cramming more hours into the day.
                  </p>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-6">
                  <h3 className="text-xl mb-2">AI Amplifies Human Creativity</h3>
                  <p className="text-gray-700">
                    When used correctly, AI tools don't replace developers—they handle tedious tasks so developers can focus on creative problem-solving.
                  </p>
                </div>
                
                <div className="border-l-4 border-pink-500 pl-6">
                  <h3 className="text-xl mb-2">Trust Drives Performance</h3>
                  <p className="text-gray-700">
                    Giving developers autonomy and trusting their judgment led to higher accountability and better outcomes than rigid oversight.
                  </p>
                </div>
                
                <div className="border-l-4 border-teal-500 pl-6">
                  <h3 className="text-xl mb-2">Culture Shift Takes Time</h3>
                  <p className="text-gray-700">
                    The biggest challenge wasn't technical—it was getting management to trust the process and let go of traditional metrics.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur-2xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBwcm9kdWN0aXZpdHl8ZW58MXx8fHwxNzY0MDYwMDMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern productive workspace"
                className="relative rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
