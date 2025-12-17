import React, { useEffect } from 'react';
import styles from './Founders.module.css';

const founders = [
  {
    id: 'vladimir',
    name: 'Владимир Дун',
    title: 'CEO, 21 год',
    photo: '/photo_5337109834882551898_x.jpg',
    story: [
      'Сын мигрантов, с 14 лет самозанятый: ремонт техники, настройка ПК, курсовые.',
      'В 19 сделал учёт подписок для сети кофеен за 50к; клиент всё равно терял 30к/мес из-за “забытых” аккаунтов.',
      'Упрямый прагматик: «Если проблему можно измерить в деньгах — она уже наполовину решена».',
    ],
  },
  {
    id: 'artemiy',
    name: 'Артемий',
    title: 'CTO, 21 год',
    photo: '/photo_5316613426312318054_x.jpg',
    story: [
      'Вундеркинд из академической семьи; призёр всероса, ушёл из Бауманки из‑за устаревшей программы.',
      'Как репетитор находил “подписочные дыры” у семей: дети и родители теряли десятки тысяч на скрытых списаниях.',
      'Перфекционист: «Если интерфейс требует инструкции — это плохой интерфейс».',
    ],
  },
];

const Founders: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-animate="on-scroll"]'),
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.badge}>SubGuard</p>
        <h1 className={styles.title}>Создатели SubGuard</h1>
        <p className={styles.subtitle}>
          Два 21‑летних основателя, которые превратили борьбу с подписочным хаосом в продукт,
          работающий даже для “бабули Тани”.
        </p>
      </header>

      <div className={styles.grid}>
        {founders.map((f) => (
          <section
            key={f.id}
            className={`${styles.card} ${styles.fadeIn}`}
            data-animate="on-scroll"
          >
            <div className={styles.photoWrap}>
              <img src={f.photo} alt={f.name} className={styles.photo} loading="lazy" />
            </div>
            <div className={styles.text}>
              <p className={styles.name}>{f.name}</p>
              <p className={styles.role}>{f.title}</p>
              <ul className={styles.storyList}>
                {f.story.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Founders;

