import Link from 'next/link';
import { MobileNavigation } from './MobileNavigation';

export function SiteHeader({ active }: { active?: string }) {
  return <header className="masthead" id="top">
    <Link className="brand" href="/" aria-label="Музей Ламановой — главная">
      <img className="brand-mark" src="/index.old-reference_files/museum-logo-portrait.png" alt="" />
      <span className="brand-name">Музей моды и портновского искусства им. Н. П. Ламановой</span>
    </Link>
    <nav className="main-nav" aria-label="Основная навигация">
      <Link href="/archive" aria-current={active === 'archive' ? 'page' : undefined}>Архив</Link>
      <Link href="/#lamanova-era">Ламанова и эпоха</Link>
      <Link href="/events" aria-current={active === 'events' ? 'page' : undefined}>События</Link>
      <Link href="/#visit">Посетить</Link>
      <Link href="/museum">О музее</Link>
    </nav>
    <MobileNavigation active={active} />
    <span className="city">Нижний Новгород</span>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer" id="visit">
    <div className="footer-top">
      <section className="footer-visit"><h2>ПРИХОДИТЕ</h2><p className="footer-label">Время для музея</p><p>Вторник — суббота<br />11:00–19:00<br />Понедельник и воскресенье — выходные</p><p className="footer-label">Билеты</p><p>Полный — 500 ₽ · льготный — 350 ₽<br />Обзор экспозиции входит в билет.</p></section>
      <section><p className="footer-label">Найти музей</p><p>603000, Нижний Новгород,<br />ул. Сергиевская, д. 8, помещение П2</p><a className="footer-route" href="https://yandex.ru/maps/?text=%D0%9D%D0%B8%D0%B6%D0%BD%D0%B8%D0%B9%20%D0%9D%D0%BE%D0%B2%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%20%D0%A1%D0%B5%D1%80%D0%B3%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%208" target="_blank" rel="noreferrer">Построить маршрут ↗</a></section>
      <section><p className="footer-label">Связаться</p><p><a href="tel:+79918301276">+7 (991) 830-12-76</a><br /><a href="mailto:olaparle@yandex.ru">olaparle@yandex.ru</a></p><p><a href="https://vk.ru/lamanova_nn" target="_blank" rel="noreferrer">Музей во ВКонтакте ↗</a></p></section>
    </div>
    <div className="footer-last"><span>Музей моды и портновского искусства им. Н. П. Ламановой · Нижний Новгород</span><a href="#top">Наверх ↑</a></div>
  </footer>;
}
