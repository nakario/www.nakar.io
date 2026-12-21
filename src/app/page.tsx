import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCode, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PixelPhotoFrame, PixelSpeechBubble } from "@/components/PixelFrames";
import styles from "./page.module.css";

const specialties = [
  "自然言語処理 / 音声認識 / OCR / LLM開発",
  "機械学習モデルの本番運用・高速化",
  "実データの可視化・分析",
  "レガシーシステムの改善・モダナイゼーション",
  "難解プログラミング言語設計",
];

const career: { year: string; organization: string; work?: string }[] = [
  {
    year: "2018–2019",
    organization: "yodayoda, Inc.",
    work: "iOSアプリ・サーバ開発。PjMとしてエンジニアリングチームをリード",
  },
  {
    year: "2018, 2019–2021",
    organization: "京都大学 黒橋研究室",
    work: "RAGを用いた日英翻訳モデルの改善を研究（修士卒）",
  },
  {
    year: "2021–2025",
    organization: "LINE Corp. → LINE WORKS Corp.",
    work: "音声認識モデルの運用改善、OCRモデルの研究開発、LLMを用いたアプリケーション開発など",
  },
  {
    year: "2025–現在",
    organization: "Gen-AX株式会社",
    work: "音声対話AIの研究開発",
  },
];

const posts = [
  {
    title: "カッコつけないPythonプログラミング 〜()[]{}禁止Python〜",
    link: "https://qiita.com/nakario/items/2d8a163206c06785307c",
    date: "2025-12-16",
  },
  {
    title: "ISUCON13、久々の現地参加してきました（百万円ドリブン：11位）",
    link: "https://nakario.hateblo.jp/entry/2023/12/04/002631",
    date: "2023-12-04",
  },
  {
    title: "ISUCON12予選突破できず無念",
    link: "https://nakario.hateblo.jp/entry/2022/07/31/162601",
    date: "2022-07-31",
  },
  {
    title: "ISUCON11-priorやってみた",
    link: "https://nakario.hateblo.jp/entry/2021/08/11/004103",
    date: "2021-08-11",
  },
  {
    title: "ISUCON10本戦5位でした＆感想戦88000点",
    link: "https://nakario.hateblo.jp/entry/2020/10/13/205802",
    date: "2020-10-13",
  },
  {
    title: "実力を発揮できたと感じるISUCON10予選(百万円ドリブン:21位)",
    link: "https://nakario.hateblo.jp/entry/2020/09/13/120707",
    date: "2020-09-13",
  },
  {
    title: "LSPから派生したLanguage Server Index Formatとは何か",
    link: "https://qiita.com/nakario/items/2a73065a1bc1540c1f00",
    date: "2020-04-01",
  },
  {
    title: "Go Modules時代の静的解析",
    link: "https://qiita.com/nakario/items/737177a9472d7ac9c2fd",
    date: "2019-12-04",
  },
  {
    title: "学生枠、今までありがとう #ISUCON9",
    link: "https://nakario.hateblo.jp/entry/2019/09/09/231122",
    date: "2019-09-09",
  },
  {
    title: "isucon8本戦に参加してきた",
    link: "https://nakario.hateblo.jp/entry/2018/10/27/232731",
    date: "2018-10-27",
  },
  {
    title: ".ioドメイン2017年のまとめ",
    link: "https://qiita.com/nakario/items/e157c8d80eb0b3c2ff58",
    date: "2018-01-05",
  },
  {
    title:
      "ISUCON7本戦に学生枠で参加してきた & こうしていれば優勝できたかもしれない方法",
    link: "https://nakario.hateblo.jp/entry/2017/12/10/003006",
    date: "2017-12-10",
  },
];

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className={styles.sectionHeading}>
      <span className={styles.bulletDot} aria-hidden="true" />
      <span>{children}</span>
    </h3>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <div className={styles.profileGrid}>
          <aside className={styles.leftColumn}>
            <PixelSpeechBubble className={styles.bubbleWrap}>
              <h1 className={styles.nameHeading}>nakario</h1>
            </PixelSpeechBubble>

            <PixelPhotoFrame
              src="./avatar.png"
              alt="nakarioのアバター画像"
              className={styles.avatarWrap}
            />

            <nav className={styles.linksNav} aria-label="外部リンク">
              <a
                id="link-github"
                href="https://github.com/nakario"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkItem}
              >
                <span className={styles.linkIcon} aria-hidden="true">
                  <FontAwesomeIcon icon={faGithub} />
                </span>
                <span>github.com/nakario</span>
              </a>
              <a
                id="link-email"
                href="mailto:nakario.jp@gmail.com"
                className={styles.linkItem}
              >
                <span className={styles.linkIcon} aria-hidden="true">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <span>nakario.jp@gmail.com</span>
              </a>
              <a
                id="link-opelang"
                href="https://nakario.github.io/opelang/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkItem}
              >
                <span className={styles.linkIcon} aria-hidden="true">
                  <FontAwesomeIcon icon={faCode} />
                </span>
                <span>Opelang</span>
              </a>
            </nav>
          </aside>

          <div className={styles.rightColumn}>
            <h2 className={styles.roleTitle}>
              <span className={styles.rolePart}>リサーチエンジニア</span>{" "}
              <span className={styles.rolePart}>/ プログラマー</span>
            </h2>

            <section className={styles.section} aria-labelledby="heading-specialties">
              <SectionHeading id="heading-specialties">専門</SectionHeading>
              <ul className={styles.plainList}>
                {specialties.map((item) => (
                  <li key={item} className={styles.plainListItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.section} aria-labelledby="heading-awards">
              <SectionHeading id="heading-awards">受賞</SectionHeading>
              <ul className={styles.plainList}>
                <li className={styles.plainListItem}>
                  <div className={styles.awardGroup}>
                    <div>
                      <a
                        id="link-contest"
                        href="https://yhara.github.io/nandoku/index_ja.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.inlineLink}
                      >
                        2026年 難読プログラミング言語デザインコンテスト優勝
                      </a>
                    </div>
                    <div className={styles.awardSub}>
                      (
                      <a
                        id="link-award-opelang"
                        href="https://nakario.github.io/opelang/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.inlineLink}
                      >
                        Opelang
                      </a>
                      )
                    </div>
                  </div>
                </li>
              </ul>
            </section>

            <hr className={styles.divider} />

            <section className={styles.section} aria-labelledby="heading-career">
              <SectionHeading id="heading-career">経歴</SectionHeading>
              <ul className={styles.circleList}>
                {career.map((item) => (
                  <li key={item.year} className={styles.circleListItem}>
                    <span className={styles.circleMarker} aria-hidden="true">
                      ○
                    </span>
                    <div className={styles.careerBody}>
                      <div className={styles.careerHeader}>
                        <span className={styles.careerYear}>{item.year}</span>
                        <span className={styles.careerOrg}>{item.organization}</span>
                      </div>
                      {item.work ? (
                        <span className={styles.careerWork}>{item.work}</span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.section} aria-labelledby="heading-posts">
              <SectionHeading id="heading-posts">記事</SectionHeading>
              <ul className={styles.circleList}>
                {posts.map((post) => (
                  <li key={post.link} className={styles.circleListItem}>
                    <span className={styles.circleMarker} aria-hidden="true">
                      ○
                    </span>
                    <div className={styles.postLine}>
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.inlineLink}
                      >
                        {post.title}
                      </a>
                      <span className={styles.postDate}>({post.date})</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>© 2026 nakario</footer>
    </div>
  );
}
