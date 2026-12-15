# Музей Ламановой — финальная версия

Это перенос исходного прототипа без изменений разметки и оформления. Исходные HTML, CSS, JS и изображения сохранены в `public/`; Next.js направляет `/` на `index.old-reference.html`, а короткие адреса `/archive` и `/archive/[id]` — на исходную страницу архива.

## Запуск в Windows PowerShell

```powershell
npm.cmd install
npm.cmd run dev
```

Откройте `http://localhost:3000`. Исходные страницы также доступны напрямую: `/index.old-reference.html`, `/archive.html`, `/events.html` и `/museum.html`.

Изменения интерфейса вносите в соответствующие HTML/CSS/JS-файлы в `public/`. Изображения и шрифты находятся в `public/assets/`.
