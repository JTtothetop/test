(function () {
  const spaceData = {
    "lecture-hall": {
      title: "大讲堂",
      status: "可预约",
      scenes: "公益课堂、培训讲座、创业沙龙、成果展示",
      location: "后院核心活动区",
      intro: "用于讲座、培训、居民学习和青年创业沙龙，配套集中活动场景。",
      description: "大讲堂是中心承载集中活动的重要空间，适合开展政策宣讲、公益课堂、健康讲座、青年创业沙龙和技能培训。空间可结合 LED 大屏、讲座座席和展示区域，满足居民学习、团队交流和成果发布等多种需求。",
      highlights: ["适合中大型社区活动", "可承接培训、讲座、沙龙", "便于组织成果展示和集中学习"],
      notes: ["建议提前 3 个工作日预约", "使用前需确认活动人数与设备需求", "活动结束后请恢复场地原状"],
      video: "assets/videos/lecture-hall.mp4",
      videoSummary: "可拍摄讲堂全景、LED 大屏使用、居民课堂和青年沙龙片段，突出空间的集中活动承载能力。",
      activities: [
        ["公益课堂", "面向居民开展政策解读、便民知识和社区服务说明。"],
        ["青年创业沙龙", "围绕创业经验、资源对接和文创产品孵化开展交流。"],
        ["健康知识讲座", "服务一老一小，提供健康科普和义诊前宣讲。"]
      ]
    },
    "creation-room": {
      title: "邻里创作坊",
      status: "可预约",
      scenes: "书法、绘画、文化体验、小型兴趣课",
      location: "后院大讲堂左侧",
      intro: "面向居民开放的书画创作和文化体验空间，适合小型兴趣课程。",
      description: "邻里创作坊主要服务居民文化生活，可用于书法练习、绘画创作、作品展示和传统文化体验。空间强调邻里共创，适合组织小班课程和居民兴趣小组活动。",
      highlights: ["配套书画创作场景", "适合小班教学和兴趣社群", "可展示居民优秀作品"],
      notes: ["请提前说明创作材料需求", "颜料、墨水等使用后需清洁桌面", "未成年人活动建议由家长陪同"],
      video: "assets/videos/creation-room.mp4",
      videoSummary: "可拍摄书法练习、作品展示墙、居民创作过程和老师指导片段。",
      activities: [
        ["书法兴趣课", "居民在创作坊练习书法，丰富精神文化生活。"],
        ["邻里作品展", "集中展示社区居民书画、手作和文创作品。"],
        ["传统文化体验", "结合古街文化开展书画体验和非遗主题活动。"]
      ]
    },
    "seed-studio": {
      title: "种子工作室",
      status: "可预约",
      scenes: "青年创业、技能培训、文创孵化、小型交流",
      location: "青年创业孵化基地相邻区域",
      intro: "支持青年创业、技能培训、文创产品孵化和小型交流活动。",
      description: "种子工作室面向青年创业团队和社区合伙人，提供创业指导、资源对接、市场分析和文创产品孵化支持。空间适合开展小规模工作坊、项目路演和创业辅导。",
      highlights: ["服务青年就业创业", "支持文创产品孵化", "适合项目交流和资源对接"],
      notes: ["创业类活动需说明团队人数", "涉及售卖展示请提前沟通", "可与青年创业空间联动使用"],
      video: "assets/videos/seed-studio.mp4",
      videoSummary: "可展示青年团队讨论、手作产品打样、创业导师辅导和文创展示。",
      activities: [
        ["创业辅导会", "为青年团队提供项目梳理和资源对接建议。"],
        ["文创产品共创", "开发融合沙县小吃和古街元素的文创产品。"],
        ["技能培训", "围绕手作、运营、展示等能力开展培训。"]
      ]
    },
    "activity-hall": {
      title: "共享活动厅",
      status: "可预约",
      scenes: "居民议事、小组活动、志愿服务培训",
      location: "中心中段公共活动区",
      intro: "社区公共活动的灵活空间，可承载居民议事和小型集体活动。",
      description: "共享活动厅服务社区治理和居民公共活动，可用于居民议事、志愿者培训、小组讨论和社区服务项目说明。空间布置灵活，适合日常高频使用。",
      highlights: ["布置灵活，适合多类型活动", "方便居民到访参与", "可与阅读空间、茶室联动"],
      notes: ["请明确桌椅布置方式", "活动人数建议控制在合理范围", "涉及扩音设备需提前说明"],
      video: "assets/videos/activity-hall.mp4",
      videoSummary: "可展示居民议事、志愿者培训和社区公共活动组织过程。",
      activities: [
        ["居民议事会", "围绕管网改造、照明提升等民生议题沟通协商。"],
        ["志愿服务培训", "组织志愿者了解服务流程和注意事项。"],
        ["社区项目说明会", "向居民介绍近期服务项目和报名方式。"]
      ]
    },
    "reading-room": {
      title: "共享阅读空间",
      status: "可预约",
      scenes: "自习、读书会、亲子阅读、青少年活动",
      location: "中庭附近书斋空间",
      intro: "服务中青年、青少年和亲子阅读需求，提供安静学习环境。",
      description: "共享阅读空间侧重覆盖中青年、青少年及幼儿阅读需求，为居民提供安静自习、读书交流和亲子陪伴场景。空间可定期开展读书会和阅读沙龙。",
      highlights: ["适合安静学习和阅读", "支持亲子阅读活动", "可举办小型读书会"],
      notes: ["请保持安静阅读环境", "团体活动需提前预约", "图书和公共物品请爱护归位"],
      video: "assets/videos/reading-room.mp4",
      videoSummary: "可展示书架、阅读座位、亲子阅读活动和读书会交流画面。",
      activities: [
        ["亲子阅读活动", "面向家庭开展绘本阅读和互动分享。"],
        ["读书会", "居民围绕主题书目进行交流分享。"],
        ["青少年自习服务", "为青少年提供安静学习空间。"]
      ]
    },
    "tea-room": {
      title: "共享茶室",
      status: "可预约",
      scenes: "居民茶话会、商户议事、项目洽谈",
      location: "中庭两侧共享茶室",
      intro: "用于邻里协商、青年团队洽谈和居民茶话会，营造轻松交流氛围。",
      description: "共享茶室是中心推动邻里交流和社区治理的重要场景，适合居民茶话会、商户议事、青年项目洽谈和小型团队协作。空间以轻松氛围降低沟通门槛。",
      highlights: ["适合小范围交流洽谈", "服务居民议事和商户共治", "氛围轻松，便于沟通"],
      notes: ["茶具使用后请清洁归位", "洽谈类活动请控制音量", "如需连续使用请提前说明"],
      video: "assets/videos/tea-room.mp4",
      videoSummary: "可展示茶室环境、居民茶话会、商户议事和青年团队洽谈。",
      activities: [
        ["居民议事茶话会", "通过一杯茶的距离倾听民声、收集诉求。"],
        ["商户共治交流", "街区商户围绕经营秩序和活动策划开展协商。"],
        ["青年项目洽谈", "青年团队在茶室开展项目沟通和合作讨论。"]
      ]
    },
    "warm-station": {
      title: "24小时暖心驿站",
      status: "不可预约",
      scenes: "便民服务、应急物资、临时休息",
      location: "入口右侧",
      intro: "提供全天候便民服务与应急物资，满足居民临时休息和应急需求。",
      description: "24小时暖心驿站配备微波炉、伞具等应急物资，面向居民和游客提供全天候便民支持。该空间以公共开放为主，不作为普通场地预约空间。",
      highlights: ["全天候开放", "提供应急便民物资", "适合临时休息和便民服务"],
      notes: ["该空间不接受普通预约", "公共物资请按需取用", "紧急情况可联系工作人员"],
      video: "assets/videos/warm-station.mp4",
      videoSummary: "可展示驿站入口、应急物资、便民设备和居民使用场景。",
      activities: [
        ["便民服务宣传", "向居民介绍暖心驿站设施和使用规则。"],
        ["应急物资补给", "定期检查伞具、微波炉等便民设施。"],
        ["游客临时休息服务", "服务古街游客短暂停留和咨询需求。"]
      ]
    },
    "leisure-area": {
      title: "休闲互动区",
      status: "不可预约",
      scenes: "日常交流、短暂停留、邻里互动",
      location: "中庭及前厅公共休闲区",
      intro: "面向居民开放的日常交流休憩空间，提升到访体验。",
      description: "休闲互动区用于居民日常交流、短暂停留和邻里互动，是中心公共开放氛围的重要组成部分。该空间优先保障公共使用，不接受单独预约。",
      highlights: ["开放式公共休闲场景", "适合居民短暂停留", "提升中心到访体验"],
      notes: ["该空间不接受单独预约", "请保持公共区域整洁", "活动占用需由工作人员统筹"],
      video: "assets/videos/leisure-area.mp4",
      videoSummary: "可展示天井、休闲座椅、居民交流和公共开放氛围。",
      activities: [
        ["邻里交流日", "居民在公共区域交流日常需求和社区建议。"],
        ["古街到访休憩", "为游客和居民提供舒适的短暂停留空间。"],
        ["公共服务引导", "工作人员在休闲区提供咨询和动线指引。"]
      ]
    }
  };

  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  navToggle.addEventListener("click", function () {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  function svgData(title, subtitle) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
        <rect width="900" height="560" fill="#eaf5ff"/>
        <rect x="44" y="44" width="812" height="472" rx="14" fill="#ffffff" stroke="#9bc7ee" stroke-width="3"/>
        <path d="M95 410H805M150 360H745M210 310H690" stroke="#c6ddf3" stroke-width="8" stroke-linecap="round"/>
        <rect x="120" y="105" width="210" height="155" rx="10" fill="#d9ecff"/>
        <rect x="365" y="105" width="170" height="155" rx="10" fill="#c8e2fb"/>
        <rect x="570" y="105" width="210" height="155" rx="10" fill="#d9ecff"/>
        <text x="450" y="330" text-anchor="middle" font-family="Microsoft YaHei, Arial" font-size="46" font-weight="700" fill="#0b3f7a">${title}</text>
        <text x="450" y="378" text-anchor="middle" font-family="Microsoft YaHei, Arial" font-size="25" fill="#5d6d7e">${subtitle}</text>
      </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }

  function renderSpace(space) {
    document.title = space.title + " - 东门街道社区服务中心";
    setText("spaceTitle", space.title);
    setText("spaceIntro", space.intro);
    setText("spaceStatus", space.status);
    setText("spaceScenes", space.scenes);
    setText("spaceLocation", space.location);
    setText("spaceDescription", space.description);
    setText("videoSummary", space.videoSummary);
    setText("videoHint", "视频文件路径：" + space.video + "。放入真实视频后，播放器将自动读取。");

    const bookingLink = document.getElementById("bookingLink");
    if (space.status === "不可预约") {
      bookingLink.textContent = "返回预约说明";
      bookingLink.classList.add("is-disabled-note");
    }

    const highlights = document.getElementById("spaceHighlights");
    highlights.innerHTML = space.highlights.map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");

    const notes = document.getElementById("bookingNotes");
    notes.innerHTML = space.notes.map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");

    const galleryGrid = document.getElementById("galleryGrid");
    galleryGrid.innerHTML = [
      ["空间环境", space.title + "实景占位图"],
      ["功能布置", space.scenes],
      ["平面位置", "位于" + space.location]
    ].map(function (item) {
      return `
        <figure class="gallery-card">
          <img src="${svgData(item[0], item[1])}" alt="${space.title}${item[0]}">
          <figcaption>${item[0]}</figcaption>
        </figure>`;
    }).join("");

    const video = document.getElementById("spaceVideo");
    video.poster = svgData(space.title, "视频播放区域");
    const source = document.createElement("source");
    source.src = space.video;
    source.type = "video/mp4";
    video.appendChild(source);

    const pastActivityGrid = document.getElementById("pastActivityGrid");
    pastActivityGrid.innerHTML = space.activities.map(function (activity) {
      return `
        <article class="past-activity-card">
          <h3>${activity[0]}</h3>
          <p>${activity[1]}</p>
        </article>`;
    }).join("");
  }

  const params = new URLSearchParams(window.location.search);
  const key = params.get("space") || "lecture-hall";
  renderSpace(spaceData[key] || spaceData["lecture-hall"]);
})();
