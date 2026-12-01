import Image from 'next/image';
import gdgocLogo from '@/public/gdgoc-logo.png';

// Header sa zvaničnim GDGoC logom; visina je fiksna, širina prati proporcije fajla.
// unoptimized: logo se servira u originalnom kvalitetu, bez kompresije
export const TopBar = () => (
  <div className="-mx-4 -mt-4 flex items-center gap-2 border-b border-gray-200 px-4 py-3">
    <Image src={gdgocLogo} alt="" preload unoptimized className="h-7 w-auto shrink-0" />
    <span className="text-xl text-gray-700">GDGoC</span>
  </div>
);
