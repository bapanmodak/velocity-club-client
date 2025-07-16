import React from 'react';

export default function ModernLoadingSpinner() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 flex items-center justify-center px-4">
            <div className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8">
                {/* Main Spinner */}
                <div className="relative">
                    {/* Outer ring */}
                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 border-2 sm:border-3 md:border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>

                    {/* Middle ring */}
                    <div className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 border-2 sm:border-3 border-gray-200 border-r-purple-500 rounded-full animate-spin"
                        style={{ animationDirection: 'reverse', animationDuration: '2s' }}></div>

                    {/* Inner ring */}
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-2 border-gray-100 border-b-indigo-500 rounded-full animate-spin"
                        style={{ animationDuration: '1.5s' }}></div>

                    {/* Center dot */}
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                </div>

                {/* Loading text */}
                <div className="flex flex-col items-center gap-2 sm:gap-3 md:gap-4">
                    <h2 className="text-gray-700 text-lg sm:text-xl md:text-2xl font-light tracking-wide sm:tracking-wider uppercase animate-pulse">
                        Loading
                    </h2>

                    {/* Animated dots */}
                    <div className="flex gap-1 sm:gap-2">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="w-48 sm:w-56 md:w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-full"
                        style={{
                            width: '100%',
                            animation: 'progress 2s ease-in-out infinite'
                        }}></div>
                </div>
            </div>

            <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 100%; }
          100% { width: 0%; }
        }
        
        .animation-delay-150 {
          animation-delay: 0.15s;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
        </div>
    );
}

// Alternative compact spinner component
export function LoadingSpinner({ size = 'md', color = 'blue' }) {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-6 h-6 sm:w-8 sm:h-8 border-2',
        lg: 'w-8 h-8 sm:w-12 sm:h-12 border-2 sm:border-3',
        xl: 'w-12 h-12 sm:w-16 sm:h-16 border-3 sm:border-4'
    };

    const colorClasses = {
        blue: 'border-blue-200 border-t-blue-600',
        purple: 'border-purple-200 border-t-purple-600',
        gray: 'border-gray-200 border-t-gray-600',
        indigo: 'border-indigo-200 border-t-indigo-600'
    };

    return (
        <div className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin`}></div>
    );
}