import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {contactMirror} from '@/content/images';
import {getAddressParts, getBookingUrl, salon} from '@/content/salon';
import {sectionIds} from '@/lib/site';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight, Clock} from '@/components/ui/Icons';
import {MaskReveal, Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import styles from './Contact.module.css';

/**
 * Contact — the dark closing chapter: serene headline + inline booking action,
 * unobstructed arch photography, and an architectural hairline contact ledger.
 */
export default async function Contact() {
	const locale = await getLocale();
	const t = await getTranslations('contact');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const address = getAddressParts(locale);
	const bookingUrl = getBookingUrl(locale);

	return (
		<section
			id={sectionIds.contacts}
			className={`section section--dark ${styles.section}`}
			data-theme="dark"
			aria-labelledby="contacts-title"
		>
			<span className={styles.glow} aria-hidden="true" />
			<div className="container">
				<div className={styles.stage}>
					<div className={styles.intro}>
						<Reveal>
							<SectionHeading
								light
								index="08"
								label={t('label')}
								title={t('title')}
								lead={t('lead')}
								id="contacts-title"
							/>
						</Reveal>

						<Reveal delay={90} className={styles.bookingBlock}>
							<p className={styles.bookingText}>{t('bookingText')}</p>
							<div className={styles.bookingActions}>
								<Button
									href={bookingUrl}
									variant="on-dark"
									size="lg"
									external
									arrow
								>
									{t('cta')}
									<span className="visually-hidden">
										{'\u00a0'}
										{tA11y('external')}
									</span>
								</Button>
							</div>
							<p className={styles.bookingNote}>
								<Clock width={14} height={14} aria-hidden="true" />
								<span>{tCommon('hoursShort')}</span>
							</p>
						</Reveal>
					</div>

					<div className={styles.mediaCol}>
						<p className={styles.caption}>
							{address.street} · {address.city}
						</p>

						<div className={styles.figure}>
							<MaskReveal className={styles.arch}>
								<div
									className={`image-frame image-frame--arch ${styles.archFrame}`}
								>
									<Image
										src={contactMirror.src}
										alt={t('photoAlt')}
										fill
										sizes="(min-width: 960px) 36vw, (min-width: 640px) 72vw, 90vw"
										style={{objectPosition: '60% 50%'}}
									/>
									<span className="image-tint" aria-hidden="true" />
								</div>
							</MaskReveal>
						</div>
					</div>
				</div>

				<div className={styles.facts}>
					<Reveal className={styles.fact}>
						<h3 className={styles.factLabel}>{t('addressLabel')}</h3>
						<p className={styles.factValue}>
							{address.street}
							<br />
							{address.city}, {address.country}
						</p>
						<a
							className={`link-arrow ${styles.factLink}`}
							href={salon.mapUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('map')}
							<ArrowUpRight width={15} height={15} aria-hidden="true" />
							<span className="visually-hidden">{tA11y('external')}</span>
						</a>
					</Reveal>

					<Reveal className={styles.fact} delay={70}>
						<h3 className={styles.factLabel}>{t('phoneLabel')}</h3>
						<a className={styles.phone} href={salon.phoneHref}>
							{tCommon('phone')}
						</a>
						<hr className={styles.factDivider} />
						<h3 className={styles.factLabel}>{t('instagramLabel')}</h3>
						<a
							className={styles.social}
							href={salon.instagram}
							target="_blank"
							rel="noopener noreferrer"
						>
							{salon.instagramHandle}
							<ArrowUpRight width={14} height={14} aria-hidden="true" />
							<span className="visually-hidden">{tA11y('external')}</span>
						</a>
					</Reveal>

					<Reveal className={styles.hoursCard} delay={140}>
						<h3 className={styles.factLabel}>{t('hoursLabel')}</h3>
						<ul className={styles.week}>
							{salon.hours.map((entry) => {
								const closed = entry.open === null || entry.close === null;
								return (
									<li key={entry.day} className={styles.day}>
										<span className={styles.dayName}>
											{tCommon(`days.${entry.day}`)}
										</span>
										<span className={styles.dayTime} data-closed={closed}>
											{closed
												? tCommon('closed')
												: `${entry.open}\u2013${entry.close}`}
										</span>
									</li>
								);
							})}
						</ul>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
