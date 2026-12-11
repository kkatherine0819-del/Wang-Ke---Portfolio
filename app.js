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
  'work.academic.desc':'分析市场、商业模式与战略运营问题。',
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
  vivix:{en:{meta:'VIVIX / STRATEGY INTERNSHIP / 2026'},zh:{meta:'VIVIX / 战略实习 / 2026'}},
  enterprise:{en:{meta:'VIVIX / B2B PRODUCTIZATION / 2026'},zh:{meta:'VIVIX / B2B 产品化研究 / 2026'}},
  ordinary:{en:{meta:'OLIVER WYMAN IMPACT HONG KONG / CASE COMPETITION / APR 2026'},zh:{meta:'奥纬咨询 IMPACT 香港赛区 / 案例竞赛 / 2026 年 4 月'}},
  academic:{en:{meta:'THE UNIVERSITY OF HONG KONG / COURSE PROJECTS / JAN — APR 2026'},zh:{meta:'香港大学 / 课程项目 / 2026 年 1—4 月'}}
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
  'work.academic.desc':'Market, business-model and strategic analysis.', 'work.open':'View project'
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
  const project=projects[id][language], cn=language==='zh';
  const t=(en,zh)=>cn?zh:en;
  const heading=text=>`<h3 class="visual-label">${text}</h3>`;
  const flow=items=>`<ol class="visual-flow">${items.map((text,i)=>`<li><span class="flow-index">0${i+1}</span><strong>${text}</strong></li>`).join('')}</ol>`;
  const result=(label,title,body)=>`<section class="visual-result"><span>${label}</span><h3>${title}</h3><p>${body}</p></section>`;
  let content='',title='',note='';
  if(id==='vivix'){
    title=t('A launch strategy, built from market evidence.','从市场对标，到冷启动策略。');
    content=`<div class="benchmark-board"><div class="benchmark-stat"><strong>7<span>+</span></strong><p>${t('AI video platforms benchmarked','AI 视频平台对标')}</p></div><div class="platform-panel"><span class="visual-label">${t('SELECTED BENCHMARKS','代表性研究对象')}</span><div class="platform-logos"><div><img src="assets/images/platforms/higgsfield.png" alt="" width="36" height="36"><strong>Higgsfield</strong></div><div class="dreamina-logo"><img src="assets/images/platforms/dreamina.svg" alt="Dreamina" width="130" height="26"></div><div><img src="assets/images/platforms/kling.png" alt="" width="36" height="36"><strong>KLING AI</strong></div><div><img src="assets/images/platforms/pixverse.svg" alt="" width="36" height="36"><strong>PixVerse</strong></div></div></div></div>`;
    content+=result(t('KEY RECOMMENDATION','核心建议'),t('Lead with shareable templates.','以易传播模板，撬动首轮获客。'),t('Pair a clear hero feature with creator-led launch campaigns.','聚焦核心功能，结合 Creator 合作与上线 Campaign。'));
    content+=heading(t('PROPOSED ACQUISITION LOOP','建议的获客闭环'))+flow(t(['Discover a demo','Try a template','Create & share'],['社媒看见效果','进入模板创作','分享作品传播']));
    content+=`<details class="research-method"><summary>${t('Behind the recommendation: 8 research lenses','建议背后：8 个研究维度')} <span>＋</span></summary><div class="lens-grid">${t(['Starting resources','Resource allocation','Initial validation','Growth inflection','Growth mechanism','Distribution','Retention & reuse','Commercial validation'],['起点资源','资源投入','首轮验证','增长拐点','增长机制','传播验证','长期运营','商业验证']).map((x,i)=>`<span><small>0${i+1}</small>${x}</span>`).join('')}</div></details>`;
    note=t('My contribution: research framework, benchmarking and recommendations presented to the strategy team.','个人贡献：搭建框架、竞品对标与策略建议，并向战略团队汇报。');
  }else if(id==='enterprise'){
    title=t('Turning AI capability into a business offering.','让 AI 能力，成为企业产品。');
    content+=flow(t(['Model capability','Product packaging','Enterprise use'],['模型能力','产品化包装','企业应用']));
    content+=`<div class="research-tiles">${t([['01','Product design','Use cases · Features · Configuration'],['02','Pricing benchmark','Cost / second · Tiers · Entitlements'],['03','Customer support','Tools · Channels · Service models']],[['01','产品化研究','场景 · 功能 · 企业配置'],['02','定价对标','每秒成本 · 档位 · 权益'],['03','客服机制','工具 · 渠道 · 服务模式']]).map(([num,a,b])=>`<div><span>${num}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;
    content+=result(t('RESEARCH OUTPUT','研究产出'),t('B2B product & operating recommendations','B2B 产品与运营建议'),t('Product-packaging benchmarks, comparable pricing and a hybrid AI-agent + human support proposal.','形成产品包装对标、可比定价参考，并提出「客服 Agent ＋ 人工」支持方案。'));
    note=t('My contribution: competitor research and synthesis supporting B2B strategy discussions.','个人贡献：竞品研究与综合分析，为 B2B 战略讨论提供参考。');
  }else if(id==='ordinary'){
    title=t('One connected skincare journey.','连接线下发现与线上建议。');
    content+=`<div class="concept-board"><div class="concept-equation">2<span>+</span>1</div><p>${t('An AI-enabled growth concept for The Ordinary','为 The Ordinary 设计 AI 增长概念')}</p><div class="concept-touchpoints"><div><span>${t('OFFLINE / 01','线下 / 01')}</span><h3>AI Lab</h3></div><div><span>${t('OFFLINE / 02','线下 / 02')}</span><h3>${t('AI retail shelf','AI 智能货架')}</h3></div><div><span>${t('ONLINE / 01','线上 / 01')}</span><h3>${t('Product advisor','在线产品顾问')}</h3></div></div></div>`;
    content+=result(t('TEAM DELIVERABLE','团队产出'),t('An integrated AI growth proposal','AI 驱动的整合增长方案'),t('Competitive positioning + connected customer touchpoints.','竞品定位分析 ＋ 线上线下一体化体验设计。'));
    note=t('My contribution: competitive analysis and experience framework. Concept proposal by a four-person case-competition team.','个人贡献：竞品分析与体验框架。四人团队案例竞赛概念方案。');
  }else{
    title=t('Four cases. Multiple business perspectives.','四个案例，多维商业判断。');
    content+=`<div class="business-cases">${t([['Tencent AI','TECHNOLOGY'],['Volkswagen','MOBILITY'],['Maxim’s Cakes','CONSUMER'],['Bistro Concept','HOSPITALITY']],[['腾讯 AI','科技'],['大众汽车','汽车'],['美心蛋糕','消费品牌'],['Bistro Concept','餐饮']]).map(([a,b])=>`<div><span>${b}</span><h3>${a}</h3></div>`).join('')}</div>`;
    content+=heading(t('ANALYTICAL LENSES','分析视角'))+flow(t(['Market context','Business models','Strategy & operations'],['市场环境','商业模式','战略与运营']));
    content+=result(t('DELIVERABLES','项目产出'),t('Recommendations + case presentations','分析建议 ＋ 案例汇报'),t('Developed recommendations, tested financial feasibility and refined the business case through feedback.','形成建议，结合财务分析检验可行性，并根据汇报反馈完善方案。'));
    note=t('HKU coursework using Asia Case Research Centre materials.','基于亚洲案例研究中心资料开展的香港大学课程项目。');
  }
  document.getElementById('dialog-content').innerHTML=`<span class="dialog-meta">${project.meta}</span><h2 class="dialog-title" id="dialog-title">${title}</h2><div class="project-visuals">${content}</div><p class="dialog-note">${note}</p>`;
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
