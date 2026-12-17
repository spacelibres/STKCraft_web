import type languages from "./languages.json";
import zhTW from "./locales/zh-TW.json";
import ko from "./locales/ko.json";
import es from "./locales/es.json";
import de from "./locales/de.json";
import it from "./locales/it.json";
import pt from "./locales/pt.json";
import ru from "./locales/ru.json";
import ar from "./locales/ar.json";
import fa from "./locales/fa.json";
import he from "./locales/he.json";
import hi from "./locales/hi.json";
import id from "./locales/id.json";
import nl from "./locales/nl.json";
import pl from "./locales/pl.json";
import th from "./locales/th.json";
import tr from "./locales/tr.json";
import uk from "./locales/uk.json";
import vi from "./locales/vi.json";
import { ja } from "./locales/ja";
import { fr } from "./locales/fr";
export const en = {
  meta: {
    title: "STKCraft — Space mission analysis, in the open",
    description:
      "STKCraft is open-source space mission analysis. Build a scenario of satellites, ground stations, sensors and targets, propagate it, and see exactly when one can see another.",
    ogTitle: "STKCraft — Know when the sky opens.",
    ogDescription:
      "Open-source space mission analysis. Build the scenario, propagate the orbit, and read the access window.",
  },
  nav: {
    craft: "The craft",
    workspace: "Workspace",
    modules: "Modules",
    family: "spacelibre",
    principles: "Principles",
    status: "Status",
    start: "Get started",
    source: "GitHub",
    menu: "Open menu",
    close: "Close menu",
    primary: "Primary",
    sections: "Sections",
    skip: "Skip to content",
  },
  modules: {
    kicker: "Modules / Use the engines",
    meta: "Online workspace · Rust libraries",
    title: "From time to geometry.",
    lede: "Open GeoCalc in your browser, or build with the independent geometry and time modules. The workspace brings both engines into one view.",
    open: "Open GeoCalc",
    source: "View source",
    items: [
      {
        name: "STKCraft GeoCalc",
        kind: "Online workspace + geometry library",
        description: "Explore solar-system geometry, state vectors and event searches in an interactive workspace powered by local SPICE kernels. Includes time conversion and an API reference.",
        online: true,
        source: "https://github.com/spacelibres/STKCraft-Geocalc",
      },
      {
        name: "STKCraft-time",
        kind: "Time library · Integrated in GeoCalc",
        description: "UTC, TAI, TT, TDB/ET, GPS, UT1 and spacecraft clock tools in a reusable Rust module. Use its time workflows inside GeoCalc or integrate the library into your own application.",
        online: false,
        source: "https://github.com/spacelibres/STKCraft-time",
      },
    ],
  },
  header: {
    language: "Language",
    languageShort: "EN / 中",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    github: "GitHub",
  },
  hero: {
    eyebrow: "Space mission analysis · Open source",
    wordmark: "STKCRAFT",
    title: "Know when the sky opens.",
    lede: "STKCraft is open-source space mission analysis. Build a scenario of satellites, ground stations, sensors and targets; propagate it; then see exactly when one can see another — and for how long.",
    primary: "Explore the craft",
    secondary: "View source",
    meta: "Open source · Pure Rust · Early alpha · No subscription",
    by: "An open-source space mission analysis project by spacelibre.",
  },
  craft: {
    kicker: "01 / The craft",
    meta: "Mission analysis · Pure Rust",
    titleA: "Mission analysis,",
    titleB: "brought into the open.",
    lede: "STKCraft is a native, agent-drivable orbital analysis workspace. Build the scenario, propagate it, and ask the question that matters: who can see what, when, and for how long?",
    cards: [
      {
        index: "01",
        title: "Every pass, accounted for.",
        body: "Satellites, ground stations, sensors and targets in one scenario. Propagate them over a timeline. Read the access window, not just a count.",
      },
      {
        index: "02",
        title: "Correct before plausible.",
        body: "SGP4 against the official verification vectors. Time scales against SOFA. Access geometry against hand-computable cases. If it cannot be verified, it says so.",
      },
      {
        index: "03",
        title: "An engine, not a silo.",
        body: "Every action is a command. The menus, CLI, JSON control channel and MCP server dispatch the same ids, so an agent can do anything a person can.",
      },
    ],
  },
  workspace: {
    kicker: "02 / Mission workspace",
    meta: "One scenario · One timeline",
    title: "A mission you can see.",
    lede: "The scenario, the orbit and the answer in one workspace. Scrub the day, watch the geometry change, and read the pass — not a count of passes.",
    annotations: [
      { label: "Orbit and ground track", body: "Drag to rotate Earth. The solid line follows the ISS orbit and the dashed line traces its path on Earth." },
      { label: "Pass replay", body: "Choose a pass to jump to peak elevation. Press play to follow the changing range and elevation." },
      { label: "Simulated constellation", body: "Green links mark satellites in a 576-satellite model at least 10° above the local horizon." },
    ],
    console: {
      windowTitle: "STKCRAFT / Local passes",
      station: "Ground station",
      ip: "Approx. by IP",
      locating: "Locating station…",
      unavailable: "IP location unavailable. Enter coordinates.",
      latitude: "Latitude",
      longitude: "Longitude",
      apply: "Set station",
      cancel: "Cancel",
      tag: "Early alpha",
      scenarioTab: "Scenario",
      fleet: "Simulated LEO fleet",
      visible: "Visible satellites",
      peak: "Peak elevation",
      drag: "Drag to rotate",
      speed: "Playback speed",
      outside: "Outside mask",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      footprint: "Station footprint",
      scenario: "Scenario",
      layers: "Layers",
      groundTrack: "Ground track",
      accessCone: "Access cone",
      labels: "Labels",
      satellite: "ISS",
      satelliteMeta: "LEO · 420 km",

      accessWindows: "Access windows",
      status: "Status",
      elevation: "Elevation",
      range: "Range",
      inPass: "In pass",
      belowHorizon: "Below horizon",
      nextPass: "Next pass",
      illustrative: "Illustrative orbit · Not SGP4",
      orbit: "Orbit",
      stationKey: "Station",
      accessKey: "Access",
      utc: "UTC",
      day: "24H",
      play: "Play the scenario",
      pause: "Pause the scenario",
      timeLabel: "Time of day, UTC",
      windowLabel: "Pass",
      duration: "min",
      noWindows: "No access in this day",
      stageLabel:
        "Illustrative orthographic globe showing the ISS ground track, local ground station and access geometry.",
      reset: "Reset",
    },
  },
  family: {
    "kicker": "03 / spacelibre",
    "meta": "Open source · Shared knowledge",
    "title": "Space belongs to everyone.",
    "lede": "STKCraft is an open-source project of spacelibre. We build accessible tools for space mission analysis and share the source, methods and evidence.",
    "featuredNote": "A spacelibre project",
    "featuredName": "STKCraft",
    "featuredCategory": "Space mission analysis · Geometry · Time",
    "featuredStatus": "Open source",
    "apps": [
        {
            "name": "spacelibre",
            "category": "Open collaboration"
        }
    ],
    "seeAll": "Explore spacelibre",
    "note": "Explore our organization, contribute to the source, or use the independent geometry and time modules."
},
  principles: {
    kicker: "04 / Principles",
    meta: "Open engineering principles",
    titleA: "The same rules.",
    titleB: "A different sky.",
    lede: "Open methods, reproducible evidence and accessible tools guide our work.",
    items: [
      {
        index: "01",
        title: "Open source",
        body: "MIT or Apache-2.0. Read it, fork it, build on it. The source is the product, not a preview.",
      },
      {
        index: "02",
        title: "Correct before plausible",
        body: "A published reference behind every numerical layer. When a value cannot be verified, the answer is an error — never a guess.",
      },
      {
        index: "03",
        title: "Native, not wrapped",
        body: "Pure Rust, compiled to real desktop apps. No Electron, no web view, no browser inside the window.",
      },
      {
        index: "04",
        title: "Agent-native",
        body: "Every user action is a command. The CLI, JSON control channel and MCP server reach the same engine a person does.",
      },
      {
        index: "05",
        title: "Your scenario, your machine",
        body: "Local files. No telemetry, no licence server, no cloud round-trip between you and your work.",
      },
      {
        index: "06",
        title: "Everywhere",
        body: "macOS, Windows, Linux, FreeBSD and the browser via WebAssembly — one Rust codebase, no second-class platform.",
      },
    ],
  },
  status: {
    kicker: "05 / Status",
    meta: "Early alpha · Active development",
    titleA: "Built in the open.",
    titleB: "Shipped with evidence.",
    lede: "STKCraft is early, and this page says so. What exists is tested against published references; what does not exist is on the roadmap.",
    shippedTitle: "Shipped",
    nextTitle: "In progress",
    shipped: [
      "Typed time scales, leap seconds and two-part Julian dates",
      "SGP4 / SDP4 propagation against the AIAA verification vectors",
      "Reference frames and rotations against SOFA checks",
      "Satellite-to-station access geometry",
      "Scenario document, command registry and CLI",
      "3D viewport and native window",
      "Ephemerides, planets and moons from verified kernels",
      "MCP server, skills and a model surface",
      "Sensors, targets and access windows",
      "CCSDS and NAIF corpora, searchable offline",
    ],
    next: [
      "Target rendering on the globe",
      "The newest commands in the window",
      "Coverage analysis over a grid or polygon",
      "A timeline for multi-satellite scenarios",
      "Extension store and team scenarios",
    ],
    calloutTitle: "Installers are not published yet. The source is.",
    calloutBody:
      "Build STKCraft from source today, read the roadmap, or follow releases on GitHub. The first installers will appear there.",
    calloutLink: "Read the source",
    releasesLink: "Watch releases",
    evidence: ["MIT / Apache-2.0", "Pure Rust", "No telemetry", "macOS · Windows · Linux · Web"],
  },
  start: {
    kicker: "06 / Get started",
    meta: "Open source · Free",
    titleA: "Build it",
    titleB: "with us.",
    lede: "Explore the source, follow development and contribute with the spacelibre community.",
    github: "Star on GitHub",
    discord: "Join the GitHub Discussions",
    source: "Read the source",
    code: "git clone https://github.com/spacelibres/STKCraft.git\ncd STKCraft\ncargo run --release -p stkcraft",
    footnote: "Early alpha. Expect unfinished surfaces. The roadmap says what is next.",
  },
  footer: {
    blurb:
      "A spacelibre open-source project for space mission analysis. Built in Rust, free to use, with source you can inspect.",
    columns: [
      {
        title: "The craft",
        links: [
          { label: "What it is", href: "#craft" },
          { label: "Workspace", href: "#workspace" },
          { label: "Open GeoCalc", href: "https://geocalc.stkcraft.com/" },
          { label: "GeoCalc source", href: "https://github.com/spacelibres/STKCraft-Geocalc" },
          { label: "Time module", href: "https://github.com/spacelibres/STKCraft-time" },
          { label: "Principles", href: "#principles" },
          { label: "Status", href: "#status" },
        ],
      },
      {
        title: "spacelibre",
        links: [
          { label: "spacelibre", href: "https://github.com/spacelibres" },
          { label: "Open projects", href: "https://github.com/spacelibres" },
          { label: "GeoCalc", href: "https://github.com/spacelibres/STKCraft-Geocalc" },
          { label: "STKCraft-time", href: "https://github.com/spacelibres/STKCraft-time" },
          { label: "Visual identity", href: "https://vi.spacelibre.cn" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "GitHub", href: "https://github.com/spacelibres/STKCraft" },
          { label: "Releases", href: "https://github.com/spacelibres/STKCraft/releases" },
          { label: "README", href: "https://github.com/spacelibres/STKCraft#readme" },
          { label: "Roadmap", href: "https://github.com/spacelibres/STKCraft/blob/main/ROADMAP.md" },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "GitHub Discussions", href: "https://github.com/spacelibres/STKCraft/discussions" },
          { label: "spacelibre", href: "https://github.com/spacelibres" },
          { label: "GitHub", href: "https://github.com/spacelibres" },
        ],
      },
    ],
    copyright: "© 2026 STKCraft contributors",
    license: "MIT / Apache-2.0",
    free: "Free and open source",
    trademark:
      "STKCraft is a spacelibre open-source project. Project code and third-party assets retain their respective licenses.",
  },
} as const;

type Localized<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : { [K in keyof T]: Localized<T[K]> };

export type SiteContent = Localized<typeof en>;

export const zh: SiteContent = {
  meta: {
    title: "STKCraft — 开源空间任务分析",
    description:
      "STKCraft 是开源空间任务分析软件。构建由卫星、地面站、传感器和目标组成的场景，推演轨道，精确回答谁能在何时看见谁，以及能看见多久。",
    ogTitle: "STKCraft — 知道天空何时开启。",
    ogDescription: "开源空间任务分析。构建场景、推演轨道、读出一条条访问窗口。",
  },
  nav: {
    craft: "产品",
    workspace: "工作台",
    modules: "模块",
    family: "spacelibre",
    principles: "原则",
    status: "状态",
    start: "开始",
    source: "GitHub",
    menu: "打开菜单",
    close: "关闭菜单",
    primary: "主导航",
    sections: "章节",
    skip: "跳到正文",
  },
  modules: {
    kicker: "模块 / 使用计算引擎",
    meta: "在线工作台 · Rust 库",
    title: "从时间到空间几何。",
    lede: "在浏览器中打开 GeoCalc，或使用独立的几何与时间模块构建应用。在线工作台将两个引擎整合在同一个视图中。",
    open: "打开 GeoCalc",
    source: "查看源码",
    items: [
      {
        name: "STKCraft GeoCalc",
        kind: "在线工作台 + 几何计算库",
        description: "基于服务器上的 SPICE 数据，在交互工作台中探索太阳系几何、状态向量与事件搜索，并使用时间转换和 API 参考。",
        online: true,
        source: "https://github.com/spacelibres/STKCraft-Geocalc",
      },
      {
        name: "STKCraft-time",
        kind: "时间计算库 · 已集成到 GeoCalc",
        description: "可复用的 Rust 时间模块，提供 UTC、TAI、TT、TDB/ET、GPS、UT1 与航天器时钟工具。可在 GeoCalc 中使用时间工作流，也可将库集成到自己的应用中。",
        online: false,
        source: "https://github.com/spacelibres/STKCraft-time",
      },
    ],
  },
  header: {
    language: "选择语言",
    languageShort: "中 / EN",
    themeLight: "切换到浅色主题",
    themeDark: "切换到深色主题",
    github: "GitHub",
  },
  hero: {
    eyebrow: "空间任务分析 · 开源",
    wordmark: "STKCRAFT",
    title: "知道天空何时开启。",
    lede: "STKCraft 是开源空间任务分析软件。构建由卫星、地面站、传感器和目标组成的场景，推演轨道，精确回答谁能在何时看见谁，以及能看见多久。",
    primary: "探索 STKCraft",
    secondary: "查看源码",
    meta: "开源 · 纯 Rust · 早期 Alpha · 无需订阅",
    by: "spacelibre 旗下的开源空间任务分析项目。",
  },
  craft: {
    kicker: "01 / 产品",
    meta: "任务分析 · 纯 Rust",
    titleA: "把任务分析",
    titleB: "带到阳光下。",
    lede: "STKCraft 是一个原生、可由 Agent 驱动的轨道分析工作台。构建场景、推演轨道，然后回答真正重要的问题：谁能在何时看见谁，能看见多久？",
    cards: [
      {
        index: "01",
        title: "每一圈轨道，都有交代。",
        body: "卫星、地面站、传感器和目标放在同一个场景里，沿时间轴推演。读出一条条访问窗口，而不是只得到一个数字。",
      },
      {
        index: "02",
        title: "先正确，再可信。",
        body: "SGP4 对照官方验证向量，时间尺度对照 SOFA，访问几何对照可手算的案例。无法验证的值，只会返回错误，不会给出猜测。",
      },
      {
        index: "03",
        title: "是引擎，不是孤岛。",
        body: "每一个用户动作都是一条命令。菜单、CLI、JSON 控制通道和 MCP 服务器调用同一套命令，Agent 能做人能做的一切。",
      },
    ],
  },
  workspace: {
    kicker: "02 / 任务工作台",
    meta: "一个场景 · 一条时间轴",
    title: "看得见的任务。",
    lede: "场景、轨道和答案在同一个工作台里。拖动一天的时间轴，看几何关系如何变化，读出一条条过境窗口，而不是只得到一个数字。",
    annotations: [
      { label: "轨道与地面轨迹", body: "拖动地球切换视角。实线表示国际空间站的轨道，虚线表示它在地表的投影。" },
      { label: "过站回放", body: "点击任一过站窗口，跳到仰角最高的时刻。点击播放，观察仰角和站星距离如何变化。" },
      { label: "模拟星座", body: "在 576 颗模拟低轨卫星中，本站观测仰角达到 10° 的卫星会以绿色连线标出。" },
    ],
    console: {
      windowTitle: "STKCRAFT / 本地过站",
      station: "地面站",
      ip: "IP 估算",
      locating: "正在定位地面站…",
      unavailable: "未能通过 IP 定位，请输入经纬度。",
      latitude: "纬度",
      longitude: "经度",
      apply: "设置地面站",
      cancel: "取消",
      tag: "早期 Alpha",
      scenarioTab: "场景",
      fleet: "模拟低轨星座",
      visible: "可见卫星",
      peak: "峰值仰角",
      drag: "拖动旋转地球",
      speed: "播放速度",
      outside: "低于门限",
      zoomIn: "放大",
      zoomOut: "缩小",
      footprint: "地面站可视区",
      scenario: "场景",
      layers: "图层",
      groundTrack: "星下点轨迹",
      accessCone: "访问锥",
      labels: "标签",
      satellite: "ISS",
      satelliteMeta: "近地轨道 · 420 km",

      accessWindows: "访问窗口",
      status: "状态",
      elevation: "仰角",
      range: "距离",
      inPass: "过境中",
      belowHorizon: "地平线下",
      nextPass: "下一次过境",
      illustrative: "示意轨道 · 非 SGP4 输出",
      orbit: "轨道",
      stationKey: "地面站",
      accessKey: "访问",
      utc: "UTC",
      day: "24 小时",
      play: "播放场景",
      pause: "暂停场景",
      timeLabel: "UTC 时间",
      windowLabel: "第",
      duration: "分钟",
      noWindows: "这一天没有访问窗口",
      stageLabel: "示意性的正射投影地球，显示 ISS 星下点轨迹、本地地面站和访问几何。",
      reset: "重置",
    },
  },
  family: {
    "kicker": "03 / spacelibre",
    "meta": "开源 · 共享知识",
    "title": "让空间探索属于每一个人。",
    "lede": "STKCraft 是 spacelibre 旗下的开源项目。我们构建易于使用的空间任务分析工具，公开代码、方法与验证依据。",
    "featuredNote": "spacelibre 开源项目",
    "featuredName": "STKCraft",
    "featuredCategory": "空间任务分析 · 几何计算 · 时间系统",
    "featuredStatus": "开源协作",
    "apps": [
        {
            "name": "spacelibre",
            "category": "开放协作"
        }
    ],
    "seeAll": "探索 spacelibre",
    "note": "访问组织主页、参与源码贡献，或使用独立的几何与时间模块。"
},
  principles: {
    kicker: "04 / 原则",
    meta: "每一款 Craft 共享",
    titleA: "同样的规则。",
    titleB: "另一片天空。",
    lede: "以开放的方法、可复验的依据和易于使用的工具作为共同标准。",
    items: [
      {
        index: "01",
        title: "开源",
        body: "MIT 或 Apache-2.0。读它、分叉它、在它之上构建。源码就是产品，不是预览。",
      },
      {
        index: "02",
        title: "先正确，再可信",
        body: "每一个数值层背后都有一条公开参考。无法验证时，答案是一个错误，而不是一个猜测。",
      },
      {
        index: "03",
        title: "原生，不是套壳",
        body: "纯 Rust 编译成真正的桌面应用。没有 Electron，没有 Web View，窗口里没有另一个浏览器。",
      },
      {
        index: "04",
        title: "Agent 原生",
        body: "每一个用户动作都是一条命令。CLI、JSON 控制通道和 MCP 服务器，与人到达同一个引擎。",
      },
      {
        index: "05",
        title: "你的场景，你的机器",
        body: "文件留在本地。没有遥测，没有许可证服务器，没有把你和工作隔开的云端往返。",
      },
      {
        index: "06",
        title: "无处不在",
        body: "macOS、Windows、Linux、FreeBSD，以及通过 WebAssembly 运行的浏览器版本——一套 Rust 代码，没有二等平台。",
      },
    ],
  },
  status: {
    kicker: "05 / 状态",
    meta: "早期 Alpha · 持续开发",
    titleA: "公开构建，",
    titleB: "用证据交付。",
    lede: "STKCraft 仍处于早期，这一页不会隐瞒这一点。已经存在的部分，都对着公开参考验证过；尚不存在的部分，写在路线图上。",
    shippedTitle: "已交付",
    nextTitle: "进行中",
    shipped: [
      "类型化的时间尺度、闰秒与两部分儒略日",
      "SGP4 / SDP4 推演，对照 AIAA 验证向量",
      "参考系与旋转，对照 SOFA 检查",
      "卫星到地面站的访问几何",
      "场景文档、命令注册表与 CLI",
      "3D 视口与原生窗口",
      "来自已验证星历的行星、卫星与月球",
      "MCP 服务器、技能与模型接口",
      "传感器、目标与访问窗口",
      "CCSDS 与 NAIF 语料库，离线可检索",
    ],
    next: [
      "在地球上绘制目标区域",
      "让最新命令进入窗口界面",
      "网格或多边形覆盖分析",
      "多卫星场景的时间轴",
      "扩展商店与团队场景",
    ],
    calloutTitle: "安装包尚未发布。源码已经公开。",
    calloutBody: "今天就可以从源码构建 STKCraft，阅读路线图，或在 GitHub 上关注版本发布。第一批安装包会出现在那里。",
    calloutLink: "阅读源码",
    releasesLink: "关注版本发布",
    evidence: ["MIT / Apache-2.0", "纯 Rust", "无遥测", "macOS · Windows · Linux · Web"],
  },
  start: {
    kicker: "06 / 开始",
    meta: "开源 · 免费",
    titleA: "和我们",
    titleB: "一起构建。",
    lede: "访问源码、关注开发进展，与 spacelibre 社区一起参与开源协作。",
    github: "在 GitHub 上加星",
    discord: "加入 GitHub Discussions",
    source: "阅读源码",
    code: "git clone https://github.com/spacelibres/STKCraft.git\ncd STKCraft\ncargo run --release -p stkcraft",
    footnote: "早期 Alpha。界面仍会有未完成之处。路线图会告诉你接下来是什么。",
  },
  footer: {
    blurb: "spacelibre 旗下的开源空间任务分析项目，基于 Rust 构建，公开源码并欢迎贡献。",
    columns: [
      {
        title: "产品",
        links: [
          { label: "它是什么", href: "#craft" },
          { label: "工作台", href: "#workspace" },
          { label: "打开 GeoCalc", href: "https://geocalc.stkcraft.com/" },
          { label: "GeoCalc 源码", href: "https://github.com/spacelibres/STKCraft-Geocalc" },
          { label: "时间模块", href: "https://github.com/spacelibres/STKCraft-time" },
          { label: "原则", href: "#principles" },
          { label: "状态", href: "#status" },
        ],
      },
      {
        title: "spacelibre",
        links: [
          { label: "spacelibre", href: "https://github.com/spacelibres" },
          { label: "开源项目", href: "https://github.com/spacelibres" },
          { label: "GeoCalc", href: "https://github.com/spacelibres/STKCraft-Geocalc" },
          { label: "STKCraft-time", href: "https://github.com/spacelibres/STKCraft-time" },
          { label: "Visual identity", href: "https://vi.spacelibre.cn" },
        ],
      },
      {
        title: "资源",
        links: [
          { label: "GitHub", href: "https://github.com/spacelibres/STKCraft" },
          { label: "版本发布", href: "https://github.com/spacelibres/STKCraft/releases" },
          { label: "README", href: "https://github.com/spacelibres/STKCraft#readme" },
          { label: "路线图", href: "https://github.com/spacelibres/STKCraft/blob/main/ROADMAP.md" },
        ],
      },
      {
        title: "社区",
        links: [
          { label: "GitHub Discussions", href: "https://github.com/spacelibres/STKCraft/discussions" },
          { label: "spacelibre", href: "https://github.com/spacelibres" },
          { label: "GitHub", href: "https://github.com/spacelibres" },
        ],
      },
    ],
    copyright: "© 2026 STKCraft 贡献者",
    license: "MIT / Apache-2.0",
    free: "免费且开源",
    trademark: "STKCraft 是 spacelibre 旗下开源项目。项目代码与第三方素材分别遵循各自许可。",
  },
};

export type Lang = keyof typeof languages;

export const content: Record<Lang, SiteContent> = {
  en: en as unknown as SiteContent,
  zh, ja, fr,
  "zh-TW": zhTW, ko, es, de, it, pt, ru, ar, fa, he, hi, id, nl, pl, th, tr, uk, vi,
};
