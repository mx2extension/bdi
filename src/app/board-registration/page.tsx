
'use client';

import { Lock } from 'lucide-react';

export default function BoardRegistrationPage() {
  return (
    <main className="w-full min-h-[75vh] flex items-center justify-center px-4 py-12 sm:px-8">

      <div className="w-full max-w-xl bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-12 text-center">

        {/* Restricted Access Icon */}
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="w-7 h-7 text-gray-700" />
        </div>

        {/* Page Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          ELI7 Foundation
        </h1>

        <h2 className="text-lg font-semibold text-gray-800 mt-3">
          Access Restricted
        </h2>

        {/* Restricted Access Message */}
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mt-3 max-w-md mx-auto">
          The Board of Trustees registration portal is currently
          unavailable. Access to this portal is restricted.
        </p>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            ELI7 Foundation
          </p>
        </div>

      </div>

    </main>
  );
}
