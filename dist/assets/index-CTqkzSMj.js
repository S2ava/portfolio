import{j as t,m as M,u as H,a as A}from"./motion-D-tBpo6h.js";import{l as ye,r as x,c as o,p as ce,R as ve,Q as je}from"./styles-CxuiFLEg.js";import{r as we}from"./vendor-Cr9NFuaz.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const d of r.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();var R={},Y=we;R.createRoot=Y.createRoot,R.hydrateRoot=Y.hydrateRoot;const ke={accent:"#c8f542",accentA1:"rgba(200,245,66,0.1)",accentA15:"rgba(200,245,66,0.15)",accentA2:"rgba(200,245,66,0.2)",accentA25:"rgba(200,245,66,0.25)",accentA3:"rgba(200,245,66,0.3)",accentA4:"rgba(200,245,66,0.4)",accentA6:"rgba(200,245,66,0.6)",bg:"#0a0a0a",surface:"#141414",formInput:"#0a0a0a",text:"#f5f2ed",textMuted:"rgba(245,242,237,0.5)",textFaint:"rgba(245,242,237,0.3)",textSubtle:"rgba(245,242,237,0.25)",textPlaceholder:"rgba(245,242,237,0.18)",border:"rgba(255,255,255,0.08)",borderStrong:"rgba(255,255,255,0.15)",navBg:"rgba(10,10,10,0.92)",navBorder:"rgba(255,255,255,0.06)",cardGradient:"linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.1) 50%, transparent 100%)",mobileMenu:"#0a0a0a",headlineStroke:"rgba(245,242,237,0.3)",scrollTrack:"#0a0a0a",scrollThumb:"#333",isDark:!0},$e={accent:"#7c3aed",accentA1:"rgba(124,58,237,0.1)",accentA15:"rgba(124,58,237,0.15)",accentA2:"rgba(124,58,237,0.2)",accentA25:"rgba(124,58,237,0.25)",accentA3:"rgba(124,58,237,0.3)",accentA4:"rgba(124,58,237,0.4)",accentA6:"rgba(124,58,237,0.6)",bg:"#f5f2ed",surface:"#ece9e1",formInput:"#ffffff",text:"#0d0d0a",textMuted:"rgba(13,13,10,0.6)",textFaint:"rgba(13,13,10,0.45)",textSubtle:"rgba(13,13,10,0.32)",textPlaceholder:"rgba(13,13,10,0.28)",border:"rgba(0,0,0,0.1)",borderStrong:"rgba(0,0,0,0.22)",navBg:"rgba(245,242,237,0.95)",navBorder:"rgba(0,0,0,0.08)",cardGradient:"linear-gradient(to top, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.05) 50%, transparent 100%)",mobileMenu:"#f5f2ed",headlineStroke:"rgba(13,13,10,0.2)",scrollTrack:"#e8e5de",scrollThumb:"#aaa",isDark:!1};function de(e,n){return{...n?ke:$e,dark:"#0a0a0a",fontDisplay:e==="ua"?"'Oswald', sans-serif":"'Bebas Neue', cursive",fontBody:"'DM Sans', sans-serif",headlineLineHeight:e==="ua"?"1.05":"0.92"}}de("en",!0);const Le=ye`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html {
    scroll-behavior: smooth;
    background: ${({theme:e})=>e.bg};
  }

  body {
    background: ${({theme:e})=>e.bg};
    color: ${({theme:e})=>e.text};
    font-family: ${({theme:e})=>e.fontBody};
    font-weight: 300;
    overflow-x: hidden;
    transition: background 0.3s, color 0.3s;
  }

  h1, h2, h3, h4, h5, h6, p, span, li {
    overflow-wrap: break-word;
    word-break: break-word;
  }

  /* Prevent iOS auto-zoom on input focus */
  input, textarea, select {
    font-size: 16px;
  }

  ::selection {
    background: ${({theme:e})=>e.accent};
    color: ${({theme:e})=>e.dark};
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${({theme:e})=>e.scrollTrack}; }
  ::-webkit-scrollbar-thumb { background: ${({theme:e})=>e.scrollThumb}; border-radius: 2px; }
  ::-webkit-scrollbar-thumb:hover { background: #c8f542; }

  a { text-decoration: none; color: inherit; }
`,pe={en:{navbar:{links:["Work","Process","Pricing","Contact"],cta:"Get a quote"},hero:{badge:"Available for new projects",line1:"Websites",line2:"for small",line3:"Business",cta:"Start your project",desc:"I build fast, modern one-page websites for small businesses. Flat fee, no surprises.",stats:[{num:"48h",label:"Delivery"},{num:"$399",label:"Flat fee"},{num:"$0",label:"Monthly fees"}]},ticker:{items:["React & Next.js","Mobile-first design","Live in 48 hours","$399 flat fee","No monthly fees","Custom domain ready","SEO optimized","No templates. Ever."]},work:{title:"Work",count:"Selected work"},process:{title:"How it works",steps:[{day:"Day 1",time:"Morning",title:"Fill the form",desc:"Tell me about your business — name, niche, existing site, logo, photos, color preferences. Takes 10 minutes."},{day:"Day 1",time:"Afternoon",title:"50% payment & kick-off",desc:"I confirm details and send a payment link. Once the $200 deposit lands, I start building immediately."},{day:"Day 2",time:"Morning",title:"Live preview",desc:"You get a Vercel preview link — open on your phone and desktop. 2 rounds included. Revisions: One round = you send me one list of changes, I fix everything at once."},{day:"Day 2",time:"Evening",title:"Go live",desc:"You approve, pay the remaining $199, I connect your domain. Done."}]},testimonials:{title:"Testimonials"},pricing:{title:"Pricing",subtitle:"$399 flat. No subscriptions, no hidden fees, no hourly surprises. You pay once, you own it.",cta:"Start your project",items:["Custom one-page website","React — real code, not a builder","Mobile-first, fully responsive","Custom domain connected","SEO basics (title, meta, speed)","Contact form or booking button","2 rounds of revisions included","Delivered in 48 hours"]},contact:{label:"Get in touch",line1:"READY TO GO",line2:"LIVE?",telegram:"Have questions? Contact me on Telegram:"},form:{steps:["Basic Info","Design","Final Details"],step1:{title:"Tell me about your business",name:{label:"Full Name",placeholder:"John Smith"},phone:{label:"Phone Number",placeholder:"+1 234 567 8900"},business:{label:"Business Name",placeholder:"Apex Auto Spa"},niche:{label:"What Do You Do",placeholder:"Car detailing / Barbershop / Fitness trainer"},location:{label:"City and Country",placeholder:"Los Angeles, USA"},hasWebsite:{label:"Do You Already Have a Website?",yes:"Yes",no:"No"},websiteUrl:{label:"Current Website URL",placeholder:"https://yoursite.com"}},step2:{title:"Design preferences",hasLogo:{label:"Do You Have a Logo?",yes:"Yes",no:"No",inProgress:"In progress"},hasPhotos:{label:"Do You Have Photos for the Site?",yes:"Yes",no:"No",later:"Will provide later",hint:"Professional photos make a big difference. If you don't have any yet, I can use stock photos."},colors:{label:"Color Preferences",placeholder:"I like dark and minimalist / something like apple.com / green and white"},references:{label:"Reference Websites You Like",placeholder:`https://example.com — I like the layout
https://site2.com — good colors`},textContent:{label:"Text Content Preferences",placeholder:"I have my own text ready / please write it based on my niche / keep it short and punchy"}},step3:{title:"Almost done!",visitorAction:{label:"What Should Visitors Do on Your Site?",options:["Call me","WhatsApp me","Book online","Fill a form","Visit my location","Other"]},notes:{label:"Anything Else You Want Me to Know?",placeholder:"Special requirements, deadline, anything important"},files:{label:"Attach Logo and / or Photos",dropzone:"Drop files here or click to upload",hint:"Up to 5 files, max 5 MB each · Images and PDF"}},buttons:{next:"Next →",back:"← Back",submit:"Send My Brief",sending:"Sending…"},required:"Required",success:{title:"Brief received!",message:"I'll review your project details and get back to you within 2 hours. Keep an eye on your inbox."},error:"Something went wrong. Please try again or email me directly.",fileTooLarge:"File too large (max 5 MB)",tooManyFiles:"Maximum 5 files allowed"},footer:{copyright:"© 2025 Viacheslav Hrobovyi",builtWith:""}},ua:{navbar:{links:["Роботи","Процес","Ціни","Контакт"],cta:"Отримати ціну"},hero:{badge:"Відкритий до нових проектів",line1:"Сайти",line2:"для малого",line3:"Бізнесу",cta:"Розпочати проект",desc:"Я будую швидкі, сучасні односторінкові сайти для малого бізнесу. Фіксована ціна, без сюрпризів.",stats:[{num:"48г",label:"Доставка"},{num:"$399",label:"Фіксована ціна"},{num:"$0",label:"Місячних платежів"}]},ticker:{items:["React & Next.js","Mobile-first дизайн","Онлайн за 48 годин","Ціна $399","Без щомісячних платежів","Підключення домену","SEO оптимізація","Без шаблонів. Ніколи."]},work:{title:"Роботи",count:"Вибрані роботи"},process:{title:"Як це працює",steps:[{day:"День 1",time:"Ранок",title:"Заповни форму",desc:"Розкажи про свій бізнес — назва, ніша, поточний сайт, логотип, фото, кольорові вподобання. Займає 10 хвилин."},{day:"День 1",time:"Після обіду",title:"Оплата 50% та старт",desc:"Я підтверджую деталі та надсилаю посилання для оплати. Як тільки надходить депозит $200, я починаю будувати одразу."},{day:"День 2",time:"Ранок",title:"Попередній перегляд",desc:"Ти отримуєш посилання на Vercel — відкрий на телефоні та комп'ютері. 2 раунди включено. Правки: один раунд = ти надсилаєш один список змін, я виправляю все одразу."},{day:"День 2",time:"Вечір",title:"Запуск",desc:"Ти схвалюєш, сплачуєш решту $199, я підключаю домен. Готово."}]},testimonials:{title:"Відгуки"},pricing:{title:"Ціни",subtitle:"$399 фіксовано. Без підписок, прихованих платежів та погодинних сюрпризів. Платиш раз — маєш свій сайт.",cta:"Розпочати проект",items:["Односторінковий сайт на замовлення","React — реальний код, не конструктор","Mobile-first, повністю адаптивний","Підключення власного домену","Базове SEO (title, meta, швидкість)","Контактна форма або кнопка бронювання","2 раунди правок включено","Доставка за 48 годин"]},contact:{label:"Зв'яжіться",line1:"ГОТОВІ ДО",line2:"ЗАПУСКУ?",telegram:"Є питання? Пишіть у Telegram:"},form:{steps:["Основне","Дизайн","Фінал"],step1:{title:"Розкажи про свій бізнес",name:{label:"Повне ім'я",placeholder:"Іван Петренко"},phone:{label:"Номер телефону",placeholder:"+380 67 123 4567"},business:{label:"Назва бізнесу",placeholder:"Apex Auto Spa"},niche:{label:"Чим займаєтесь",placeholder:"Автомийка / Барбершоп / Фітнес-тренер"},location:{label:"Місто та країна",placeholder:"Київ, Україна"},hasWebsite:{label:"Чи є у вас вже сайт?",yes:"Так",no:"Ні"},websiteUrl:{label:"Адреса поточного сайту",placeholder:"https://yoursite.com"}},step2:{title:"Дизайн-вподобання",hasLogo:{label:"Чи є у вас логотип?",yes:"Так",no:"Ні",inProgress:"В процесі"},hasPhotos:{label:"Чи є у вас фотографії для сайту?",yes:"Так",no:"Ні",later:"Надам пізніше",hint:"Професійні фото роблять великий вплив. Якщо поки немає — можу використати стокові."},colors:{label:"Кольорові вподобання",placeholder:"Темний і мінімалістичний / щось схоже на apple.com / зелений і білий"},references:{label:"Посилання на сайти, які подобаються",placeholder:`https://example.com — подобається макет
https://site2.com — гарні кольори`},textContent:{label:"Вподобання щодо тексту на сайті",placeholder:"Маю власний текст / напишіть самі / коротко і по суті"}},step3:{title:"Майже готово!",visitorAction:{label:"Що мають робити відвідувачі на сайті?",options:["Зателефонувати","WhatsApp","Онлайн-запис","Заповнити форму","Знайти адресу","Інше"]},notes:{label:"Що ще важливо знати?",placeholder:"Особливі побажання, дедлайн, будь-яка важлива інформація"},files:{label:"Прикріпи логотип та / або фото",dropzone:"Перетягни файли або натисни для завантаження",hint:"До 5 файлів, макс. 5 МБ кожен · Зображення та PDF"}},buttons:{next:"Далі →",back:"← Назад",submit:"Надіслати бриф",sending:"Надсилання…"},required:"Обов'язково",success:{title:"Бриф отримано!",message:"Я переглянy деталі проекту та відповім протягом 2 годин. Слідкуй за поштою."},error:"Щось пішло не так. Спробуйте ще раз або напишіть мені на email.",fileTooLarge:"Файл надто великий (макс. 5 МБ)",tooManyFiles:"Максимум 5 файлів"},footer:{copyright:"© 2025 В'ячеслав Гробовий",builtWith:""}}},xe=x.createContext(null);function Ce({children:e}){const[n,i]=x.useState("en"),[a,s]=x.useState(!0);function r(){i(c=>c==="en"?"ua":"en")}function d(){s(c=>!c)}return t.jsx(xe.Provider,{value:{lang:n,t:pe[n],toggle:r,isDark:a,toggleTheme:d},children:e})}function L(){return x.useContext(xe)}function he({size:e=22}){return t.jsx("svg",{width:e,height:Math.round(e*.75),viewBox:"0 0 24 18",fill:"none","aria-hidden":"true",children:t.jsx("path",{d:"M1.5 1.5L12 16.5L22.5 1.5",stroke:"currentColor",strokeWidth:"2.8",strokeLinecap:"round",strokeLinejoin:"round"})})}const _=[{label:"Instagram",href:"https://www.instagram.com/_s2ava?igsh=MXRuM2hyYWRzazVxbw%3D%3D&utm_source=qr",icon:t.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:[t.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5"}),t.jsx("circle",{cx:"12",cy:"12",r:"4"}),t.jsx("circle",{cx:"17.5",cy:"6.5",r:"1.2",fill:"currentColor",stroke:"none"})]})},{label:"TikTok",href:"https://www.tiktok.com/@s2ava27?_r=1&_t=ZS-94eoOIyFABw",icon:t.jsx("svg",{width:"16",height:"17",viewBox:"0 0 24 24",fill:"currentColor",children:t.jsx("path",{d:"M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.18 8.18 0 0 0 4.84 1.56V6.84a4.85 4.85 0 0 1-1.07-.15z"})})},{label:"LinkedIn",href:"https://www.linkedin.com/in/viacheslav-hrobovyi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",icon:t.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"currentColor",children:[t.jsx("path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"}),t.jsx("circle",{cx:"4",cy:"4",r:"2"})]})},{label:"Telegram",href:"https://t.me/s2ava_2",icon:t.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"currentColor",children:t.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8-1.7 8c-.12.57-.46.71-.93.44l-2.58-1.9-1.24 1.2c-.14.14-.26.26-.53.26l.19-2.66 4.88-4.41c.21-.19-.05-.29-.33-.1L7.38 14.26l-2.54-.77c-.55-.17-.56-.56.12-.83l9.38-3.62c.47-.17.87.11.7.76z"})})},{label:"WhatsApp",href:"https://wa.me/34621438648",icon:t.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"currentColor",children:t.jsx("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"})})}],Se=o.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  transition: transform 0.35s ease, background 0.3s, border-color 0.3s;
  transform: translateY(${({$hidden:e})=>e?"-100%":"0"});

  ${({$scrolled:e,theme:n})=>e&&`
    background: ${n.navBg};
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid ${n.navBorder};
  `}

  @media (max-width: 768px) {
    padding: 20px 24px;
  }
`,Ae=o.span`
  color: ${({theme:e})=>e.accent};
  display: flex;
  align-items: center;
`,Me=o.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 22px;
  letter-spacing: 0.08em;
  color: ${({theme:e})=>e.text};
  cursor: pointer;

  span {
    color: ${({theme:e})=>e.accent};
  }
`,ze=o.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    display: none;
  }
`,Te=o.a`
  font-size: 13px;
  color: ${({theme:e})=>e.textMuted};
  transition: color 0.2s;

  &:hover {
    color: ${({theme:e})=>e.text};
  }
`,Ie=o.div`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 900px) {
    display: none;
  }
`,De=o.a`
  color: ${({theme:e})=>e.textFaint};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s, transform 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
    transform: translateY(-2px);
  }
`,Be=o.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 6px;
  }
`,q=o.button`
  background: transparent;
  border: 1px solid ${({theme:e})=>e.border};
  color: ${({theme:e})=>e.textMuted};
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
  flex-shrink: 0;

  &:hover {
    color: ${({theme:e})=>e.accent};
    border-color: ${({theme:e})=>e.accentA4};
  }
`,Ee=o.button`
  background: transparent;
  border: 1px solid ${({theme:e})=>e.border};
  color: ${({theme:e})=>e.textMuted};
  font-size: 12px;
  font-family: ${({theme:e})=>e.fontBody};
  letter-spacing: 0.08em;
  padding: 6px 12px;
  border-radius: 100px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
    border-color: ${({theme:e})=>e.accentA4};
  }
`,Fe=o.a`
  background: ${({theme:e})=>e.accent};
  color: ${({theme:e})=>e.dark};
  font-size: 13px;
  font-weight: 500;
  padding: 10px 22px;
  border-radius: 100px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }

  @media (max-width: 768px) {
    display: none;
  }
`,We=o.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: ${({theme:e})=>e.text};

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,Pe=o.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.mobileMenu};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  z-index: 200;
`,Re=o.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({theme:e})=>e.text};
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
`,Oe=o.a`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 48px;
  color: ${({theme:e})=>e.text};
  letter-spacing: 0.02em;
  transition: color 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
  }
`,Ne=o.a`
  background: ${({theme:e})=>e.accent};
  color: ${({theme:e})=>e.dark};
  font-size: 15px;
  font-weight: 500;
  padding: 14px 32px;
  border-radius: 100px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`,He=o.div`
  display: flex;
  align-items: center;
  gap: 24px;
`,Ye=o.a`
  color: ${({theme:e})=>e.textFaint};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
  }
`,_e=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,qe=o.button`
  background: transparent;
  border: 1px solid ${({theme:e})=>e.border};
  color: ${({theme:e})=>e.textMuted};
  font-size: 14px;
  font-family: ${({theme:e})=>e.fontBody};
  letter-spacing: 0.08em;
  padding: 8px 20px;
  border-radius: 100px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
    border-color: ${({theme:e})=>e.accentA4};
  }
`,V=["work","process","pricing","contact"];function U(){return t.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[t.jsx("circle",{cx:"12",cy:"12",r:"4"}),t.jsx("line",{x1:"12",y1:"2",x2:"12",y2:"5"}),t.jsx("line",{x1:"12",y1:"19",x2:"12",y2:"22"}),t.jsx("line",{x1:"4.22",y1:"4.22",x2:"6.34",y2:"6.34"}),t.jsx("line",{x1:"17.66",y1:"17.66",x2:"19.78",y2:"19.78"}),t.jsx("line",{x1:"2",y1:"12",x2:"5",y2:"12"}),t.jsx("line",{x1:"19",y1:"12",x2:"22",y2:"12"}),t.jsx("line",{x1:"4.22",y1:"19.78",x2:"6.34",y2:"17.66"}),t.jsx("line",{x1:"17.66",y1:"6.34",x2:"19.78",y2:"4.22"})]})}function G(){return t.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:t.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Ve(){const[e,n]=x.useState(!1),[i,a]=x.useState(!1),[s,r]=x.useState(!1),d=x.useRef(0),{lang:c,t:p,toggle:g,isDark:w,toggleTheme:I}=L();return x.useEffect(()=>{function f(){const h=window.scrollY;n(h>40),h>d.current&&h>80?a(!0):a(!1),d.current=h}return window.addEventListener("scroll",f,{passive:!0}),()=>window.removeEventListener("scroll",f)},[]),t.jsxs(t.Fragment,{children:[t.jsxs(Se,{$scrolled:e,$hidden:i,children:[t.jsxs(Me,{href:"#",children:[t.jsx(Ae,{children:t.jsx(he,{size:20})}),"VIACHESLAV",t.jsx("span",{children:"."})]}),t.jsx(ze,{children:p.navbar.links.map((f,h)=>t.jsx(Te,{href:`#${V[h]}`,children:f},h))}),t.jsx(Ie,{children:_.map(f=>t.jsx(De,{href:f.href,target:"_blank",rel:"noopener noreferrer","aria-label":f.label,children:f.icon},f.label))}),t.jsxs(Be,{children:[t.jsx(q,{onClick:I,"aria-label":"Toggle theme",children:w?t.jsx(U,{}):t.jsx(G,{})}),t.jsx(Ee,{onClick:g,children:c==="en"?"UA":"EN"}),t.jsx(Fe,{href:"#contact",children:p.navbar.cta}),t.jsx(We,{onClick:()=>r(!0),"aria-label":"Open menu",children:t.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[t.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),t.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),t.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})})]})]}),s&&t.jsxs(Pe,{children:[t.jsx(Re,{onClick:()=>r(!1),"aria-label":"Close menu",children:t.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[t.jsx("line",{x1:"4",y1:"4",x2:"20",y2:"20",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),t.jsx("line",{x1:"20",y1:"4",x2:"4",y2:"20",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),p.navbar.links.map((f,h)=>t.jsx(Oe,{href:`#${V[h]}`,onClick:()=>r(!1),children:f},h)),t.jsx(Ne,{href:"#contact",onClick:()=>r(!1),children:p.navbar.cta}),t.jsx(He,{children:_.map(f=>t.jsx(Ye,{href:f.href,target:"_blank",rel:"noopener noreferrer","aria-label":f.label,children:f.icon},f.label))}),t.jsxs(_e,{children:[t.jsx(q,{onClick:I,"aria-label":"Toggle theme",children:w?t.jsx(U,{}):t.jsx(G,{})}),t.jsx(qe,{onClick:g,children:c==="en"?"UA":"EN"})]})]})]})}const Ue=[{x:"4%",y:"8%",s:1,o:.7,dur:8,del:0,ax:22,ay:38},{x:"11%",y:"23%",s:2,o:.55,dur:7,del:1.4,ax:-30,ay:42},{x:"18%",y:"51%",s:1,o:.6,dur:9,del:3.2,ax:26,ay:-44},{x:"24%",y:"76%",s:2,o:.5,dur:8,del:.6,ax:-20,ay:-36},{x:"29%",y:"14%",s:1,o:.65,dur:10,del:2,ax:34,ay:30},{x:"35%",y:"40%",s:2,o:.45,dur:7,del:4.5,ax:-28,ay:40},{x:"40%",y:"88%",s:1,o:.55,dur:9,del:1.1,ax:18,ay:-38},{x:"46%",y:"31%",s:2,o:.5,dur:8,del:3.7,ax:32,ay:-32},{x:"52%",y:"62%",s:1,o:.6,dur:7,del:.3,ax:-24,ay:44},{x:"57%",y:"7%",s:2,o:.55,dur:10,del:2.6,ax:-36,ay:28},{x:"63%",y:"45%",s:1,o:.5,dur:8,del:1.8,ax:20,ay:-40},{x:"69%",y:"79%",s:2,o:.45,dur:9,del:4,ax:30,ay:-30},{x:"74%",y:"19%",s:1,o:.65,dur:7,del:.9,ax:-26,ay:36},{x:"80%",y:"55%",s:2,o:.5,dur:10,del:2.3,ax:-34,ay:42},{x:"86%",y:"33%",s:1,o:.6,dur:8,del:3.5,ax:28,ay:-38},{x:"92%",y:"70%",s:2,o:.45,dur:9,del:1.6,ax:-22,ay:-44},{x:"97%",y:"12%",s:1,o:.55,dur:7,del:5.2,ax:-30,ay:32},{x:"8%",y:"92%",s:2,o:.4,dur:10,del:.5,ax:24,ay:-28},{x:"48%",y:"93%",s:1,o:.45,dur:8,del:2.9,ax:-18,ay:-34},{x:"78%",y:"90%",s:2,o:.4,dur:9,del:4.2,ax:20,ay:-40},{x:"15%",y:"4%",s:3,o:.3,dur:11,del:1.7,ax:38,ay:30},{x:"33%",y:"59%",s:3,o:.25,dur:12,del:3,ax:-32,ay:-36},{x:"55%",y:"83%",s:3,o:.28,dur:10,del:.8,ax:28,ay:-42},{x:"71%",y:"36%",s:3,o:.22,dur:13,del:2.1,ax:-40,ay:26},{x:"88%",y:"85%",s:3,o:.25,dur:11,del:4.8,ax:-26,ay:-30},{x:"20%",y:"30%",s:5,o:.07,dur:16,del:1.2,ax:18,ay:20},{x:"60%",y:"20%",s:4,o:.08,dur:14,del:2.8,ax:-20,ay:16},{x:"42%",y:"68%",s:5,o:.06,dur:15,del:.4,ax:14,ay:-18},{x:"83%",y:"52%",s:4,o:.07,dur:17,del:3.6,ax:-16,ay:22}],Ge=o.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 40px 80px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    justify-content: flex-start;
    padding: 110px 24px 60px;
    min-height: 100svh;
  }
`,Xe=o(M.div)`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse 75% 60% at 50% 45%,
    ${({theme:e})=>e.accentA1} 0%,
    transparent 70%
  );
`,Ke=o(M.div)`
  position: absolute;
  left: ${({$x:e})=>e};
  top: ${({$y:e})=>e};
  width: ${({$s:e})=>e}px;
  height: ${({$s:e})=>e}px;
  border-radius: 50%;
  background: ${({theme:e})=>e.accent};
  opacity: ${({$o:e})=>e};
  pointer-events: none;
`,Ze=o(M.div)`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({theme:e})=>e.accentA1};
  border: 1px solid ${({theme:e})=>e.accentA25};
  color: ${({theme:e})=>e.accent};
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 6px 16px;
  border-radius: 100px;
  width: fit-content;
  margin-bottom: 28px;
`,Qe=o.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({theme:e})=>e.accent};
  flex-shrink: 0;
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.8); }
  }
`,Je=o.h1`
  font-family: ${({theme:e})=>e.fontDisplay};
  line-height: ${({theme:e})=>e.headlineLineHeight||"0.92"};
  letter-spacing: 0.01em;
`,et=o(M.span)`
  font-size: clamp(72px, 11vw, 155px);
  color: ${({theme:e})=>e.text};
  display: block;
`,tt=o(M.span)`
  font-size: clamp(72px, 11vw, 155px);
  color: transparent;
  -webkit-text-stroke: 1.5px ${({theme:e})=>e.headlineStroke};
  display: block;
`,ot=o(M.span)`
  font-size: clamp(72px, 11vw, 155px);
  color: ${({theme:e})=>e.accent};
  display: block;
`,nt=o.div`
  margin-top: 36px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
`,rt=o(M.div)`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: flex-start;
`,it=o.p`
  font-size: 16px;
  line-height: 1.7;
  color: ${({theme:e})=>e.textMuted};
  max-width: 420px;
`,st=o.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: ${({theme:e})=>e.accent};
  color: ${({theme:e})=>e.dark};
  font-size: 14px;
  font-weight: 500;
  padding: 14px 28px;
  border-radius: 100px;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(200, 245, 66, 0.22);
  }
`,at=o(M.div)`
  display: flex;
  gap: 40px;

  @media (max-width: 480px) {
    gap: 24px;
  }
`,lt=o.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  cursor: default;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    align-items: flex-start;
  }
`,ct=o.div`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 42px;
  color: ${({theme:e})=>e.accent};
  line-height: 1;
`,dt=o.div`
  font-size: 12px;
  color: ${({theme:e})=>e.textFaint};
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-top: 2px;
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
  }
`,pt=o.div`
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`,xt=o.div`
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, transparent, ${({theme:e})=>e.accent});
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: ${({theme:e})=>e.accent};
    animation: scrollDot 2s ease-in-out infinite;
  }

  @keyframes scrollDot {
    0%   { top: -6px; opacity: 1; }
    100% { top: 40px; opacity: 0; }
  }
`,k={initial:{opacity:0,y:40},animate:{opacity:1,y:0}};function ht(){const{t:e}=L(),n=H(0),i=H(0),a=typeof window<"u"?window.innerWidth:1920,s=typeof window<"u"?window.innerHeight:1080,r=A(n,[0,a],[-40,40]),d=A(i,[0,s],[-40,40]),c=A(n,[0,a],[-4,4]),p=A(i,[0,s],[-2,2]),g=A(n,[0,a],[-7,7]),w=A(i,[0,s],[-4,4]),I=A(n,[0,a],[-11,11]),f=A(i,[0,s],[-6,6]);return x.useEffect(()=>{function h(C){n.set(C.clientX),i.set(C.clientY)}return window.addEventListener("mousemove",h),()=>window.removeEventListener("mousemove",h)},[n,i]),t.jsxs(Ge,{children:[t.jsx(Xe,{style:{x:r,y:d}}),Ue.map((h,C)=>t.jsx(Ke,{$x:h.x,$y:h.y,$s:h.s,$o:h.o,animate:{y:[0,h.ay,0],x:[0,h.ax,0]},transition:{duration:h.dur,delay:h.del,repeat:1/0,ease:"easeInOut"}},C)),t.jsxs(Ze,{initial:k.initial,animate:k.animate,transition:{duration:.6,delay:0},children:[t.jsx(Qe,{}),e.hero.badge]}),t.jsxs(Je,{children:[t.jsx(et,{style:{x:c,y:p},initial:k.initial,animate:k.animate,transition:{duration:.6,delay:.1},children:e.hero.line1}),t.jsx(tt,{style:{x:g,y:w},initial:k.initial,animate:k.animate,transition:{duration:.6,delay:.2},children:e.hero.line2}),t.jsx(ot,{style:{x:I,y:f},initial:k.initial,animate:k.animate,transition:{duration:.6,delay:.3},children:e.hero.line3})]}),t.jsxs(nt,{children:[t.jsxs(rt,{initial:k.initial,animate:k.animate,transition:{duration:.6,delay:.4},children:[t.jsx(it,{children:e.hero.desc}),t.jsxs(st,{href:"#contact",children:[e.hero.cta,t.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:t.jsx("path",{d:"M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),t.jsx(at,{initial:k.initial,animate:k.animate,transition:{duration:.6,delay:.5},children:e.hero.stats.map((h,C)=>t.jsxs(lt,{children:[t.jsx(ct,{children:h.num}),t.jsx(dt,{children:h.label})]},C))})]}),t.jsx(pt,{children:t.jsx(xt,{})})]})}const ut=ce`
  from { transform: translateX(0); }
  to   { transform: translateX(-33.333%); }
`,ft=o.div`
  background: ${({theme:e})=>e.accent};
  overflow: hidden;
  padding: 14px 0;
`,gt=o.div`
  display: flex;
  gap: 60px;
  width: max-content;
  animation: ${ut} 20s linear infinite;
`,mt=o.span`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 18px;
  letter-spacing: 0.12em;
  color: ${({theme:e})=>e.dark};
  white-space: nowrap;
`,bt=o.span`
  font-size: 12px;
  color: rgba(10, 10, 10, 0.4);
  margin: 0 0px;
  display: flex;
  align-items: center;
`;function yt(){const{t:e}=L(),n=e.ticker.items,i=[...n,...n,...n];return t.jsx(ft,{children:t.jsx(gt,{children:i.map((a,s)=>t.jsxs(mt,{children:[a,t.jsx(bt,{children:" ✦ "})]},s))})})}const ue=[{id:1,niche:"Auto Detailing",name:"Apex Auto Spa",description:"Premium car detailing site with fullscreen hero, service packages, gallery and booking CTA.",tags:["React","Dark theme","Booking CTA"],image:"/projects/car-detailing.png",link:"https://apex-auto-spa.vercel.app/",featured:!0,accentColor:"#d4a843"},{id:2,niche:"Real Estate",name:"ModernaCasa",description:"Property services site with services grid, multilingual support and lead capture.",tags:["React","Services grid","Lead form"],image:"/projects/modernacasa.png",link:"https://modernacasa.es/",featured:!1,accentColor:"#a0c4ff"},{id:3,niche:"Online Education",name:"Speaksy English School",description:"Online English school landing with course packages, pricing and free trial CTA.",tags:["React","Light theme","Pricing"],image:"/projects/online-english-school.png",link:"https://speaksy.com.ua",featured:!1,accentColor:"#b39ddb"},{id:4,niche:"Tree Services",name:"Everoak Tree Services",description:"Local service business site with trust signals, reviews section and free quote form.",tags:["React","Local SEO","Quote form"],image:"/projects/tree-services.png",link:"https://everoak-tree-services.vercel.app/",featured:!1,accentColor:"#81c784"},{id:5,niche:"Web Agency",name:"TechLoom",description:"Agency site with bold dark hero, portfolio section and contact form.",tags:["React","Dark theme","Portfolio"],image:"/projects/techloom.png",link:"https://techloom-598k.vercel.app/",featured:!1,accentColor:"#c8f542"},{id:6,niche:"Energy Company",name:"TradeEnergoService",description:"Corporate site for an energy sector company with services overview and contact CTA.",tags:["React","Corporate","B2B"],image:"/projects/tradeenergoservis.png",link:"http://tradeenergoservis.com.ua/",featured:!1,accentColor:"#ff8a65"}],vt=o.section`
  padding: 100px 40px;

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`,jt=o.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid ${({theme:e})=>e.border};
  padding-bottom: 24px;
  margin-bottom: 50px;
`,wt=o.h2`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: 0.02em;
  color: ${({theme:e})=>e.text};
`,kt=o.span`
  font-size: 13px;
  color: ${({theme:e})=>e.textFaint};
  letter-spacing: 0.05em;
  text-transform: uppercase;
`,$t=o.a`
  position: relative;
  width: 100%;
  height: clamp(320px, 45vw, 560px);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  margin-bottom: 2px;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
  display: block;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover img {
    transform: scale(1.04);
  }
`,Lt=o.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(5, 1fr);
  }
`,Ct=o.a`
  position: relative;
  height: clamp(180px, 20vw, 300px);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
  display: block;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover img {
    transform: scale(1.04);
  }
`,X=o.img.attrs({loading:"lazy",decoding:"async"})`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
`,K=o.div`
  position: absolute;
  inset: 0;
  background: ${({theme:e})=>e.cardGradient};
  pointer-events: none;
`,Z=o.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: ${({$hovered:e})=>e?1:0};
  transition: opacity 0.3s;
  background: radial-gradient(
    circle at center,
    ${({$color:e})=>e}30 0%,
    transparent 70%
  );
`,Q=o.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px;
`,J=o.p`
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 6px;
  color: ${({$color:e})=>e};
`,ee=o.h3`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: ${({$featured:e})=>e?"36px":"22px"};
  color: white;
  letter-spacing: 0.02em;
  line-height: 1;
`,te=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
`,oe=o.span`
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  border: 1px solid ${({$color:e})=>e}80;
  color: ${({$color:e})=>e};
`,ne=o.div`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({$color:e})=>e};
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({$hovered:e})=>e?1:0};
  transition: opacity 0.3s;
`,re=o.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({$color:e})=>e}20;
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 48px;
  color: ${({$color:e})=>e};
`;function ie({project:e,featured:n}){const[i,a]=x.useState(!1),[s,r]=x.useState(!1);return n?t.jsxs($t,{"data-card":!0,href:e.link,target:"_blank",rel:"noopener noreferrer",onMouseEnter:()=>a(!0),onMouseLeave:()=>a(!1),children:[!s&&t.jsx(X,{src:e.image,alt:e.name,onError:()=>r(!0)}),s&&t.jsx(re,{$color:e.accentColor,children:e.name[0]}),t.jsx(K,{}),t.jsx(Z,{$hovered:i,$color:e.accentColor}),t.jsxs(Q,{children:[t.jsx(J,{$color:e.accentColor,children:e.niche}),t.jsx(ee,{$featured:!0,children:e.name}),t.jsx(te,{children:e.tags.map((d,c)=>t.jsx(oe,{$color:e.accentColor,children:d},c))})]}),t.jsx(ne,{$color:e.accentColor,$hovered:i,children:t.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:t.jsx("path",{d:"M3 11L11 3M11 3H5M11 3V9",stroke:"#0a0a0a",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]}):t.jsxs(Ct,{"data-card":!0,href:e.link,target:"_blank",rel:"noopener noreferrer",onMouseEnter:()=>a(!0),onMouseLeave:()=>a(!1),children:[!s&&t.jsx(X,{src:e.image,alt:e.name,onError:()=>r(!0)}),s&&t.jsx(re,{$color:e.accentColor,children:e.name[0]}),t.jsx(K,{}),t.jsx(Z,{$hovered:i,$color:e.accentColor}),t.jsxs(Q,{children:[t.jsx(J,{$color:e.accentColor,children:e.niche}),t.jsx(ee,{children:e.name}),t.jsx(te,{children:e.tags.map((d,c)=>t.jsx(oe,{$color:e.accentColor,children:d},c))})]}),t.jsx(ne,{$color:e.accentColor,$hovered:i,children:t.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:t.jsx("path",{d:"M3 11L11 3M11 3H5M11 3V9",stroke:"#0a0a0a",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]})}const se=ue.find(e=>e.featured),St=ue.filter(e=>!e.featured);function At(){const{t:e}=L(),n=x.useRef(null);return x.useEffect(()=>{const i=n.current;if(!i)return;const a=i.querySelectorAll("[data-card]"),s=new IntersectionObserver(r=>{r.forEach(d=>{if(d.isIntersecting){const c=Array.from(a).indexOf(d.target);setTimeout(()=>{d.target.classList.add("visible")},c*80),s.unobserve(d.target)}})},{threshold:.1});return a.forEach(r=>s.observe(r)),()=>s.disconnect()},[]),t.jsxs(vt,{id:"work",ref:n,children:[t.jsxs(jt,{children:[t.jsx(wt,{children:e.work.title}),t.jsx(kt,{children:e.work.count})]}),se&&t.jsx(ie,{project:se,featured:!0}),t.jsx(Lt,{children:St.map(i=>t.jsx(ie,{project:i},i.id))})]})}const Mt=o.section`
  padding: 100px 40px;
  border-top: 1px solid ${({theme:e})=>e.border};

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`,zt=o.div`
  margin-bottom: 48px;
`,Tt=o.h2`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: 0.02em;
  color: ${({theme:e})=>e.text};
`,It=o.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  background: ${({theme:e})=>e.border};

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`,Dt=o.div`
  background: ${({theme:e})=>e.bg};
  padding: 40px 32px;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.5s ease, transform 0.5s ease;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    padding: 32px 24px;
  }
`,Bt=o.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
`,Et=o.span`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 26px;
  color: ${({theme:e})=>e.accent};
`;o.span`
  font-size: 11px;
  color: rgba(245, 242, 237, 0.3);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-left: 2px;
`;const Ft=o.div`
  width: 32px;
  height: 1px;
  background: ${({theme:e})=>e.accentA4};
  margin: 20px 0;
`,Wt=o.h3`
  font-size: 15px;
  font-weight: 500;
  color: ${({theme:e})=>e.text};
  margin-bottom: 10px;
`,Pt=o.p`
  font-size: 13px;
  color: ${({theme:e})=>e.textMuted};
  line-height: 1.7;
`;function Rt(){const{t:e}=L(),n=x.useRef(null);return x.useEffect(()=>{const i=n.current;if(!i)return;const a=i.querySelectorAll("[data-cell]"),s=new IntersectionObserver(r=>{r.forEach(d=>{if(d.isIntersecting){const c=parseInt(d.target.dataset.cell);setTimeout(()=>{d.target.classList.add("visible")},c*120),s.unobserve(d.target)}})},{threshold:.15});return a.forEach(r=>s.observe(r)),()=>s.disconnect()},[]),t.jsxs(Mt,{id:"process",children:[t.jsx(zt,{children:t.jsx(Tt,{children:e.process.title})}),t.jsx(It,{ref:n,children:e.process.steps.map((i,a)=>t.jsxs(Dt,{"data-cell":a,children:[t.jsx(Bt,{children:t.jsx(Et,{children:i.day})}),t.jsx(Ft,{}),t.jsx(Wt,{children:i.title}),t.jsx(Pt,{children:i.desc})]},a))})]})}const Ot=[{quote:"I needed a website before our busy season. Viacheslav delivered in under 48 hours — clean, fast, and our clients actually compliment it now.",name:"Marcus T.",niche:"Auto Detailing · El Segundo, CA",initial:"M"},{quote:"We had no online presence at all. Now we rank on Google and get quote requests through the site every week. Worth every dollar.",name:"David R.",niche:"Tree Services · Dallas, TX",initial:"D"},{quote:"Our old site looked like it was built in 2012. The new one feels premium — exactly what a real estate services company should have.",name:"Elena M.",niche:"Real Estate · Madrid, ES",initial:"E"},{quote:"I run an online school and needed something that converts visitors into sign-ups. Viacheslav nailed the layout and the free trial CTA actually works.",name:"Anna K.",niche:"Online Education · Remote",initial:"A"},{quote:"Straightforward process, no back and forth for weeks. Paid, got a preview the next morning, went live the day after. Exactly what I needed.",name:"Andrii L.",niche:"Web Agency · Kyiv, UA",initial:"J"},{quote:"As a B2B energy company we needed something professional without paying agency prices. Viacheslav delivered that — fast and without drama.",name:"Sergii S.",niche:"Energy Sector · Ukraine",initial:"O"}],Nt=o.section`
  padding: 100px 40px;
  border-top: 1px solid ${({theme:e})=>e.border};

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`,Ht=o.div`
  margin-bottom: 48px;
`,Yt=o.h2`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: 0.02em;
  color: ${({theme:e})=>e.text};
`,_t=o.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`,qt=o.div`
  border: 1px solid ${({theme:e})=>e.border};
  border-radius: 16px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.55s ease, transform 0.55s ease, border-color 0.3s;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover {
    border-color: ${({theme:e})=>e.accentA2};
  }
`,Vt=o.p`
  font-size: 14px;
  color: ${({theme:e})=>e.textMuted};
  line-height: 1.75;
  font-style: italic;
`,Ut=o.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Gt=o.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({theme:e})=>e.accentA15};
  border: 1px solid ${({theme:e})=>e.accentA25};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  color: ${({theme:e})=>e.accent};
  flex-shrink: 0;
`,Xt=o.div``,Kt=o.p`
  font-size: 14px;
  font-weight: 500;
  color: ${({theme:e})=>e.text};
`,Zt=o.p`
  font-size: 12px;
  color: ${({theme:e})=>e.textFaint};
  margin-top: 2px;
`;function Qt(){const{t:e}=L(),n=x.useRef(null);return x.useEffect(()=>{const i=n.current;if(!i)return;const a=i.querySelectorAll("[data-card]"),s=new IntersectionObserver(r=>{r.forEach(d=>{if(d.isIntersecting){const c=Array.from(a).indexOf(d.target);setTimeout(()=>{d.target.classList.add("visible")},c*100),s.unobserve(d.target)}})},{threshold:.1});return a.forEach(r=>s.observe(r)),()=>s.disconnect()},[]),t.jsxs(Nt,{id:"testimonials",children:[t.jsx(Ht,{children:t.jsx(Yt,{children:e.testimonials.title})}),t.jsx(_t,{ref:n,children:Ot.map((i,a)=>t.jsxs(qt,{"data-card":!0,children:[t.jsxs(Vt,{children:['"',i.quote,'"']}),t.jsxs(Ut,{children:[t.jsx(Gt,{children:i.initial}),t.jsxs(Xt,{children:[t.jsx(Kt,{children:i.name}),t.jsx(Zt,{children:i.niche})]})]})]},a))})]})}const Jt=o.section`
  padding: 100px 40px;
  border-top: 1px solid ${({theme:e})=>e.border};

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`,eo=o.div`

`,to=o.h2`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: 0.02em;
  color: ${({theme:e})=>e.text};
`,oo=o.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 60px;
  align-items: center;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 80px;
  }
`,no=o.div`
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease, transform 0.6s ease;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
`,ro=o.div`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: clamp(100px, 18vw, 190px);
  color: ${({theme:e})=>e.accent};
  line-height: 0.85;
  margin-bottom: 40px;
`,io=o.p`
  font-size: 16px;
  color: ${({theme:e})=>e.textMuted};
  margin-top: 12px;
  font-style: italic;
  line-height: 1.6;
  max-width: 380px;
`,so=o.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: ${({theme:e})=>e.accent};
  color: ${({theme:e})=>e.dark};
  font-size: 15px;
  font-weight: 500;
  padding: 16px 36px;
  border-radius: 100px;
  margin-top: 32px;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
`,ao=o.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
`,lo=o.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid ${({theme:e})=>e.border};

  &:last-child {
    border-bottom: none;
  }
`,co=o.span`
  font-size: 14px;
  color: ${({theme:e})=>e.textMuted};
`,po=o.div`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${({theme:e})=>e.accentA15};
  border: 1px solid ${({theme:e})=>e.accentA3};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({theme:e})=>e.accent};
`;function xo(){const{t:e}=L(),n=x.useRef(null);return x.useEffect(()=>{const i=n.current;if(!i)return;const a=i.querySelectorAll("[data-animate]"),s=new IntersectionObserver(r=>{r.forEach(d=>{d.isIntersecting&&(d.target.classList.add("visible"),s.unobserve(d.target))})},{threshold:.15});return a.forEach(r=>s.observe(r)),()=>s.disconnect()},[]),t.jsxs(Jt,{id:"pricing",ref:n,children:[t.jsx(eo,{children:t.jsx(to,{children:e.pricing.title})}),t.jsxs(oo,{children:[t.jsxs(no,{"data-animate":!0,children:[t.jsx(ro,{children:"$399"}),t.jsx(io,{children:e.pricing.subtitle}),t.jsxs(so,{href:"#contact",children:[e.pricing.cta,t.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:t.jsx("path",{d:"M3 13L13 3M13 3H7M13 3V9",stroke:"#0a0a0a",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),t.jsx(ao,{"data-animate":!0,children:e.pricing.items.map((i,a)=>t.jsxs(lo,{children:[t.jsx(co,{children:i}),t.jsx(po,{children:t.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",children:t.jsx("path",{d:"M2 6L5 9L10 3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]},a))})]})]})}const ae="8634055813:AAHMOLZR9Vn6vzA09q8Fc8gqvDcrIX_pVsM",le="-1003667881815",ho="@s2ava_2",uo="https://t.me/s2ava_2",fo=5,go=5*1024*1024;function mo(e){const n=e.hasWebsite==="yes"?`Yes — ${e.websiteUrl||"(URL not provided)"}`:"No",i={yes:"Yes",no:"No","in-progress":"In progress"},a={yes:"Yes",no:"No",later:"Will provide later"},s=pe.en.form.step3.visitorAction.options,r=e.visitorActions.map((c,p)=>c?s[p]:null).filter(Boolean).join(", ")||"—",d=e.files.length>0?`${e.files.length} attached`:"None";return`🔔 New project request

👤 Name: ${e.name}
📞 Phone: ${e.phone}
🏢 Business: ${e.business}
🎯 Niche: ${e.niche}
📍 Location: ${e.location}
🌐 Has website: ${n}

🎨 Has logo: ${i[e.hasLogo]||"—"}
📸 Has photos: ${a[e.hasPhotos]||"—"}
🎨 Color preferences: ${e.colors||"—"}
🔗 Reference sites: ${e.references||"—"}
📝 Text preferences: ${e.textContent||"—"}

✅ Desired visitor action: ${r}
💬 Additional notes: ${e.notes||"—"}
📎 Files: ${d}`}async function bo(e){const n=await fetch(`https://api.telegram.org/bot${ae}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:le,text:mo(e)})});if(!n.ok){const i=await n.json().catch(()=>({}));throw new Error(i.description||"Failed to send")}for(const i of e.files){const a=new FormData;a.append("chat_id",le),a.append("caption",i.name);const s=i.type.startsWith("image/");a.append(s?"photo":"document",i),await fetch(`https://api.telegram.org/bot${ae}/${s?"sendPhoto":"sendDocument"}`,{method:"POST",body:a})}}const yo=ce`
  to { transform: rotate(360deg); }
`,vo=o.section`
  padding: 120px 40px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`,jo=o.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 50% 60% at 50% 30%,
    ${({theme:e})=>e.accentA1} 0%,
    transparent 65%
  );
  pointer-events: none;
`,wo=o.p`
  font-size: 11px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.textFaint};
  margin-bottom: 24px;
  text-align: center;
`,ko=o.h2`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: clamp(60px, 10vw, 130px);
  line-height: 0.92;
  margin-bottom: 48px;
  text-align: center;
`,$o=o.span`
  color: ${({theme:e})=>e.text};
  display: block;
  margin-bottom: 30px;
`,Lo=o.span`
  color: ${({theme:e})=>e.accent};
  display: block;
`,Co=o.p`
  margin-top: 24px;
  font-size: 14px;
  color: ${({theme:e})=>e.textSubtle};
  text-align: center;
`,So=o.a`
  color: ${({theme:e})=>e.accentA6};
  transition: color 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
  }
`,Ao=o.div`
  background: ${({theme:e})=>e.surface};
  border: 1px solid ${({theme:e})=>e.border};
  border-radius: 16px;
  padding: 40px;
  max-width: 640px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 24px 20px;
    border-radius: 12px;
  }
`,Mo=o.div`
  opacity: ${({$visible:e})=>e?1:0};
  transform: translateY(${({$visible:e})=>e?"0px":"8px"});
  transition: opacity 0.2s ease, transform 0.2s ease;
`,W=o.h3`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 26px;
  color: ${({theme:e})=>e.text};
  letter-spacing: 0.02em;
  margin-bottom: 24px;
`,P=o.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,zo=o.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 36px;
`,To=o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`,Io=o.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  transition: background 0.3s, color 0.3s, border-color 0.3s;

  ${({$active:e,$completed:n,theme:i})=>e||n?`
    background: ${i.accent};
    color: ${i.dark};
    border: none;
  `:`
    background: transparent;
    border: 1px solid rgba(255,255,255,0.15);
    color: rgba(245,242,237,0.25);
  `}
`,Do=o.span`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-align: center;
  white-space: nowrap;
  color: ${({$active:e})=>e?"rgba(245,242,237,0.65)":"rgba(245,242,237,0.2)"};
  transition: color 0.3s;

  @media (max-width: 420px) {
    display: none;
  }
`,Bo=o.div`
  flex: 1;
  height: 1px;
  margin: 15px 8px 0;
  background: ${({$filled:e,theme:n})=>e?n.accentA4:n.border};
  transition: background 0.4s;
`,v=o.div`
  display: flex;
  flex-direction: column;
`,j=o.label`
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.textFaint};
  margin-bottom: 8px;
  display: block;
`,S=o.span`
  color: ${({theme:e})=>e.accent};
  margin-left: 3px;
`,D=o.input`
  width: 100%;
  height: 48px;
  background: ${({theme:e})=>e.formInput};
  border: 1px solid
    ${({$error:e,theme:n})=>e?"rgba(255,80,80,0.5)":n.border};
  border-radius: 10px;
  padding: 0 16px;
  font-size: 16px;
  font-family: ${({theme:e})=>e.fontBody};
  font-weight: 300;
  color: ${({theme:e})=>e.text};
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({theme:e})=>e.textPlaceholder};
  }

  &:focus {
    border-color: ${({$error:e,theme:n})=>e?"rgba(255,80,80,0.8)":n.accent};
    box-shadow: 0 0 0 3px
      ${({$error:e})=>e?"rgba(255,80,80,0.07)":"rgba(200,245,66,0.07)"};
  }
`,E=o.textarea`
  width: 100%;
  min-height: 100px;
  background: ${({theme:e})=>e.formInput};
  border: 1px solid ${({theme:e})=>e.border};
  border-radius: 10px;
  padding: 14px 16px;
  font-size: 16px;
  font-family: ${({theme:e})=>e.fontBody};
  font-weight: 300;
  color: ${({theme:e})=>e.text};
  outline: none;
  resize: vertical;
  line-height: 1.6;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({theme:e})=>e.textPlaceholder};
  }

  &:focus {
    border-color: ${({theme:e})=>e.accent};
    box-shadow: 0 0 0 3px rgba(200, 245, 66, 0.07);
  }
`,Eo=o.p`
  font-size: 12px;
  color: ${({theme:e})=>e.textFaint};
  margin-top: 7px;
  line-height: 1.5;
`,$=o.span`
  font-size: 11px;
  color: rgba(255, 80, 80, 0.85);
  margin-top: 6px;
  display: block;
`,F=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 2px;
`,B=o.button`
  padding: 8px 20px;
  border-radius: 100px;
  font-size: 13px;
  font-family: ${({theme:e})=>e.fontBody};
  font-weight: ${({$active:e})=>e?"500":"300"};
  cursor: pointer;
  transition: all 0.18s;
  border: 1px solid
    ${({$active:e,theme:n})=>e?n.accent:n.border};
  background: ${({$active:e,theme:n})=>e?n.accent:"transparent"};
  color: ${({$active:e,theme:n})=>e?n.dark:n.textMuted};

  &:hover {
    border-color: ${({$active:e,theme:n})=>e?n.accent:n.borderStrong};
    color: ${({$active:e,theme:n})=>e?n.dark:n.text};
  }
`,Fo=o.div`
  max-height: ${({$show:e})=>e?"72px":"0px"};
  opacity: ${({$show:e})=>e?1:0};
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.3s ease, margin-top 0.3s ease;
  margin-top: ${({$show:e})=>e?"14px":"0px"};
`,Wo=o.div`
  border: 1.5px dashed ${({theme:e})=>e.borderStrong};
  border-radius: 10px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
  text-align: center;

  &:hover {
    border-color: ${({theme:e})=>e.accent};
    background: rgba(200, 245, 66, 0.025);
  }
`,Po=o.input`
  display: none;
`,Ro=o.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({theme:e})=>e.accentA1};
  border: 1px solid ${({theme:e})=>e.accentA2};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2px;
  color: ${({theme:e})=>e.accent};
`,Oo=o.span`
  font-size: 13px;
  color: ${({theme:e})=>e.textMuted};
`,No=o.span`
  font-size: 11px;
  color: ${({theme:e})=>e.textFaint};
  letter-spacing: 0.03em;
`,Ho=o.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
`,Yo=o.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 64px;
`,_o=o.img`
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 7px;
  border: 1px solid ${({theme:e})=>e.border};
`,qo=o.div`
  width: 64px;
  height: 64px;
  background: ${({theme:e})=>e.border};
  border: 1px solid ${({theme:e})=>e.border};
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
`,Vo=o.span`
  font-size: 10px;
  color: ${({theme:e})=>e.textFaint};
  text-align: center;
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Uo=o.button`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 70, 70, 0.85);
  border: none;
  color: white;
  font-size: 11px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: background 0.15s;

  &:hover {
    background: rgba(255, 70, 70, 1);
  }
`,Go=o.div`
  display: flex;
  gap: 12px;
  margin-top: 32px;
`,Xo=o.button`
  padding: 0 24px;
  height: 52px;
  border: 1px solid ${({theme:e})=>e.border};
  border-radius: 100px;
  background: transparent;
  color: ${({theme:e})=>e.textMuted};
  font-size: 14px;
  font-family: ${({theme:e})=>e.fontBody};
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: ${({theme:e})=>e.borderStrong};
    color: ${({theme:e})=>e.text};
  }
`,Ko=o.button`
  flex: 1;
  height: 52px;
  background: ${({theme:e})=>e.accent};
  color: ${({theme:e})=>e.dark};
  border: none;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 500;
  font-family: ${({theme:e})=>e.fontBody};
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.88;
  }
`,Zo=o.button`
  flex: 1;
  height: 52px;
  background: ${({theme:e})=>e.accent};
  color: ${({theme:e})=>e.dark};
  border: none;
  border-radius: 100px;
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 22px;
  letter-spacing: 0.06em;
  cursor: ${({$loading:e})=>e?"not-allowed":"pointer"};
  opacity: ${({$loading:e})=>e?.7:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: opacity 0.2s;

  &:hover:not(:disabled) {
    opacity: 0.88;
  }
`,Qo=o.span`
  width: 18px;
  height: 18px;
  border: 2px solid rgba(10, 10, 10, 0.25);
  border-top-color: #0a0a0a;
  border-radius: 50%;
  animation: ${yo} 0.7s linear infinite;
  display: inline-block;
  flex-shrink: 0;
`,Jo=o.p`
  margin-top: 14px;
  font-size: 13px;
  color: rgba(255, 80, 80, 0.9);
  text-align: center;
`,en=o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 40px 0;
  text-align: center;
`,tn=o.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${({theme:e})=>e.accentA1};
  border: 1px solid ${({theme:e})=>e.accentA3};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>e.accent};
`,on=o.h3`
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 32px;
  color: ${({theme:e})=>e.text};
  letter-spacing: 0.02em;
`,nn=o.p`
  font-size: 14px;
  color: ${({theme:e})=>e.textMuted};
  line-height: 1.7;
  max-width: 340px;
`;function rn({step:e,labels:n}){return t.jsx(zo,{children:[1,2,3].map((i,a)=>t.jsxs(x.Fragment,{children:[t.jsxs(To,{children:[t.jsx(Io,{$active:e===i,$completed:e>i,children:e>i?t.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",children:t.jsx("path",{d:"M2 6L5 9L10 3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}):i}),t.jsx(Do,{$active:e>=i,children:n[a]})]}),a<2&&t.jsx(Bo,{$filled:e>a+1})]},i))})}function sn({files:e,onChange:n,labels:i}){const a=x.useRef(null);function s(p){const g=[...e];for(const w of p){if(g.length>=fo)break;w.size>go||g.push(w)}n(g)}function r(p){s(Array.from(p.target.files)),p.target.value=""}function d(p){p.preventDefault(),s(Array.from(p.dataTransfer.files))}function c(p){n(e.filter((g,w)=>w!==p))}return t.jsxs(t.Fragment,{children:[t.jsxs(Wo,{onClick:()=>{var p;return(p=a.current)==null?void 0:p.click()},onDrop:d,onDragOver:p=>p.preventDefault(),children:[t.jsx(Ro,{children:t.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[t.jsx("path",{d:"M8 2V10M8 2L5 5M8 2L11 5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M2 12H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),t.jsx(Oo,{children:i.dropzone}),t.jsx(No,{children:i.hint})]}),t.jsx(Po,{ref:a,type:"file",multiple:!0,accept:"image/*,.pdf",onChange:r}),e.length>0&&t.jsx(Ho,{children:e.map((p,g)=>t.jsxs(Yo,{children:[p.type.startsWith("image/")?t.jsx(_o,{src:URL.createObjectURL(p),alt:p.name}):t.jsx(qo,{children:t.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 22 22",fill:"none",children:[t.jsx("rect",{x:"4",y:"2",width:"14",height:"18",rx:"2",stroke:"rgba(245,242,237,0.3)",strokeWidth:"1.5"}),t.jsx("path",{d:"M7 7H15M7 11H15M7 15H11",stroke:"rgba(245,242,237,0.3)",strokeWidth:"1.2",strokeLinecap:"round"})]})}),t.jsx(Vo,{title:p.name,children:p.name}),t.jsx(Uo,{onClick:()=>c(g),"aria-label":"Remove file",children:"×"})]},g))})]})}const an={name:"",phone:"",business:"",niche:"",location:"",hasWebsite:null,websiteUrl:"",hasLogo:null,hasPhotos:null,colors:"",references:"",textContent:"",visitorActions:[!1,!1,!1,!1,!1,!1],notes:"",files:[]};function ln(){const{t:e}=L(),[n,i]=x.useState(1),[a,s]=x.useState(!0),[r,d]=x.useState(an),[c,p]=x.useState({}),[g,w]=x.useState(!1),[I,f]=x.useState(!1),[h,C]=x.useState(null);function m(l,u){d(T=>({...T,[l]:u})),c[l]&&p(T=>({...T,[l]:!1}))}function fe(l){const u=[...r.visitorActions];u[l]=!u[l],d(T=>({...T,visitorActions:u})),c.visitorActions&&p(T=>({...T,visitorActions:!1}))}function O(l){const u={};return l===1&&(r.name.trim()||(u.name=!0),r.phone.trim()||(u.phone=!0),r.business.trim()||(u.business=!0),r.niche.trim()||(u.niche=!0),r.location.trim()||(u.location=!0),r.hasWebsite||(u.hasWebsite=!0),r.hasWebsite==="yes"&&!r.websiteUrl.trim()&&(u.websiteUrl=!0)),l===2&&(r.hasLogo||(u.hasLogo=!0),r.hasPhotos||(u.hasPhotos=!0)),l===3&&(r.visitorActions.some(Boolean)||(u.visitorActions=!0)),p(u),Object.keys(u).length===0}function N(l){s(!1),setTimeout(()=>{i(l),s(!0)},200)}function ge(){O(n)&&N(n+1)}function me(){p({}),N(n-1)}async function be(){if(O(3)){w(!0),C(null);try{await bo(r),f(!0)}catch{C(e.form.error)}finally{w(!1)}}}const y=e.form.step1,b=e.form.step2,z=e.form.step3;return t.jsxs(vo,{id:"contact",children:[t.jsx(jo,{}),t.jsx(wo,{children:e.contact.label}),t.jsxs(ko,{children:[t.jsx($o,{children:e.contact.line1}),t.jsx(Lo,{children:e.contact.line2})]}),t.jsx(Ao,{children:I?t.jsxs(en,{children:[t.jsx(tn,{children:t.jsx("svg",{width:"28",height:"28",viewBox:"0 0 28 28",fill:"none",children:t.jsx("path",{d:"M6 14L11 19L22 8",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}),t.jsx(on,{children:e.form.success.title}),t.jsx(nn,{children:e.form.success.message})]}):t.jsxs(t.Fragment,{children:[t.jsx(rn,{step:n,labels:e.form.steps}),t.jsxs(Mo,{$visible:a,children:[n===1&&t.jsxs(P,{children:[t.jsx(W,{children:y.title}),t.jsxs(v,{children:[t.jsxs(j,{htmlFor:"cf-name",children:[y.name.label,t.jsx(S,{children:"*"})]}),t.jsx(D,{id:"cf-name",type:"text",placeholder:y.name.placeholder,value:r.name,onChange:l=>m("name",l.target.value),$error:c.name}),c.name&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsxs(j,{htmlFor:"cf-phone",children:[y.phone.label,t.jsx(S,{children:"*"})]}),t.jsx(D,{id:"cf-phone",type:"tel",placeholder:y.phone.placeholder,value:r.phone,onChange:l=>m("phone",l.target.value),$error:c.phone}),c.phone&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsxs(j,{htmlFor:"cf-business",children:[y.business.label,t.jsx(S,{children:"*"})]}),t.jsx(D,{id:"cf-business",type:"text",placeholder:y.business.placeholder,value:r.business,onChange:l=>m("business",l.target.value),$error:c.business}),c.business&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsxs(j,{htmlFor:"cf-niche",children:[y.niche.label,t.jsx(S,{children:"*"})]}),t.jsx(D,{id:"cf-niche",type:"text",placeholder:y.niche.placeholder,value:r.niche,onChange:l=>m("niche",l.target.value),$error:c.niche}),c.niche&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsxs(j,{htmlFor:"cf-location",children:[y.location.label,t.jsx(S,{children:"*"})]}),t.jsx(D,{id:"cf-location",type:"text",placeholder:y.location.placeholder,value:r.location,onChange:l=>m("location",l.target.value),$error:c.location}),c.location&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsxs(j,{children:[y.hasWebsite.label,t.jsx(S,{children:"*"})]}),t.jsxs(F,{children:[t.jsx(B,{type:"button",$active:r.hasWebsite==="yes",onClick:()=>m("hasWebsite","yes"),children:y.hasWebsite.yes}),t.jsx(B,{type:"button",$active:r.hasWebsite==="no",onClick:()=>{m("hasWebsite","no"),m("websiteUrl","")},children:y.hasWebsite.no})]}),c.hasWebsite&&t.jsx($,{children:e.form.required}),t.jsxs(Fo,{$show:r.hasWebsite==="yes",children:[t.jsx(D,{type:"url",placeholder:y.websiteUrl.placeholder,value:r.websiteUrl,onChange:l=>m("websiteUrl",l.target.value),$error:c.websiteUrl}),c.websiteUrl&&t.jsx($,{children:e.form.required})]})]})]}),n===2&&t.jsxs(P,{children:[t.jsx(W,{children:b.title}),t.jsxs(v,{children:[t.jsxs(j,{children:[b.hasLogo.label,t.jsx(S,{children:"*"})]}),t.jsx(F,{children:[{val:"yes",label:b.hasLogo.yes},{val:"no",label:b.hasLogo.no},{val:"in-progress",label:b.hasLogo.inProgress}].map(l=>t.jsx(B,{type:"button",$active:r.hasLogo===l.val,onClick:()=>m("hasLogo",l.val),children:l.label},l.val))}),c.hasLogo&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsxs(j,{children:[b.hasPhotos.label,t.jsx(S,{children:"*"})]}),t.jsx(F,{children:[{val:"yes",label:b.hasPhotos.yes},{val:"no",label:b.hasPhotos.no},{val:"later",label:b.hasPhotos.later}].map(l=>t.jsx(B,{type:"button",$active:r.hasPhotos===l.val,onClick:()=>m("hasPhotos",l.val),children:l.label},l.val))}),c.hasPhotos&&t.jsx($,{children:e.form.required}),t.jsx(Eo,{children:b.hasPhotos.hint})]}),t.jsxs(v,{children:[t.jsx(j,{htmlFor:"cf-colors",children:b.colors.label}),t.jsx(E,{id:"cf-colors",placeholder:b.colors.placeholder,value:r.colors,onChange:l=>m("colors",l.target.value)})]}),t.jsxs(v,{children:[t.jsx(j,{htmlFor:"cf-refs",children:b.references.label}),t.jsx(E,{id:"cf-refs",placeholder:b.references.placeholder,value:r.references,onChange:l=>m("references",l.target.value)})]}),t.jsxs(v,{children:[t.jsx(j,{htmlFor:"cf-text",children:b.textContent.label}),t.jsx(E,{id:"cf-text",placeholder:b.textContent.placeholder,value:r.textContent,onChange:l=>m("textContent",l.target.value)})]})]}),n===3&&t.jsxs(P,{children:[t.jsx(W,{children:z.title}),t.jsxs(v,{children:[t.jsxs(j,{children:[z.visitorAction.label,t.jsx(S,{children:"*"})]}),t.jsx(F,{children:z.visitorAction.options.map((l,u)=>t.jsx(B,{type:"button",$active:r.visitorActions[u],onClick:()=>fe(u),children:l},u))}),c.visitorActions&&t.jsx($,{children:e.form.required})]}),t.jsxs(v,{children:[t.jsx(j,{htmlFor:"cf-notes",children:z.notes.label}),t.jsx(E,{id:"cf-notes",placeholder:z.notes.placeholder,value:r.notes,onChange:l=>m("notes",l.target.value)})]}),t.jsxs(v,{children:[t.jsx(j,{children:z.files.label}),t.jsx(sn,{files:r.files,onChange:l=>m("files",l),labels:z.files})]})]})]}),t.jsxs(Go,{children:[n>1&&t.jsx(Xo,{type:"button",onClick:me,children:e.form.buttons.back}),n<3?t.jsx(Ko,{type:"button",onClick:ge,children:e.form.buttons.next}):t.jsx(Zo,{type:"button",onClick:be,$loading:g,disabled:g,children:g?t.jsxs(t.Fragment,{children:[t.jsx(Qo,{}),e.form.buttons.sending]}):e.form.buttons.submit})]}),h&&t.jsx(Jo,{children:h})]})}),t.jsxs(Co,{children:[e.contact.telegram," ",t.jsx(So,{href:uo,target:"_blank",rel:"noopener noreferrer",children:ho})]})]})}const cn=[{label:"Instagram",href:"https://www.instagram.com/_s2ava?igsh=MXRuM2hyYWRzazVxbw%3D%3D&utm_source=qr",icon:t.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:[t.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5"}),t.jsx("circle",{cx:"12",cy:"12",r:"4"}),t.jsx("circle",{cx:"17.5",cy:"6.5",r:"1.2",fill:"currentColor",stroke:"none"})]})},{label:"TikTok",href:"https://www.tiktok.com/@s2ava27?_r=1&_t=ZS-94eoOIyFABw",icon:t.jsx("svg",{width:"17",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:t.jsx("path",{d:"M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.18 8.18 0 0 0 4.84 1.56V6.84a4.85 4.85 0 0 1-1.07-.15z"})})},{label:"LinkedIn",href:"https://www.linkedin.com/in/viacheslav-hrobovyi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",icon:t.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:[t.jsx("path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"}),t.jsx("circle",{cx:"4",cy:"4",r:"2"})]})},{label:"Telegram",href:"https://t.me/s2ava_2",icon:t.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:t.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8-1.7 8c-.12.57-.46.71-.93.44l-2.58-1.9-1.24 1.2c-.14.14-.26.26-.53.26l.19-2.66 4.88-4.41c.21-.19-.05-.29-.33-.1L7.38 14.26l-2.54-.77c-.55-.17-.56-.56.12-.83l9.38-3.62c.47-.17.87.11.7.76z"})})},{label:"WhatsApp",href:"https://wa.me/34621438648",icon:t.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:t.jsx("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"})})}],dn=o.footer`
  border-top: 1px solid ${({theme:e})=>e.border};
  padding: 28px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 768px) {
    padding: 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`,pn=o.div`
  display: flex;
  align-items: center;
  gap: 20px;
`,xn=o.span`
  color: ${({theme:e})=>e.accent};
  display: flex;
  align-items: center;
`,hn=o.a`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: ${({theme:e})=>e.fontDisplay};
  font-size: 18px;
  color: ${({theme:e})=>e.text};
  letter-spacing: 0.08em;
  cursor: pointer;

  span {
    color: ${({theme:e})=>e.accent};
  }
`,un=o.div`
  display: flex;
  align-items: center;
  gap: 14px;
`,fn=o.a`
  color: ${({theme:e})=>e.textFaint};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s, transform 0.2s;

  &:hover {
    color: ${({theme:e})=>e.accent};
    transform: translateY(-2px);
  }
`,gn=o.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
`,mn=o.p`
  font-size: 13px;
  color: ${({theme:e})=>e.textSubtle};
`;function bn(){const{t:e}=L();return t.jsxs(dn,{children:[t.jsxs(pn,{children:[t.jsxs(hn,{href:"#",children:[t.jsx(xn,{children:t.jsx(he,{size:18})}),"VIACHESLAV",t.jsx("span",{children:"."})]}),t.jsx(un,{children:cn.map(n=>t.jsx(fn,{href:n.href,target:"_blank",rel:"noopener noreferrer","aria-label":n.label,children:n.icon},n.label))})]}),t.jsx(gn,{children:t.jsx(mn,{children:e.footer.copyright})})]})}function yn(){return t.jsxs("main",{children:[t.jsx(Ve,{}),t.jsx(ht,{}),t.jsx(yt,{}),t.jsx(At,{}),t.jsx(Rt,{}),t.jsx(Qt,{}),t.jsx(xo,{}),t.jsx(ln,{}),t.jsx(bn,{})]})}function vn(){const{lang:e,isDark:n}=L();return t.jsxs(je,{theme:de(e,n),children:[t.jsx(Le,{}),t.jsx(yn,{})]})}R.createRoot(document.getElementById("root")).render(t.jsx(ve.StrictMode,{children:t.jsx(Ce,{children:t.jsx(vn,{})})}));
