import React from 'react';

const AboutSection = () => {
  return (
    <section className="py-20 overflow-hidden relative bg-gray-200 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
              Making the Web <span className="text-purple-600">Accessible</span>, One Link at a Time.
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At QuickLink, we believe that sharing information should be effortless. In a digital world filled with long, complex URLs, we provide the solution to keep your connections concise and powerful.
            </p>
          </div>

          <div className="order-1 lg:order-2 bg-purple-50 rounded-2xl p-8 lg:p-12 border border-purple-100">
             <h3 className="text-2xl font-bold text-gray-900 mb-8">
               Why we built QuickLink
             </h3>
             
             <div className="space-y-6">
               <div className="flex items-start">
                 <div className="shrink-0">
                   <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-600 text-white">
                     <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                     </svg>
                   </div>
                 </div>
                 <div className="ml-4">
                   <h4 className="text-lg leading-6 font-medium text-gray-900">Unbelievably Fast</h4>
                   <p className="mt-2 text-base text-gray-600">
                     Engineered for speed. We ensure your redirects happen instantly.
                   </p>
                 </div>
               </div>

               <div className="flex items-start">
                 <div className="shrink-0">
                   <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-600 text-white">
                     <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                     </svg>
                   </div>
                 </div>
                 <div className="ml-4">
                   <h4 className="text-lg leading-6 font-medium text-gray-900">Refreshingly Simple</h4>
                   <p className="mt-2 text-base text-gray-600">
                     No complex dashboards. Just paste, click, and share.
                   </p>
                 </div>
               </div>

             </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50 z-0"></div>
    </section>
  );
};

export default AboutSection;