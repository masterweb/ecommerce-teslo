
import { Footer } from '@/components/ui/footer/Footer';
import { SideBAr } from '@/components/ui/sidebar/SideBAr';
import { TopMenu } from '@/components/ui/top-menu/TopMenu';
import React from 'react';

export default function ShopLayout({
 children,
}: {
 children: React.ReactNode;
}) {
  return (
    <main className='min-h-screen'>
      <TopMenu />
      <SideBAr />
      <div className='px-0 sm:px-10'>
        {children}
      </div>
      <Footer />
    </main>
  );
}