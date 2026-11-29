import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { IProfile } from '../../payload/types';
import { assetSrc } from '../lib/format';
import { DOMAIN_LINE, LOMIN_PRODUCT_HREF, NOW_FACTS } from '../lib/career';
import { CompanyName } from './CompanyName';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

function emphasizeLomin(line: string) {
  const marker = 'Lomin';
  const index = line.indexOf(marker);
  if (index === -1) {
    return line;
  }

  return (
    <>
      {line.slice(0, index)}
      <CompanyName
        title={marker}
        href={LOMIN_PRODUCT_HREF}
        className="font-semibold text-zinc-100"
      />
      {line.slice(index + marker.length)}
    </>
  );
}

export function Hero({
  profile,
  totalLabel,
  skills,
  currentCompanyHref,
}: {
  profile: IProfile.Payload;
  totalLabel: string;
  skills: string[];
  currentCompanyHref?: string;
}) {
  const router = useRouter();
  return (
    <section id="intro" className="relative overflow-hidden site-grid">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[4%] top-10 z-0 h-36 w-36 bg-ember-500"
        animate={{ x: 22, y: -18, rotate: 10 }}
        transition={{ duration: 4.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        style={{ boxShadow: '0 0 120px rgba(255,77,0,0.45)', willChange: 'transform' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-44 z-0 h-16 w-16 border border-white/20 bg-white/5"
        animate={{ rotate: -12, x: ['0%', '-30%'] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'mirror' }}
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-[1.3fr_0.7fr] md:gap-12 md:py-20">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p
            variants={item}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-ember-400"
          >
            {profile.role}
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl"
          >
            {profile.name.title}
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-xl leading-relaxed text-zinc-100 md:text-2xl"
          >
            {profile.headline}
          </motion.p>
          {profile.summary ? (
            <motion.p variants={item} className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              {profile.summary}
            </motion.p>
          ) : null}
          <motion.p
            variants={item}
            className="mt-6 font-mono text-xs tracking-[0.12em] text-zinc-500"
          >
            {totalLabel} · {DOMAIN_LINE}
          </motion.p>
          <motion.div variants={item} className="mt-4 flex flex-wrap gap-1.5">
            {skills.map((tag) => (
              <span
                key={tag}
                className="border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </motion.div>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            {profile.contact.map((contact) => {
              const label = contact.title || contact.link || '';
              if (!contact.link && !contact.title) {
                return null;
              }
              return contact.link ? (
                <a
                  key={label}
                  href={contact.link}
                  className="chip-frame inline-flex items-center gap-2 px-4 py-2.5 text-sm text-zinc-300"
                >
                  <FontAwesomeIcon icon={contact.icon} />
                  <span>{label.replace('https://github.com/', 'github/')}</span>
                </a>
              ) : (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-sm text-zinc-300"
                >
                  <FontAwesomeIcon icon={contact.icon} />
                  {label}
                </span>
              );
            })}
            <Link
              href={{ pathname: '/resume', query: router.query }}
              className="chip-frame inline-flex items-center gap-2 px-4 py-2.5 text-sm text-zinc-300"
            >
              <FontAwesomeIcon icon={faFileAlt} />
              <span>이력서</span>
            </Link>
          </motion.div>
        </motion.div>
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="card-frame relative z-10 grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4 bg-ink-800/80 p-4 md:block md:p-5"
        >
          <img
            src={assetSrc(profile.image)}
            alt={profile.name.title}
            width={176}
            height={176}
            className="block h-20 w-16 object-cover object-top ring-1 ring-white/10 md:mx-auto md:mb-5 md:h-44 md:w-44"
          />
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">Now</p>
            <p className="mt-2 text-lg font-semibold">
              <CompanyName
                title="로민"
                href={currentCompanyHref}
                className="font-bold text-white"
              />
              {' · Backend Chapter'}
            </p>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-400 md:mt-4">
              {NOW_FACTS.map((line, index) => (
                <li key={line} className={index > 0 ? 'hidden md:list-item' : undefined}>
                  {emphasizeLomin(line)}
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
