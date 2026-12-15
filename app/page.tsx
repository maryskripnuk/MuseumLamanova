import homeCss from '@/data/home-css.json';
import { SiteHeader, SiteFooter } from '@/components/SiteShell';
import { HomeInteractiveContent } from '@/components/HomeInteractiveContent';
import { HomeContent } from '@/components/HomeContent';

export const metadata = {
  title: 'Музей Ламановой — архив моды и портновского искусства',
  description: 'Цифровой архив Музея моды и портновского искусства имени Н. П. Ламановой.',
};

export default function HomePage() {
  return <>
    <style>{`${homeCss}\n.main-nav a[aria-current=page]::before{display:none!important}.main-nav a[aria-current=page]{color:var(--paper)!important}`}</style>
    <SiteHeader />
    <HomeInteractiveContent><HomeContent /></HomeInteractiveContent>

    <SiteFooter />
  </>;
}





