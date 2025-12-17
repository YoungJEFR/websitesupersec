import React, { useEffect, useRef, useState } from 'react';
import styles from './CompanyLanding.module.css';

type Lang = 'ru' | 'en';

type FounderId = 'vladimir' | 'artemiy';

const content = {
  ru: {
    heroTitle: 'SubGuard — контроль подписок и расходов',
    heroSubtitle:
      'Единый центр для поиска, управления и оптимизации SaaS. Снижайте расходы до 30% без хаоса в таблицах.',
    ctaPrimary: 'Запросить демо',
    ctaSecondary: 'Скачать обзор возможностей',
    aboutTitle: 'О компании',
    aboutText:
      'Мы помогаем финансовым и IT-командам увидеть все подписки, убрать теневые расходы и автоматизировать оффбординг.',
    productTitle: 'Что мы делаем',
    productPoints: [
      'Автообнаружение подписок по картам и доменам (без сложных интеграций)',
      'Дашборды расходов и загрузки лицензий по департаментам',
      'Отчёты и напоминания о продлениях, оффбординг в один клик',
    ],
    benefitsTitle: 'Почему с нами',
    benefits: [
      '30% экономии на SaaS — в первые недели',
      'Прозрачность и контроль для финансов и IT',
      'Безопасность: read-only доступ, аудит действий',
    ],
    casesTitle: 'Кейсы',
    cases: [
      'Телеком, 400+ сотрудников — минус 27% SaaS расходов за 60 дней',
      'IT-аутсорсинг — 100% покрытие оффбординга, без “зомби” лицензий',
    ],
    ctaBlockTitle: 'Готовы убрать хаос с подписками?',
    ctaBlockText: 'Получите демо и план экономии под вашу компанию.',
    contactEmail: 'sales@subguard.com',
    ownerTitle: 'Основатель',
    ownerName: 'Иван Петров',
    ownerRole: 'Основатель SubGuard',
    ownerStory:
      'Иван 10 лет работал финансовым директором в технологических компаниях и видел, как теневые подписки и лишние лицензии сжирают бюджеты. SubGuard он запустил, чтобы дать финдиректорам и IT прозрачность и рычаги экономии без лишних интеграций.',
    ownerPhotoUrl: '/images/founder.jpg',
    testimonialsTitle: 'Отзывы клиентов',
    testimonials: [
      {
        name: 'Мария Крылова',
        role: 'Финансовый директор, eCommerce',
        text: '“За 6 недель сократили SaaS-расходы на 24%. Наконец-то видим все подписки и можем спорить с вендорами на цифрах.”',
        photoUrl: '/photo_5337109834882551900_y.jpg',
      },
      {
        name: 'Алексей Горин',
        role: 'IT-менеджер, аутсорс',
        text: '“Автообнаружение по картам закрыло теневые покупки. Оффбординг в один клик — нет “зомби” лицензий.”',
        photoUrl: '/images/review2.jpg',
      },
      {
        name: 'Елена Руднева',
        role: 'Финконтролер, производство',
        text: '“Дашборды по отделам и планы на переговоры с поставщиками — экономия и порядок без интеграционного ада.”',
        photoUrl: '/images/review3.jpg',
      },
    ],
  },
  en: {
    heroTitle: 'SubGuard — SaaS spend and subscription control',
    heroSubtitle:
      'One command center to find, manage, and optimize every subscription. Cut spend by up to 30% without spreadsheet chaos.',
    ctaPrimary: 'Request a demo',
    ctaSecondary: 'Download capability overview',
    aboutTitle: 'About',
    aboutText:
      'We help Finance and IT see every subscription, eliminate shadow spend, and automate offboarding.',
    productTitle: 'What we do',
    productPoints: [
      'Zero-integration discovery via cards/domains',
      'Spend and license utilization dashboards by department',
      'Renewal alerts and one-click offboarding',
    ],
    benefitsTitle: 'Why us',
    benefits: [
      'Up to 30% SaaS savings in weeks',
      'Transparency and control for Finance & IT',
      'Security-first: read-only posture, audit trails',
    ],
    casesTitle: 'Case studies',
    cases: [
      'Telecom, 400+ staff — 27% SaaS reduction in 60 days',
      'IT services — 100% offboarding coverage, zero zombie seats',
    ],
    ctaBlockTitle: 'Ready to regain control?',
    ctaBlockText: 'Get a tailored demo and savings plan.',
    contactEmail: 'sales@subguard.com',
    ownerTitle: 'Founder',
    ownerName: 'Ivan Petrov',
    ownerRole: 'Founder, SubGuard',
    ownerStory:
      'Ivan spent 10 years as a finance leader in tech, watching shadow IT and idle licenses drain budgets. He launched SubGuard to give Finance and IT instant visibility and negotiation power without heavy integrations.',
    ownerPhotoUrl: '/images/founder.jpg',
    testimonialsTitle: 'Customer stories',
    testimonials: [
      {
        name: 'Maria Krylova',
        role: 'CFO, eCommerce',
        text: '"Cut SaaS waste by 24% in 6 weeks. Full visibility and hard numbers for vendor talks."',
        photoUrl: '/images/review1.jpg',
      },
      {
        name: 'Alexey Gorin',
        role: 'IT Manager, outsourcing',
        text: '"Card-based auto-discovery stopped shadow spend. One-click offboarding — no zombie seats."',
        photoUrl: '/images/review2.jpg',
      },
      {
        name: 'Elena Rudneva',
        role: 'Finance Controller, manufacturing',
        text: '"Dept-level dashboards and negotiation briefs — savings without integration pain."',
        photoUrl: '/images/review3.jpg',
      },
    ],
  },
} as const;

const CompanyLanding: React.FC<{ lang?: Lang }> = ({ lang = 'ru' }) => {
  const t = content[lang];
  const [photoFailed, setPhotoFailed] = useState(false);
  const [testimonialFallback, setTestimonialFallback] = useState<Record<string, boolean>>({});
  const [rating, setRating] = useState<number>(0);
  const [alertVisible, setAlertVisible] = useState(false);
  const [tab, setTab] = useState<'main' | 'founders'>('main');
  const [hoveredFounder, setHoveredFounder] = useState<FounderId>('vladimir');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const ALERT_IMAGE_URL = '/d800553d6c6c168b2dd00f839163024b.jpg'; // положите вашу картинку сюда
  const ALERT_AUDIO_URL = '/scream55.mp3'; // положите файл в public/
  const ALERT_INTERVAL_MS = 60000; // интервал показа в мс
  useEffect(() => {
    if (rating === 5 && typeof window !== 'undefined') {
      window.location.href =
        'https://vkusnoitochka.ru/vkusniy-calendar?utm_source=yandex_direct&utm_medium=cpc&utm_campaign=mcd-dig-25-0012-vit-brand-desktop-vkusniy-calendar-2025-ys-157835&utm_content=ch_yandex_direct%7Ccid_704904299%7Cgid_5677557066%7Cad_17411698600%7Cph_56005674566%7Ccrt_0%7Cpst_premium%7Cps_1%7Csrct_search%7Csrc_none%7Cdevt_desktop%7Cret_56005674566%7Cgeo_2%7Ccf_0%7Cint_%7Ctgt_56005674566%7Cadd_no%7Cmrlid_26153%7Cdop_&utm_term=%D0%B2%D0%BA%D1%83%D1%81%D0%BD%D0%BE%20%D0%B8%20%D1%82%D0%BE%D1%87%D0%BA%D0%B0&etext=2202.JDAdzFkIVFtF3TsIXUQAtrM7n0Jw1Lrpf6uEswiKyShvZmhiaHd4enBmaGNrdXl5.3c2b7edf3584d4a15c9ddbb537901fa6400d0b6c&yclid=4176390883030597631';
    }
  }, [rating]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const id = window.setInterval(() => {
      setAlertVisible(true);
      requestAnimationFrame(() => {
        audioRef.current?.play().catch(() => {
          // autoplay может быть заблокирован — игнорируем
        });
      });
    }, ALERT_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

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
      { threshold: 0.2 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tabButton} ${tab === 'main' ? styles.tabActive : ''}`}
          onClick={() => setTab('main')}
        >
          Вся информация
        </button>
        <button
          type="button"
          className={`${styles.tabButton} ${tab === 'founders' ? styles.tabActive : ''}`}
          onClick={() => setTab('founders')}
        >
          О владельцах
        </button>
      </div>

      {tab === 'main' && (
        <>
      <header className={`${styles.hero} ${styles.fadeIn}`} data-animate="on-scroll">
        <div className={styles.heroText}>
          <p className={styles.badge}>SubGuard</p>
          <h1>{t.heroTitle}</h1>
          <p className={styles.subtitle}>{t.heroSubtitle}</p>
          <div className={styles.ctaRow}>
            <button className={styles.primary}>{t.ctaPrimary}</button>
            <button className={styles.secondary}>{t.ctaSecondary}</button>
          </div>
        </div>
        <div className={styles.heroCard}>
          <p className={styles.heroCardTitle}>Снижение расходов</p>
          <p className={styles.heroCardValue}>до 30%</p>
          <p className={styles.heroCardNote}>без сложных интеграций</p>
        </div>
      </header>

      <section className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
        <h2>{t.aboutTitle}</h2>
        <p className={styles.lead}>{t.aboutText}</p>
      </section>

      <section className={`${styles.sectionGrid} ${styles.fadeIn}`} data-animate="on-scroll">
        <div>
          <h3>{t.productTitle}</h3>
          <ul className={styles.list}>
            {t.productPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t.benefitsTitle}</h3>
          <ul className={styles.list}>
            {t.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
        <h3>{t.casesTitle}</h3>
        <div className={styles.cards}>
          {t.cases.map((item) => (
            <div key={item} className={styles.card}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
        <h3>Наш город</h3>
        <div className={styles.cityBlock}>
          <img
            className={styles.cityImage}
            src="/600011894246b0.jpeg"
            alt="Наш город"
            loading="lazy"
          />
          <div className={styles.story}>
            <p className={styles.storyTitle}>
              История создателей SubGuard: Владимир и Артемий (21 год)
            </p>
            <ul className={styles.storyList}>
              <li>
                <strong>Владимир Дун (CEO):</strong> сын мигрантов, с 14 лет самозанятый
                (ремонт, настройка, курсовые). В 19 сделал систему учёта подписок для
                кофеен за 50к — клиент продолжал терять 30к/мес из-за “забытых” аккаунтов.
                Упрямый прагматик: «Если проблему можно измерить в деньгах — она уже
                наполовину решена».
              </li>
              <li>
                <strong>Артемий (CTO):</strong> вундеркинд, призёр всероса, ушёл из Бауманки.
                Репетитором находил “подписочные дыры” у семей: подростки и родители
                теряли десятки тысяч на скрытых списаниях. Перфекционист: «Если интерфейс
                требует инструкции — это плохой интерфейс».
              </li>
              <li>
                <strong>Как встретились (2023, чат “Технолохи”):</strong> спор о сроках и цене
                (“Сделаю за неделю, но за 50к и 10%”). Не сломалось.
              </li>
              <li>
                <strong>Первый клиент:</strong> сеть пиццерий, 15 точек. За 72 часа — сбор счетов
                из почты, “красные кнопки” отмены, Telegram-бот. Нашли “зомби” подписки на 18к/мес.
                Закрыли сделку на 500к сразу.
              </li>
              <li>
                <strong>Кризис 2023:</strong> утечка тестовой базы (100 пользователей). Обзвоны,
                возвраты, аудит этичным хакером, публичный пост “Нас взломали. Вот что исправили”.
                Потеряли 30%, оставшиеся стали фанатами.
              </li>
              <li>
                <strong>Бабуля Таня:</strong> режим “Для бабули” — голосовой ввод, фото квитанции,
                автозвонок робота. Принцип: “Если работает для бабули — сработает для всех”.
              </li>
              <li>
                <strong>Первый миллион (2024):</strong> региональный банк, 200к клиентов, white-label
                по 70 ₽/польз/мес. Аванс 5 млн: Владимир снял квартиру и купил маме стиралку,
                Артемий — сервер за 400к, остальное в компанию.
              </li>
              <li>
                <strong>Правило:</strong> “День бабули” каждую пятницу; девиз: «Мы не управляем
                подписками. Мы возвращаем людям контроль».
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
        <h3>{t.testimonialsTitle}</h3>
        <div className={styles.testimonials}>
          {t.testimonials.map((rev) => {
            const failed = testimonialFallback[rev.name];
            return (
              <div key={rev.name} className={styles.testimonialCard}>
                {failed ? (
                  <div className={styles.testimonialAvatarFallback}>{rev.name[0]}</div>
                ) : (
                  <img
                    className={styles.testimonialAvatar}
                    src={rev.photoUrl}
                    alt={rev.name}
                    loading="lazy"
                    onError={() =>
                      setTestimonialFallback((prev) => ({ ...prev, [rev.name]: true }))
                    }
                  />
                )}
                <div>
                  <p className={styles.testimonialName}>{rev.name}</p>
                  <p className={styles.testimonialRole}>{rev.role}</p>
                  <p className={styles.testimonialText}>{rev.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
        <h3>Оцените проект</h3>
        <div className={styles.ratingRow}>
          <div className={styles.ratingStars} role="group" aria-label="Оценка 1-5">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                className={`${styles.star} ${rating >= value ? styles.starActive : ''}`}
                onClick={() => setRating(value)}
                aria-pressed={rating === value}
                aria-label={`${value} из 5`}
              >
                ★
              </button>
            ))}
          </div>
          <p className={styles.ratingValue}>
            Ваша оценка: {rating > 0 ? `${rating}/5` : '—'}
          </p>
        </div>
        {rating > 0 && rating < 5 && (
          <p className={styles.ratingPrompt}>Быстро поставь больше</p>
        )}
      </section>

      <section className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
        <h3>{t.ownerTitle}</h3>
        <div className={styles.ownerBlock}>
          {photoFailed ? (
            <div className={styles.ownerPhotoFallback}>{t.ownerName[0]}</div>
          ) : (
            <img
              className={styles.ownerPhoto}
              src={t.ownerPhotoUrl}
              alt={t.ownerName}
              loading="lazy"
              onError={() => setPhotoFailed(true)}
            />
          )}
          <div>
            <p className={styles.ownerName}>{t.ownerName}</p>
            <p className={styles.ownerRole}>{t.ownerRole}</p>
            <p className={styles.lead}>{t.ownerStory}</p>
          </div>
        </div>
      </section>

      <section className={`${styles.ctaBlock} ${styles.fadeIn}`} data-animate="on-scroll">
        <div>
          <h3>{t.ctaBlockTitle}</h3>
          <p>{t.ctaBlockText}</p>
          <div className={styles.ctaRow}>
            <button className={styles.primary}>{t.ctaPrimary}</button>
            <button className={styles.secondary}>{t.ctaSecondary}</button>
            <button
              type="button"
              className={styles.buyButton}
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.href = '/payment';
                }
              }}
            >
              Купить программу
            </button>
          </div>
          <p className={styles.contact}>Напишите нам: {t.contactEmail}</p>
        </div>
      </section>
        </>
      )}

      {tab === 'founders' && (
        <div className={`${styles.section} ${styles.fadeIn}`} data-animate="on-scroll">
          <h2>Создатели</h2>
          <div className={styles.founderTabs}>
            <button
              type="button"
              className={`${styles.founderPill} ${
                hoveredFounder === 'vladimir' ? styles.founderPillActive : ''
              }`}
              onMouseEnter={() => setHoveredFounder('vladimir')}
              onFocus={() => setHoveredFounder('vladimir')}
            >
              Владимир
            </button>
            <button
              type="button"
              className={`${styles.founderPill} ${
                hoveredFounder === 'artemiy' ? styles.founderPillActive : ''
              }`}
              onMouseEnter={() => setHoveredFounder('artemiy')}
              onFocus={() => setHoveredFounder('artemiy')}
            >
              Артемий
            </button>
          </div>

          <div className={styles.founderPanel}>
            <div className={styles.founderInfo}>
              <p className={styles.name}>
                {hoveredFounder === 'artemiy' ? 'Артемий' : 'Владимир Дун'}
              </p>
              <p className={styles.role}>
                {hoveredFounder === 'artemiy' ? 'CTO, 21 год' : 'CEO, 21 год'}
              </p>
              <ul className={styles.storyList}>
                {hoveredFounder === 'artemiy' ? (
                  <>
                    <li>Вундеркинд, призёр всероса, ушёл из Бауманки из-за устаревшей программы.</li>
                    <li>Как репетитор находил “подписочные дыры” у семей: дети и родители теряли десятки тысяч.</li>
                    <li>Перфекционист: «Если интерфейс требует инструкции — это плохой интерфейс».</li>
                  </>
                ) : (
                  <>
                    <li>Сын мигрантов, с 14 лет самозанятый: ремонт техники, настройка ПК, курсовые.</li>
                    <li>В 19 сделал учёт подписок для сети кофеен за 50к; клиент продолжал терять 30к/мес из-за “забытых” аккаунтов.</li>
                    <li>Упрямый прагматик: «Если проблему можно измерить в деньгах — она уже наполовину решена».</li>
                  </>
                )}
              </ul>
            </div>
            <div
              className={`${styles.founderPhotoWrap} ${styles.photoDriveIn}`}
            >
              <img
                src={
                  hoveredFounder === 'artemiy'
                    ? '/photo_5316613426312318054_x.jpg'
                    : '/photo_5337109834882551898_x.jpg'
                }
                alt={hoveredFounder === 'artemiy' ? 'Артемий' : 'Владимир Дун'}
                className={styles.founderPhoto}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}

      {alertVisible && (
        <div className={styles.alertOverlay} role="dialog" aria-label="Alert image">
          <div className={styles.alertCard}>
            <img className={styles.alertImage} src={ALERT_IMAGE_URL} alt="Alert" />
            <button
              type="button"
              className={styles.alertClose}
              onClick={() => setAlertVisible(false)}
              aria-label="Закрыть"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <audio ref={audioRef} src={ALERT_AUDIO_URL} preload="auto" />
    </div>
  );
};

export default CompanyLanding;

