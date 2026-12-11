'use strict';

const zh = {
  'nav.work':'精选项目', 'nav.experience':'实习经历', 'nav.about':'关于我', 'nav.resume':'下载简历',
  'hero.location':'香港 ↔ 深圳', 'hero.available':'期待战略、咨询与商业分析实习机会',
  'hero.line1':'从市场信号', 'hero.line2':'走向', 'hero.line3':'战略判断。',
  'hero.description':'香港大学市场营销与金融双专业。关注 AI、市场变化，以及背后的商业决策。',
  'hero.cta':'探索我的项目', 'hero.resume':'下载简历', 'hero.degree':'香港大学 BBA ’28 · 市场营销与金融',
  'strip.label':'在不同环境中积累视角', 'work.label':'01 / 精选项目',
  'work.title':'精选项目。',
  'work.intro':'AI、增长与商业决策。',
  'work.vivix.tag':'增长策略', 'work.vivix.title':'AI 平台冷启动',
  'work.vivix.desc':'对标 7+ 平台，提出获客与上线建议。',
  'work.enterprise.tag':'B2B 产品战略', 'work.enterprise.title':'AI 能力的产品化',
  'work.enterprise.desc':'研究模型如何包装为企业产品。',
  'work.ordinary.tag':'奥纬咨询案例竞赛', 'work.ordinary.title':'The Ordinary × AI',
  'work.ordinary.desc':'连接线下体验与线上建议的增长概念。',
  'work.academic.tag':'香港大学课程项目', 'work.academic.title':'四个商业案例',
  'work.academic.desc':'结合战略判断与财务可行性分析。',
  'work.open':'查看项目',
  'work.note':'精选实习研究、案例竞赛概念方案与学术分析，重点呈现我的研究思路与个人贡献。',
  'experience.label':'02 / 实习经历', 'experience.title':'在不同的商业环境，<br>磨炼分析与判断。',
  'experience.intro':'创业公司的速度，咨询项目的结构，以及对商业决策持续增长的兴趣。',
  'about.label':'03 / 工作之外的我', 'about.title':'好奇心，<br><em>不止于研究。</em>',
  'about.p1':'我是王柯，目前就读于香港大学大三，主修市场营销与金融。我对技术、市场和用户之间的关系充满好奇。',
  'about.p2':'我的实习经历覆盖 AI 战略、医疗行业研究和新能源汽车咨询。我喜欢梳理分散的信息，检验一个判断，并将研究转化为有用的建议。',
  'about.p3':'工作与学习之外，我喜欢辩论、唱歌、跳舞和羽毛球。',
  'about.education':'教育背景', 'about.school':'香港大学', 'about.degree':'工商管理学士 · 市场营销与金融双专业',
  'about.courses':'公司金融 · 计量经济学 · 经济数据分析 · 市场营销 · 微观经济学',
  'about.leadership':'课堂之外的实践', 'about.likes':'辩论队小红书单篇内容获赞', 'about.team':'香港大学普通话辩论队',
  'about.debate':'担任宣传副会长期间，提出并推动开设小红书账号，协调成员讨论运营策略与策划内容。我也作为核心队员参与世界中文新生辩论邀请赛，随队获得亚军。',
  'skills.strategy':'战略与研究', 'skills.strategyList':'竞品情报 / 市场 Mapping / 市场进入策略 / 定价对标 / 专家访谈',
  'skills.tools':'分析与协作工具', 'skills.languages':'语言能力',
  'skills.languageList':'普通话 · 母语<br>英语 · 流利，IELTS 8.0<br>粤语 · 基础',
  'resume.label':'04 / 一页了解我', 'resume.title':'经历与能力，<br>浓缩在一页。',
  'resume.desc':'教育背景、实习经历与精选项目。<br>选择你需要的语言版本。', 'resume.en':'英文简历', 'resume.zh':'中文简历',
  'contact.label':'有一个值得讨论的问题？', 'contact.title':'期待交流。',
  'footer':'保持好奇，持续探索。', 'backTop':'返回顶部 ↑', 'dialog.cta':'聊聊项目背后的思考'
};

const experiences = [
  {company:'Vivix', dates:'AUG — NOV 2026', en:{role:'AIGC Strategy Intern · Overseas Markets',description:'Real-time interactive multimodal AI startup.',bullets:[
    'Designed a go-to-market research framework and benchmarked 7+ AI video platforms; recommended shareable templates and social campaigns based on competitors’ growth patterns.',
    'Compared how competing platforms packaged interactive video capabilities into enterprise offerings to inform B2B product strategy.',
    'Standardized AI video pricing to cost per second across model versions, resolutions and credit packages; compared subscription tiers and entitlements to support pricing discussions.',
    'Benchmarked support tools, channels and service models; recommended a hybrid AI-agent and human support model for overseas customers.'
  ]},zh:{role:'海外 AIGC 战略实习生',description:'研发实时交互多模态模型的 AI 创业公司。',bullets:[
    '自主搭建冷启动研究框架，横向分析 7 家以上 AI 视频平台；基于竞品增长路径，提出易传播模板与社媒 Campaign 的上线建议。',
    '比较竞品将交互视频模型包装为企业产品的方式，分析应用场景与产品功能，为 B2B 产品化方向提供参考。',
    '按模型版本、分辨率与积分套餐，将视频模型价格统一至每秒成本，并比较会员档位及权益，为定价讨论提供依据。',
    '对标竞品的客服工具、支持渠道与服务机制，提出结合客服 Agent 与人工支持的海外客户服务建议。'
  ]}},
  {company:'Ipsos Strategy3',dates:'MAY — AUG 2026',en:{role:'Consulting Intern · Strategy',description:'Healthcare market mapping and commercial opportunity research.',bullets:[
    'Researched China’s healthcare market and synthesized expert interviews into findings on competitors and market dynamics.',
    'Built competitor-positioning frameworks and analyzed sales data in Excel to evaluate market trends and commercial opportunities.',
    'Translated research into client-ready reports and presentations, refining analytical logic through successive team reviews.'
  ]},zh:{role:'战略咨询部实习生',description:'围绕医疗行业开展市场 Mapping 与商业机会研究。',bullets:[
    '参与中国医疗市场研究与战略项目，通过专家访谈及资料分析，提炼竞争格局和市场动态。',
    '搭建竞品定位框架，使用 Excel 分析销售数据，结合访谈发现识别市场趋势与潜在商业机会。',
    '将研究发现整理为客户报告与演示材料，根据团队反馈完善分析逻辑与建议。'
  ]}},
  {company:'Roland Berger',dates:'NOV 2025 — FEB 2026',en:{role:'Part-Time Assistant · Strategy Consulting',description:'Go-to-market research for a new-energy vehicle brand.',bullets:[
    'Supported brand launch planning through industry research and expert interviews, synthesizing findings for market-positioning discussions.',
    'Identified industry influencers and consumer advocates as potential launch partners and developed marketing strategy materials.',
    'Designed target-customer questionnaires and analyzed consumer preferences to inform positioning and launch planning.'
  ]},zh:{role:'战略咨询部项目助理',description:'支持新能源汽车品牌的市场进入与上市策略研究。',bullets:[
    '通过行业研究与专家访谈，支持新能源汽车品牌上市规划，并整理研究发现供市场定位讨论使用。',
    '筛选行业 KOL 与 KOC 作为潜在推广合作方，制作营销策略演示材料。',
    '设计目标客群问卷并分析消费者偏好，为品牌定位与上市规划提供依据。'
  ]}}
];

const projects = {
  vivix:{en:{meta:'VIVIX / STRATEGY INTERNSHIP / 2026',title:'What gets an AI platform off the ground?',intro:'An upcoming AI video platform needed a clearer view of launch priorities and initial acquisition. I developed a framework to learn from comparable platforms’ growth journeys.',stages:[
    ['Frame the question','Selected comparable AI video platforms using visibility, user-scale estimates and available business information. Built an eight-part framework spanning starting resources, resource allocation, user validation, growth inflection points, growth mechanisms, distribution, sustainable operations and commercialization.'],
    ['Connect the evidence','Compared 7+ platforms through product research, social media activity, creator partnerships and campaign examples. Used web and app activity estimates to map the market and prioritize deeper research.'],
    ['Translate into recommendations','Identified viral templates as a recurring acquisition mechanism. Recommended shareable templates, a short path from social content to product use, and launch campaigns that connect attention with hands-on creation.']
  ],note:'My focus: framework design, competitor research and recommendations presented to the strategy team.'},zh:{meta:'VIVIX / 战略实习 / 2026',title:'AI 平台的第一批用户，从哪里来？',intro:'围绕即将上线的 AI 视频平台，研究如何确定首发重点与初始获客路径。我通过对标同类平台的成长过程，搭建了结构化分析框架。',stages:[
    ['拆解问题','结合声量、用户规模估计及可获取的商业信息筛选同类平台。框架覆盖起点资源、资源投入、首轮验证、增长拐点、核心增长机制、传播验证、长期运营与商业验证。'],
    ['连接证据','对 7 家以上平台进行研究，比较产品能力、社媒运营、Creator 合作与 Campaign 案例；通过 Web 与 App 活跃数据进行市场 Mapping，确定进一步深挖的优先级。'],
    ['形成建议','将易传播模板识别为多家竞品反复出现的获客机制，建议优先推出可分享的模板、缩短从站外内容到产品创作的路径，并通过上线 Campaign 承接关注。']
  ],note:'个人贡献：搭建框架、竞品研究、综合分析，并向战略团队汇报建议。'}},
  enterprise:{en:{meta:'VIVIX / B2B PRODUCTIZATION / 2026',title:'From model capability to enterprise offering.',intro:'A model’s technical capability is only part of what an enterprise buys. This research examined how competitors connected interactive video capabilities with usable products and specific business scenarios.',stages:[
    ['Compare enterprise offerings','Tested and scanned interactive video and digital-human platforms, comparing use cases, product features and the ways businesses could configure and use the offering.'],
    ['Understand the commercial layer','Benchmarked subscription structures, entitlements and video-model unit prices. Converted model costs to a consistent per-second basis across resolutions, versions and credit packages.'],
    ['Support product and operating choices','Synthesized competitor productization approaches to inform Vivix’s B2B strategy. Separately compared customer support mechanisms and recommended AI-agent support combined with human assistance for overseas users.']
  ],note:'My focus: competitor benchmarking of enterprise product design, commercial structures and customer support.'},zh:{meta:'VIVIX / B2B 产品化研究 / 2026',title:'从模型能力，到企业产品。',intro:'企业购买的不仅是模型技术，也包括可配置、可使用的产品与明确的业务应用。本研究从竞品供给侧，比较交互视频能力如何转化为企业产品。',stages:[
    ['比较企业产品','体验并扫描交互视频与数字人平台，比较应用场景、产品功能，以及企业配置和使用产品的方式。'],
    ['梳理商业化设计','研究会员档位、权益与视频模型价格，按分辨率、版本和积分套餐，将单价统一换算至每秒成本，形成可比口径。'],
    ['支持产品与运营判断','综合竞品产品化方式，为 Vivix 的 B2B 战略提供参考；另对客服工具、渠道和服务机制开展比较，提出客服 Agent 与人工结合的海外支持建议。']
  ],note:'个人贡献：企业产品设计、商业化结构与客户支持机制的竞品对标研究。'}},
  ordinary:{en:{meta:'OLIVER WYMAN IMPACT HONG KONG / CASE COMPETITION / APR 2026',title:'A different kind of beauty intelligence.',intro:'As part of a four-person team, I helped develop an AI-enabled growth strategy for The Ordinary, exploring how technology could improve product discovery and customer engagement.',stages:[
    ['Find the opportunity','Built a product matrix and competitor benchmark, identifying positioning opportunities in affordable, high-potency skincare and gaps in AI-enabled engagement.'],
    ['Connect the experience','Designed a “2+1” concept: an in-store AI Lab, an AI-enabled retail shelf and an online product advisor. The concept linked physical discovery with personalized digital guidance.'],
    ['Make the recommendation clear','Contributed competitive analysis and experience design to the team’s growth strategy, connecting the proposed AI touchpoints to customer needs and the brand’s positioning.']
  ],note:'Concept proposal developed for the Oliver Wyman IMPACT undergraduate case competition.'},zh:{meta:'奥纬咨询 IMPACT 香港赛区 / 案例竞赛 / 2026 年 4 月',title:'为护肤体验，加入新的智能。',intro:'作为四人团队成员，为 The Ordinary 制定 AI 驱动的增长策略，探索技术如何改善产品发现与客户互动。',stages:[
    ['发现机会','搭建产品矩阵并对标竞品，在平价高功效护肤领域识别定位机会，以及品牌在 AI 互动体验上的差异。'],
    ['连接体验','设计“2+1”体验框架：线下 AI Lab、AI 智能货架及在线产品顾问，连接实体产品发现与个性化数字建议。'],
    ['清晰呈现策略','负责竞品分析与体验框架设计，将拟议的 AI 触点与客户需求和品牌定位联系起来，形成团队增长方案的一部分。']
  ],note:'奥纬咨询 IMPACT 本科案例竞赛概念方案。'}},
  academic:{en:{meta:'THE UNIVERSITY OF HONG KONG / COURSE PROJECTS / JAN — APR 2026',title:'Different businesses. The same curiosity.',intro:'Four academic cases using Asia Case Research Centre materials: Tencent AI, Volkswagen, Maxim’s Cakes and Bistro Concept. Each offered a different lens on commercial decision-making.',stages:[
    ['Understand the business context','Assessed market conditions, strategic issues and operating models across technology, mobility, consumer brands and hospitality.'],
    ['Test the business case','Built profitability, break-even and return-on-investment analyses to evaluate the financial feasibility of proposed recommendations.'],
    ['Present and refine','Presented findings to peers and industry professionals, incorporating feedback to strengthen the recommendations and supporting analysis.']
  ],note:'Academic coursework using Asia Case Research Centre materials.'},zh:{meta:'香港大学 / 课程项目 / 2026 年 1—4 月',title:'不同的行业，同样的好奇心。',intro:'基于亚洲案例研究中心资料，分析腾讯 AI、大众汽车、美心蛋糕及 Bistro Concept 四个学术案例，从不同角度理解商业决策。',stages:[
    ['理解商业环境','分析科技、汽车、消费品牌及餐饮行业的市场环境、战略问题与经营模式。'],
    ['评估方案可行性','开展盈利能力、盈亏平衡与投资回报分析，检验拟议建议的财务可行性。'],
    ['汇报与迭代','向同学及行业人士汇报研究发现，根据反馈进一步完善建议与支持分析。']
  ],note:'基于亚洲案例研究中心资料开展的学术课程项目。'}}
};

const english = new Map([...document.querySelectorAll('[data-t]')].map(el=>[el.dataset.t,el.innerHTML]));
const englishUpdates = {
  'hero.description':'HKU Marketing & Finance. Researching AI, markets and the decisions that connect them.',
  'work.title':'Selected work.', 'work.intro':'AI, growth and commercial decisions.',
  'work.vivix.tag':'GROWTH STRATEGY', 'work.vivix.title':'Launching an AI platform',
  'work.vivix.desc':'7+ platforms benchmarked. Launch priorities identified.',
  'work.enterprise.tag':'B2B PRODUCT STRATEGY', 'work.enterprise.title':'Productizing interactive AI',
  'work.enterprise.desc':'How model capabilities become enterprise offerings.',
  'work.ordinary.tag':'OLIVER WYMAN CASE COMPETITION', 'work.ordinary.title':'The Ordinary × AI',
  'work.ordinary.desc':'Connecting physical discovery with digital advice.',
  'work.academic.tag':'HKU ACADEMIC PROJECTS', 'work.academic.title':'Four business cases',
  'work.academic.desc':'Strategy tested through financial analysis.', 'work.open':'View project'
};
Object.entries(englishUpdates).forEach(([key,value])=>english.set(key,value));
let language='en';
let activeProject=null;
const dialog=document.getElementById('project-dialog');
const langButton=document.getElementById('language-switch');

function renderExperience(){
  const opened=new Set([...document.querySelectorAll('.experience-item[open]')].map(el=>el.dataset.company));
  const firstRender=!document.querySelector('.experience-item');
  document.getElementById('experience-list').innerHTML=experiences.map((item,i)=>{
    const content=item[language];
    return `<details class="experience-item" data-company="${item.company}" ${opened.has(item.company)||(firstRender&&i===0)?'open':''}><summary><span class="experience-number">0${i+1}</span><span class="experience-company">${item.company}</span><span class="experience-meta"><span>${content.role}</span><small>${item.dates}</small></span><span class="experience-toggle"><svg class="icon" aria-hidden="true"><use href="#plus"/></svg></span></summary><div class="experience-body"><p class="company-description">${content.description}</p><ul>${content.bullets.map(text=>`<li>${text}</li>`).join('')}</ul></div></details>`;
  }).join('');
}

function renderProject(id){
  const project=projects[id][language];
  document.getElementById('dialog-content').innerHTML=`<span class="dialog-meta">${project.meta}</span><h2 class="dialog-title" id="dialog-title">${project.title}</h2><p class="dialog-intro">${project.intro}</p><div class="dialog-stages">${project.stages.map(([title,body],i)=>`<div class="dialog-stage"><span>0${i+1}</span><div><h4>${title}</h4><p>${body}</p></div></div>`).join('')}</div><p class="dialog-note">${project.note}</p>`;
}

function setLanguage(next){
  language=next;
  document.documentElement.lang=language==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-t]').forEach(el=>{el.innerHTML=language==='zh'?(zh[el.dataset.t]??english.get(el.dataset.t)):english.get(el.dataset.t);});
  langButton.innerHTML=language==='en'?'中文 <span>↔</span> EN':'EN <span>↔</span> 中文';
  langButton.setAttribute('aria-label',language==='en'?'Switch to Chinese':'切换至英文');
  document.getElementById('dialog-close').setAttribute('aria-label',language==='en'?'Close project':'关闭项目');
  renderExperience();
  if(activeProject)renderProject(activeProject);
  try{localStorage.setItem('ke-portfolio-language',language);}catch{}
}
langButton.addEventListener('click',()=>setLanguage(language==='en'?'zh':'en'));
try{language=localStorage.getItem('ke-portfolio-language')==='zh'?'zh':'en';}catch{}
setLanguage(language);

document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  activeProject=button.dataset.project;
  renderProject(activeProject);
  dialog.showModal();
  document.body.style.overflow='hidden';
  dialog.scrollTop=0;
}));
document.getElementById('dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
  if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}
});
dialog.addEventListener('close',()=>{activeProject=null;document.body.style.overflow='';});

const menuButton=document.getElementById('menu-toggle');
const mobileMenu=document.getElementById('mobile-nav');
function closeMenu(){mobileMenu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label',language==='zh'?'打开导航':'Open navigation');}
menuButton.addEventListener('click',()=>{const open=mobileMenu.hidden;mobileMenu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.matchMedia('(min-width: 761px)').addEventListener('change',event=>{if(event.matches)closeMenu();});

if('IntersectionObserver' in window){
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.body.classList.add('motion-ready');
    const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:0.08});
    document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
  }
  const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.desktop-nav a').forEach(link=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -60% 0px'});
  ['work','experience','about'].forEach(id=>navObserver.observe(document.getElementById(id)));
}
