'use client';

import { SessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';

export function ClientSessionProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
        <div className="relative flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
        </div>
    </SessionProvider>
  );
}
