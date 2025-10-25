import Footer from '@/components/common/Footer';
import Navbar from '@/components/navbars/Navbar';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import Loading from './loading';

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const token = (await cookies()).get('token')?.value;

  if (!token) {
    redirect('/login');
  }
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </Suspense>
    </>
  );
};

export default Layout;
