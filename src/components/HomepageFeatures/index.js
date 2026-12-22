import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";

const FeatureList = [
  {
    title: "我是谁？",
    Svg: require("@site/static/img/hero-1.svg").default,
    description: (
      <p>
        我是 mcenahle，喜欢代码生活，更喜欢开源软件，例如 Blender。我的电脑上的
        VS Code 发出的提交都会使用 SSH 密钥对 Git 提交进行签名。
      </p>
    ),
  },
  {
    title: "建模、设计和代码的结合",
    Svg: require("@site/static/img/hero-2.svg").default,
    description: (
      <p>
        建模和设计：Blender、Photoshop、Illustrator；影视：Premiere Pro、After
        Effects；代码：GitHub、Html、Css、JavaScript、Python、Markdown、pnpm。
      </p>
    ),
  },
  {
    title: "我的 vibe coding 思想",
    Svg: require("@site/static/img/hero-3.svg").default,
    description: (
      <p>
        计算机代码应该绝大部分由人编写并运行。AI
        可以参与到项目之中，但归根到底还得是人的项目，而不是 AI 的项目。
      </p>
    ),
  },
  {
    title: "最爱的计算机——网页前端和 Windows",
    Svg: require("@site/static/img/hero-4.svg").default,
    description: (
      <p>
        网站建设：Cloudflare；操作系统和软件：Windows、VS Code。但 Windows 是
        <span class="emphasis">不得不用</span>，Linux 不怎么支持 .exe，macOS
        又处处控制用户。并且微软又天天在 Minecraft
        里面整活，本人已于2026年12月10日转移至泰拉瑞亚，并已开始新生存存档的游玩和反编译研究。
      </p>
    ),
  },
];

function Feature({ Svg, title, description }) {
  return (
    <div className={clsx("col col--6")}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
