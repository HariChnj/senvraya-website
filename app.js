{
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const O = '#ff8a00', N = '#002355';
const icon = d => `<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
const gear = (x, y, r, c) => `<g transform="translate(${x} ${y})" fill="${c}">${[0,45,90,135].map(a => `<rect x="${-r*.22}" y="${-r*1.32}" width="${r*.44}" height="${r*2.64}" rx="1" transform="rotate(${a})"/>`).join('')}<circle r="${r}"/><circle r="${r*.42}" fill="#fff"/></g>`;
const man = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="#fff" stroke-width="2"><path d="M-14 32V20a14 13 0 0 1 28 0v12z"/><circle r="9" cy="-4"/></g>`;

// Service pages: slug, name, short name, homepage line, intro, client value, services, icon
const S = [
 ['manufacturing', 'Manufacturing Solutions', 'Manufacturing', 'ERP, MES, production planning, quality systems, automation and smart manufacturing support.',
  'We support manufacturing organizations in improving production visibility, process control and operational efficiency. By combining business systems, manufacturing technology and process understanding, we help create more connected and responsive operations.',
  'Better coordination across production, materials and business processes, with improved visibility for informed decisions.',
  ['Enterprise Resource Planning (ERP) solutions','Manufacturing Execution Systems (MES)','Production planning and scheduling','Inventory and material management','Quality management systems','Industrial automation and system integration','Supply chain and operations optimization','Smart manufacturing initiatives'],
  icon(`<path d="M8 8h8l2 30H6zM22 14h7l2 24H20z" fill="${N}"/><path d="M4 58V34l16 -9v9l16 -9v9l16 -9 8 5v28z" fill="${O}"/><path d="M12 42h7v6h-7zM25 42h7v6h-7zM38 42h7v16h-7zM50 42h5v6h-5z" fill="#fff"/>`)],
 ['healthcare-it', 'Healthcare IT Solutions', 'Healthcare IT', 'Hospital systems, patient workflows, digital records and healthcare process solutions.',
  'We help healthcare providers explore digital solutions that support patient administration, clinical workflows and operational coordination. Our focus is on practical systems that make information easier to manage and processes easier to navigate.',
  'More coordinated healthcare administration and improved access to operational information.',
  ['Hospital Management Systems (HMS)','Electronic Medical Records (EMR) support','Patient and appointment management','Healthcare workflow automation','Laboratory and pharmacy management solutions','Healthcare reporting and analytics','Custom healthcare application development','Application integration and support'],
  icon(`<path d="M32 58C8 42 3 31 4 21 6 6 25 3 32 16 39 3 58 6 60 21c1 10-4 21-28 37z" fill="${O}"/><path d="M27 17h10v9h9v10h-9v9H27v-9h-9V26h9z" fill="#fff"/><path d="M4 50h12l4-6 6 12 4-6h30" fill="none" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>`)],
 ['engineering', 'Mechanical & Engineering Solutions', 'Mechanical & Engineering', 'Mechanical design, CAD/CAM, CNC support, engineering documentation and process improvement.',
  'We provide engineering-oriented services to support product development, design, manufacturing preparation and technical project requirements. Our approach connects engineering detail with practical execution needs.',
  'Engineering support that helps clients improve design readiness, documentation quality and production coordination.',
  ['Mechanical design and engineering support','CAD / CAM services','CNC programming and machining support','Product design and development assistance','Industrial equipment and machinery support','Engineering drawings and documentation','Manufacturing process improvement','Technical project coordination'],
  icon(gear(23, 36, 15, O) + gear(47, 19, 9, N) + gear(49, 48, 7, N))],
 ['it-software', 'IT & Software Services', 'IT & Software', 'Custom applications, enterprise software, web solutions, cloud, integration and application support.',
  "We develop and support digital solutions that help organizations modernize applications, streamline workflows and connect business systems. We aim to build maintainable, scalable solutions aligned with the client's technical environment.",
  'Digital solutions designed around business requirements, with attention to usability, maintainability and integration.',
  ['Custom software and enterprise application development','Web application development','Mobile application development','Java, Spring Boot and backend development','API development and system integration','Cloud enablement and migration support','Workflow automation and AI-enabled solutions','Application maintenance and production support','Technology consulting and modernization'],
  icon(`<path d="M10 10h44a3 3 0 0 1 3 3v33H7V13a3 3 0 0 1 3-3z" fill="${N}"/><path d="M12 15h40v26H12z" fill="#fff"/><path d="M2 48h60l-4 7H6z" fill="${O}"/><path d="M25 21l-8 7 8 7M39 21l8 7-8 7M35 19l-6 18" fill="none" stroke="${O}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`)],
 ['manpower', 'Manpower & Resource Solutions', 'Manpower & Resources', 'IT, technical, engineering, industrial and professional staffing support.',
  'We support organizations in identifying and engaging talent for technical, engineering, IT, industrial and business support requirements. Engagements can be shaped around role requirements, project duration and workforce needs.',
  'Flexible access to relevant skills and resources to help clients address workforce requirements. Specific hiring, screening and compliance processes are agreed with each client.',
  ['IT recruitment and staffing','Technical and engineering resource support','Contract and project-based staffing','Permanent recruitment support','Skilled and semi-skilled workforce sourcing','Administrative and business support roles','Resource deployment coordination','Workforce planning support'],
  icon(man(15, 24, .85, O) + man(49, 24, .85, O) + man(32, 22, 1.12, N))],
 ['consulting', 'Business Consulting & Analytics', 'Consulting & Analytics', 'Process consulting, business intelligence, dashboards, reporting and data-led decision support.',
  'We help businesses understand processes, use information more effectively and identify opportunities to improve performance. Our consulting and analytics services focus on practical insights that support clear business decisions.',
  'Clearer performance visibility and actionable insights to support operational and strategic decisions.',
  ['Business process analysis and consulting','Digital transformation advisory','Business Intelligence (BI) solutions','Data analysis and reporting','Power BI dashboards and visualization','MIS and management reporting','Process improvement and optimization','Project coordination and advisory','Business performance measurement'],
  icon(`<path d="M6 44h10v14H6zM20 36h10v22H20zM34 40h10v18H34zM48 24h10v34H48z" fill="${O}"/><path d="M8 32l16-13 12 8L54 9M42 8h13v13" fill="none" stroke="${N}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`)]
].map(([id, name, short, line, intro, value, list, ic]) => ({id, name, short, line, intro, value, list, ic}));

const NAV = [['home','Home'],['about','About Us'],['solutions','Our Solutions',S.map(s => [s.id, s.name])],['industries','Industries'],
 ['resources','Resources',[['insights','Insights & Articles'],['guides','Guides & Downloads'],['faqs','FAQs']]],['careers','Careers'],['contact','Contact Us']];
const link = ([h, t]) => `<li><a href="#${h}">${t}</a></li>`;
$('#nav').innerHTML = `<ul>${NAV.map(([h, t, sub]) => sub
 ? `<li><a href="#${h}">${t}</a><button aria-label="Show ${t} menu" aria-expanded="false"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><ul class="sub">${sub.map(link).join('')}</ul></li>`
 : link([h, t])).join('')}</ul>`;
$('#fq').innerHTML = NAV.map(link).join('');
$('#fs').innerHTML = S.map(s => link([s.id, s.name])).join('');
all('[data-svcs]').forEach(e => e.innerHTML = S.map(s => `<a href="#${s.id}">${s.ic}<h3>${s.name}</h3><p>${s.line}</p></a>`).join(''));

// Hero: the six services around one globe
const at = S.map((s, i) => { const a = (i * 60 - 90) * Math.PI / 180; return [50 + 41 * Math.cos(a), 47 + 40 * Math.sin(a)]; });
$('#orb').innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="47" rx="41" ry="40" fill="none" stroke="#9fd2ff" stroke-opacity=".6" stroke-width=".5" stroke-dasharray="1.2 1.2"/>${at.map(([x, y]) => `<path d="M50 50L${x} ${y}" stroke="${O}" stroke-width=".6"/>`).join('')}</svg><img src="globe.svg" alt="">` +
 S.map((s, i) => `<a href="#${s.id}" style="left:${at[i][0]}%;top:${at[i][1]}%"><i>${s.ic}</i>${s.short}</a>`).join('');

$('#arts').innerHTML = ['How ERP and MES systems support connected manufacturing','Preparing a business for digital transformation','What to consider when modernizing enterprise applications','Using dashboards to improve business visibility','CAD/CAM and CNC: connecting design with production','Digital workflows and operational coordination in healthcare','Planning technical resources for project delivery']
 .map(t => `<li><h3>${t}</h3><span class="gap">Article to be written</span></li>`).join('');
const AREAS = ['Software Development & IT Support','Manufacturing Systems & Industrial Technology','Mechanical Design & Engineering','Healthcare IT','Recruitment & Resource Coordination','Business Analysis, Consulting & Analytics','Sales, Administration & Corporate Support'];
$('#areas').innerHTML = AREAS.map(a => `<li>${a}</li>`).join('');
const opts = a => '<option value="">Choose one</option>' + a.map(x => `<option>${x}</option>`).join('');
$('#cv-area').innerHTML = opts(AREAS);
$('#enq-area').innerHTML = opts(S.map(s => s.name));

const service = s => `<section class="band top svc"><div><a class="crumb" href="#solutions">Our Solutions</a><h1>${s.name}</h1><p class="lead">${s.intro}</p></div><div class="disc">${s.ic}</div></section>
<section class="band"><h2 style="margin-bottom:28px">Key services</h2><ul class="ticks cols">${s.list.map(x => `<li>${x}</li>`).join('')}</ul></section>
<section class="band navy two"><h2>What clients gain</h2><p class="lead">${s.value}</p></section>
<section class="band cta"><p>Tell us about your requirement and we will help you find a practical starting point.</p><a class="btn" href="#contact" data-area="${s.name}">Discuss Your Requirements</a></section>
<section class="band sky"><h2>Other solutions</h2><div class="others">${S.filter(o => o !== s).map(o => `<a href="#${o.id}">${o.name}</a>`).join('')}</div></section>`;

const closeMenus = () => { all('nav li.open').forEach(l => { l.classList.remove('open'); l.querySelector('button').ariaExpanded = 'false'; }); $('#nav').classList.remove('open'); $('#menu').ariaExpanded = 'false'; };
const show = first => {
 let h = location.hash.slice(1) || 'home';
 const s = S.find(x => x.id === h), part = $(`[data-at="${CSS.escape(h)}"]`);
 let v = s ? 'service' : part ? 'resources' : h;
 if (!$(`[data-v="${CSS.escape(v)}"]`)) v = h = 'home';
 if (s) $('#service').innerHTML = service(s);
 all('[data-v]').forEach(e => e.hidden = e.dataset.v !== v);
 const top = s ? 'solutions' : v;
 all('nav>ul>li>a').forEach(a => a.hash === '#' + top ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 closeMenus();
 if (part) part.scrollIntoView(); else if (!first) scrollTo(0, 0);
};
addEventListener('hashchange', () => show());
$('#menu').onclick = () => { $('#menu').ariaExpanded = String($('#nav').classList.toggle('open')); };
$('#nav').addEventListener('click', e => {
 const b = e.target.closest('button');
 if (b) { const on = !b.parentNode.classList.contains('open'); all('nav li.open').forEach(l => l.classList.remove('open')); b.parentNode.classList.toggle('open', on); b.ariaExpanded = String(on); }
 else if (e.target.closest('a')) closeMenus();
});
addEventListener('keydown', e => e.key === 'Escape' && closeMenus());
document.addEventListener('click', e => {
 const a = e.target.closest('[data-area]'); if (a) $('#enq-area').value = a.dataset.area;
 if (!e.target.closest('header')) closeMenus();
});

// Forms: checks run here; sending needs a mail or CRM service at launch
const wire = (id, msg) => {
 const f = $(id);
 const check = e => {
  const bad = !e.checkValidity(), box = e.closest('div'); box.querySelector('.err')?.remove(); e.setAttribute('aria-invalid', bad);
  if (bad) { const p = document.createElement('p'); p.className = 'err'; p.id = e.id + '-err'; p.textContent = e.validity.valueMissing ? (e.type === 'checkbox' ? 'Please tick to continue.' : 'Please fill this in.') : e.type === 'email' ? 'Enter an email like name@company.com.' : e.type === 'url' ? 'Enter a full link starting with https://' : 'Check this value.'; box.append(p); e.setAttribute('aria-describedby', p.id); }
  return !bad;
 };
 f.addEventListener('input', e => e.target.ariaInvalid === 'true' && check(e.target));
 f.addEventListener('submit', e => {
  e.preventDefault();
  const bad = [...f.querySelectorAll('input,select,textarea')].filter(x => !check(x));
  if (bad.length) return bad[0].focus();
  const d = document.createElement('div'); d.className = 'done stackd'; d.tabIndex = -1;
  d.innerHTML = `<h2>Received</h2><p class="lead">${msg}</p><p><span class="gap">Preview only: nothing was sent</span></p><button class="btn">Fill in again</button>`;
  d.querySelector('button').onclick = () => { d.replaceWith(f); f.querySelector('input').focus(); };
  f.reset(); f.replaceWith(d); d.focus();
 });
};
wire('#enq', 'Thank you for contacting SENVRAYA. Your enquiry has been received. Our team will review the information and contact you using the details provided.');
wire('#cv', 'Your profile has been received. Our team can review your details when a relevant opportunity becomes available. <span class="gap">Wording to approve</span>');
show(true);
}
