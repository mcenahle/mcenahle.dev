import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";

import Heading from "@theme/Heading";
import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons} class="hero-buttons">
          <Link className="button button--primary button--lg" to="/my/">
            查看我的个人介绍页
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/my-vibe-coding/"
          >
            我的 vibe coding 思想
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`首页`}
      description="Description will go into a meta tag in <head />"
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <div
          class="container"
          style={{
            marginBottom: "60px",
          }}
        >
          <h2>持续进行的行动——静态化</h2>
          <p>
            从2026年4月4日以来，为了便于运行，我开始了 GitHub
            的长期使用，并顺带学会了
            Git。如今，即使是静态网页，也可以做到便于维护，同时保持不错的视觉效果。
          </p>
          <a
            class="button button--primary button--lg"
            href="/staticization/"
            style={{ marginBottom: "var(--ifm-paragraph-margin-bottom)" }}
          >
            了解我的静态化概要
          </a>
          <h2>购买 mcenahle.dev 前，我试图制定过达成购买时间的要求！</h2>
          <p>
            当时我给自己定了一个挺有意思的购买 <code>.dev</code>{" "}
            的解锁条件——三个事件，完成两个就可以买。其中为：
          </p>
          <ol>
            <li>MC 生存里设计出（创造模式验证也算）村民全自动农作物农场；</li>
            <li>7 月 20 日某项医疗事件结束；</li>
            <li>完成一个 JavaScript 网页。</li>
          </ol>
          <p>后期完成了第一、第三项。第二项当时未完成。</p>
          <p>
            此 JavaScript 网页的链接为：
            <a href="/html/%E8%8E%B7%E5%BE%97-dev-%E5%89%8D%E6%9C%80%E5%90%8E%E4%B8%80%E9%9A%BE/">
              链接
            </a>
          </p>
        </div>
      </main>
    </Layout>
  );
}
