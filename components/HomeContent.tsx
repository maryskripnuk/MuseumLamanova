import Link from 'next/link';

export function HomeContent() {
  return <>
<section className="revolt-home"><div className="revolt-hero wrap"><div className="hero-heading"><h1 id="homeTitle">ИЗ КОЛЛЕКЦИИ МУЗЕЯ</h1><Link className="hero-link" href="/archive">Исследовать архив <span aria-hidden="true">↗</span></Link><p className="hero-hours">Вт—сб, 11:00–19:00<br />Вход 500 ₽</p></div><div className="hero-pieces" aria-label="Предметы из собрания музея"><span className="piece-shape piece-shape-left" aria-hidden="true"></span><span className="piece-shape piece-shape-right" aria-hidden="true"></span><Link className="hero-object hero-object-costume" href="/archive?category=%D0%9E%D0%B4%D0%B5%D0%B6%D0%B4%D0%B0%20%D0%B8%20%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9%20%D0%BA%D0%BE%D1%81%D1%82%D1%8E%D0%BC" data-category-link="Одежда и народный костюм" aria-label="Смотреть народный костюм в архиве"><img src="/assets/hero-costume.png" alt="Народный костюм с вышитым красным кафтаном" /><span className="hero-object-label">Народный костюм</span></Link><Link className="hero-object hero-object-machine" href="/archive?category=%D0%A8%D0%B2%D0%B5%D0%B9%D0%BD%D1%8B%D0%B5%20%D0%BC%D0%B0%D1%88%D0%B8%D0%BD%D1%8B" data-category-link="Швейные машины" aria-label="Смотреть швейную машину в архиве"><img src="/assets/hero-machine.png" alt="Старинная швейная машина" /><span className="hero-object-label">Швейная машина</span></Link><Link className="hero-object hero-object-accessory" href="/archive?category=%D0%90%D0%BA%D1%81%D0%B5%D1%81%D1%81%D1%83%D0%B0%D1%80%D1%8B" data-category-link="Аксессуары" aria-label="Смотреть аксессуары в архиве"><img src="/assets/hero-accessory.png" alt="Вышитая сумка с длинным ремешком" /><span className="hero-object-label">Аксессуар</span></Link><Link className="hero-object hero-object-irons" href="/archive?category=%D0%A3%D1%82%D1%8E%D0%B3%D0%B8" data-category-link="Утюги" aria-label="Смотреть угольные утюги в архиве"><img src="/assets/hero-irons.png" alt="Пара угольных утюгов" /><span className="hero-object-label">Угольные утюги</span></Link></div></div></section><section className="lamanova-chapter epoch-editorial wrap" aria-labelledby="epochTitle" id="lamanova-era">
  <div className="epoch-stage">
    <h2 id="epochTitle" className="epoch-headline"><span>АТЕЛЬЕ</span><span className="epoch-headline-second">И ТЕАТР</span></h2>
    <figure className="epoch-portrait">
      <img src="/assets/lamanova-portrait-cutout.png" alt="Надежда Петровна Ламанова в вечернем платье" loading="lazy" />
      <figcaption>Портрет модельера</figcaption>
    </figure>
    <p className="epoch-note epoch-note-award"><span className="epoch-award-year">1904</span>Получила звание<br /><strong>Поставщик Двора Ея Императорского Величества</strong></p>
    <p className="epoch-note epoch-note-theatre">С 1901 года создавала костюмы для МХТ</p>
    <figure className="epoch-costume">
      <img src="/assets/lamanova-mauve-dress-cutout.png" alt="Вечернее платье начала XX века с веером и высокими ботинками" loading="lazy" />
      <figcaption>Платье из собрания музея</figcaption>
    </figure>
    <Link className="epoch-link" href="#epochTimeline">Ламанова и её эпоха <span aria-hidden="true">↗</span></Link>
  </div>
  <div className="epoch-timeline" id="epochTimeline" aria-label="Главные даты в жизни и работе Ламановой">
    <article><strong>1885</strong><p>Открывает ателье в Москве</p></article>
    <article><strong>1901</strong><p>Начинает работать с МХТ</p></article>
    <article><strong>1919—24</strong><p>Разрабатывает новый костюм для широких слоёв населения</p></article>
    <article><strong>1925</strong><p>Получает Гран-при на Парижской выставке</p></article>
  </div>
</section><section className="collection-editorial wrap" aria-labelledby="collectionTitle"><div className="collection-heading"><h2 id="collectionTitle"><span>МОДА</span><span>В РАБОТЕ</span></h2><p>В собрании музея виден весь путь костюма от создания до носки.</p><Link className="collection-all" href="/archive">Открыть архив <span aria-hidden="true">↗</span></Link></div><div className="category-list">
<Link className="category-panel category-panel-clothes is-pending is-visible" href="/archive?category=%D0%9E%D0%B4%D0%B5%D0%B6%D0%B4%D0%B0%20%D0%B8%20%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9%20%D0%BA%D0%BE%D1%81%D1%82%D1%8E%D0%BC" data-category-link="Одежда и народный костюм"><span className="category-panel-copy"><strong>Одежда<br />и народный костюм</strong><span>Епанечка и душегрея из собрания музея</span><span className="category-open">Смотреть предметы <i aria-hidden="true">↗</i></span></span><span className="category-panel-art"><span className="category-cutout category-cutout-secondary"><img src="/assets/dushegreya-cutout.png" alt="Душегрея из коллекции музея" loading="lazy" /></span><span className="category-cutout"><img src="/assets/epanechka-cutout.png" alt="Епанечка из коллекции музея" loading="lazy" /></span></span></Link>
<Link className="category-panel category-panel-machines is-pending is-visible" href="/archive?category=%D0%A8%D0%B2%D0%B5%D0%B9%D0%BD%D1%8B%D0%B5%20%D0%BC%D0%B0%D1%88%D0%B8%D0%BD%D1%8B" data-category-link="Швейные машины"><span className="category-panel-copy"><strong>Швейные<br />машины</strong><span>Механизмы, изменившие портновский труд</span><span className="category-open">Смотреть предметы <i aria-hidden="true">↗</i></span></span><span className="category-panel-art"><span className="category-cutout"><img src="/assets/sewing-machine-cutout.png" alt="Швейная машина из собрания музея" loading="lazy" /></span></span></Link>
<Link className="category-panel category-panel-irons is-pending is-visible" href="/archive?category=%D0%A3%D1%82%D1%8E%D0%B3%D0%B8" data-category-link="Утюги"><span className="category-panel-copy"><strong>Утюги</strong><span>От угольного утюга до работы с тканью</span><span className="category-open">Смотреть предметы <i aria-hidden="true">↗</i></span></span><span className="category-panel-art"><span className="category-cutout"><img src="/assets/coal-irons-cutout.png" alt="Пара угольных утюгов" loading="lazy" /></span></span></Link>
<Link className="category-panel category-panel-tools is-pending is-visible" href="/archive?category=%D0%9F%D1%80%D0%B8%D1%81%D0%BF%D0%BE%D1%81%D0%BE%D0%B1%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B4%D0%BB%D1%8F%20%D1%80%D1%83%D0%BA%D0%BE%D0%B4%D0%B5%D0%BB%D0%B8%D1%8F" data-category-link="Приспособления для рукоделия"><span className="category-panel-copy"><strong>Приспособления<br />для рукоделия</strong><span>Ножницы и инструменты для работы с тканью</span><span className="category-open">Смотреть предметы <i aria-hidden="true">↗</i></span></span><span className="category-panel-art category-panel-photo"><img src="/assets/handwork-scissors-cutout.png" alt="Портновские ножницы из собрания музея" loading="lazy" /></span></Link>
<Link className="category-panel category-panel-accessories is-pending is-visible" href="/archive?category=%D0%90%D0%BA%D1%81%D0%B5%D1%81%D1%81%D1%83%D0%B0%D1%80%D1%8B" data-category-link="Аксессуары"><span className="category-panel-copy"><strong>Аксессуары</strong><span>Вещи, которые дополняли костюм и повседневный образ</span><span className="category-open">Смотреть предметы <i aria-hidden="true">↗</i></span></span><span className="category-panel-art"><span className="category-cutout"><img src="/assets/hero-accessory.png" alt="Вышитая сумка из коллекции музея" loading="lazy" /></span></span></Link>
</div></section><section className="event-editorial wrap" aria-labelledby="eventTitle">
  <div className="event-heading">
    <h2 id="eventTitle">СОБЫТИЯ</h2>
    <Link className="events-all" href="/events">Все события <span aria-hidden="true">↗</span></Link>
  </div>
  <div className="event-list" aria-label="Афиша музея">
    
    <article className="event-card" tabIndex={0} data-image="assets/event-fashion.jpg">
      <img className="event-thumb" src="/assets/event-fashion.jpg" alt="" loading="lazy" />
      <div className="event-date"><strong>26</strong><small>ноября</small></div>
      <div className="event-info"><h3>Русская Шанель</h3><p>Камерный подиумный спектакль</p><p className="event-dates">26 ноября 2026, 18:00<br /></p></div>
      <Link className="event-ticket" href="/events/russian-chanel/">Записаться <span aria-hidden="true">↗</span></Link>
    </article>
    <article className="event-card" tabIndex={0} data-image="assets/event-print.jpg">
      <img className="event-thumb" src="/assets/event-print.jpg" alt="" loading="lazy" />
      <div className="event-date"><strong>18</strong><small>ноября</small></div>
      <div className="event-info"><h3>Набойка на ткани</h3><p>Мастер-класс</p><p className="event-dates">18 ноября, 5, 19 и 26 декабря 2026, 13:00<br />9 января 2027, 13:00<br /></p></div>
      <Link className="event-ticket" href="/events/block-printing/">Записаться <span aria-hidden="true">↗</span></Link>
    </article>
    <article className="event-card" tabIndex={0} data-image="assets/event-fashion.jpg">
      <img className="event-thumb" src="/assets/event-fashion.jpg" alt="" loading="lazy" />
      <div className="event-date"><strong>05</strong><small>декабря</small></div>
      <div className="event-info"><h3>Модные истории</h3><p>Экскурсия с хранителем музея</p><p className="event-dates">5, 12, 19 и 26 декабря 2026, 15:30<br />5 января 2027, 12:00<br />9 января 2027, 15:30<br /></p></div>
      <Link className="event-ticket" href="/events/fashion-stories/">Записаться <span aria-hidden="true">↗</span></Link>
    </article>
    <article className="event-card" tabIndex={0} data-image="assets/event-jacket.jpg">
      <img className="event-thumb" src="/assets/event-jacket.jpg" alt="" loading="lazy" />
      <div className="event-date"><strong>03</strong><small>декабря</small></div>
      <div className="event-info"><h3>Пиджак с приветом</h3><p>Интерактивная музейная программа</p><p className="event-dates">3, 10, 17 и 24 декабря 2026, 18:00<br />5 января 2027, 15:30<br />9 января 2027, 15:30<br /></p></div>
      <Link className="event-ticket" href="/events/jacket/">Записаться <span aria-hidden="true">↗</span></Link>
    </article>
    <article className="event-card" tabIndex={0} data-image="assets/event-beads.jpg">
      <img className="event-thumb" src="/assets/event-beads.jpg" alt="" loading="lazy" />
      <div className="event-date"><strong>12</strong><small>декабря</small></div>
      <div className="event-info"><h3>Бисерные серьги</h3><p>Мастер-класс по плетению</p><p className="event-dates">12 декабря 2026, 12:00<br /><br />Продажа билетов с 30 ноября</p></div>
      <Link className="event-ticket" href="/events/bead-earrings/">Записаться <span aria-hidden="true">↗</span></Link>
    </article>
    <p className="event-invitation">Можно прийти одному, с подругой или всей семьёй. Выберите одну встречу или подарите себе целый сезон впечатлений. Билет на музейное событие станет хорошим новогодним подарком: впечатления остаются с нами дольше праздничной упаковки.</p>
  </div>
</section>
  </>;
}
