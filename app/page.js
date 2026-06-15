import ThemeToggle from './ThemeToggle'
import links, { avatarImage } from './links'
import styles from './page.module.css'

export default function Page() {
  return (
    <main className={styles.main}>
      <ThemeToggle />

      <div className={styles.avatarWrap}>
        <div className={styles.avatar}>
          {avatarImage
            ? <img src={avatarImage} alt="Alex Johnson" className={styles.avatarImg} />
            : 'AJ'
          }
        </div>
      </div>
      <h1 className={styles.name}>Alex Johnson</h1>
      <p className={styles.tagline}>CS Student · AWS Builder · New Delhi</p>
      <p className={styles.bio}>
        Final year CS student passionate about cloud infrastructure and building things
        for the web. Currently part of the AWS Student Builder Group and always up
        for a good hackathon.
      </p>

      <div className={styles.links}>
        {links.map(({ icon: Icon, label, href, description }) => (
          <a key={label} href={href} className={styles.link}>
            <span className={styles.linkLeft}>
              <Icon className={styles.linkIcon} />
              <span className={styles.linkLabel}>{label}</span>
            </span>
            <span className={styles.linkDesc}>{description}</span>
          </a>
        ))}
      </div>

      <p className={styles.footer}>© 2026 Alex Johnson</p>
    </main>
  )
}
