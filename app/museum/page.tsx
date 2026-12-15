import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/SiteShell';
import styles from './Museum.module.css';
export const metadata={title:'О музее — Музей Ламановой'};
export default function MuseumPage(){return <>
  <SiteHeader />
  <main className={`${styles.page} wrap`}>
    <section className={styles.intro} aria-labelledby="museum-heading">
      <div><p className={styles.meta}>Нижний Новгород · Сергиевская, 8</p><h1 id="museum-heading">О музее</h1><p className={styles.lead}>Музей моды и портновского искусства имени Надежды Ламановой</p><p className={styles.muted}>В собрании музея — народные костюмы, аксессуары, швейные машины и портновские инструменты. По этим вещам можно проследить, как одежду создавали, носили и берегли.</p><Link className={styles.link} href="/#visit">Спланировать визит <span aria-hidden="true">↗</span></Link></div>
      <figure><img src="/assets/archive-folk-group.jpg" width="920" height="804" alt="Нижегородские костюмы на манекенах в экспозиции музея" fetchPriority="high"/><figcaption>Народный костюм Нижегородской губернии</figcaption></figure>
    </section>
    <section className={styles.collection} aria-labelledby="museum-collection-heading">
      <div className={styles.sectionCopy}><h2 id="museum-collection-heading">От кроя до костюма</h2><p className={styles.muted}>Рассмотрите золотную вышивку и устройство швейной машины. В архиве у каждого предмета есть фотографии, история и характеристики.</p><Link className={styles.link} href="/archive">Открыть архив <span aria-hidden="true">↗</span></Link></div>
      <Link className={styles.object} href="/archive/tula"><img src="/assets/archive-tula-side.jpg" width="1680" height="1120" alt="" loading="lazy"/><span>Швейная машина «Тула» ↗</span></Link>
      <Link className={styles.object} href="/archive/dushegreya"><img src="/assets/archive-folk-exhibition.jpg" width="1680" height="2923" alt="" loading="lazy"/><span>Душегрея ↗</span></Link>
    </section>
  </main>
  <SiteFooter />
</>}
