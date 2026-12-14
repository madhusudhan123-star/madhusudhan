/** Sample public computed design tokens in the user's browser. No source code or font files copied. */
import { chromium } from 'playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const target='https://www.sergij14.dev/';
const root=resolve(import.meta.dirname,'..');
const browser=await chromium.launch({headless:true});
const sizes=[{width:1440,height:1000},{width:390,height:844}];
async function sample(viewport){
 const page=await browser.newPage({viewport,deviceScaleFactor:1,colorScheme:process.env.REFERENCE_SCHEME==='dark'?'dark':'light'});
 await page.goto(target,{waitUntil:'domcontentloaded',timeout:45000});
 await page.locator('h1').first().waitFor({state:'visible',timeout:20000});
 await page.evaluate(()=>document.fonts.ready).catch(()=>{});
 const data=await page.evaluate(()=>{
   const s=e=>e?getComputedStyle(e):null;
   const find=(selector,rx)=>Array.from(document.querySelectorAll(selector)).find(e=>rx.test(e.textContent.trim())&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0);
   const h1=document.querySelector('h1'), skill=find('h2',/^Skills$/i), selected=find('h2',/^Selected Work$/i), side=find('h2',/^Side Projects$/i);
   if(!h1||!skill||!selected)throw Error('Reference structure was not recognised; no style changes made.');
   const role=find('p,h2,span,div',/^Senior (?:Full.Stack |Software )?Engineer$/i) || Array.from(h1.parentElement.children).find(e=>e!==h1&&e.textContent.trim().match(/^Senior .*Engineer$/i));
   const firstTitle=Array.from(document.querySelectorAll('h3')).find(e=>e.getBoundingClientRect().top>selected.getBoundingClientRect().top&&(!side||e.getBoundingClientRect().top<side.getBoundingClientRect().top));
   const item=firstTitle?.closest('li,article')||firstTitle?.parentElement;
   const primary=find('a,button',/^View selected work/i), secondary=find('a,button',/^Download resume/i);
   const read=find('a',/^Read case study/i), nav=document.querySelector('header')||document.querySelector('nav');
   const firstContext=item&&Array.from(item.querySelectorAll('p,span')).find(e=>e.textContent.trim()&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().top<firstTitle.getBoundingClientRect().top);
   const factLabel=item?.querySelector('dt'), factValue=item?.querySelector('dd');
   const tag=item&&Array.from(item.querySelectorAll('li')).find(e=>!e.querySelector('h3,dl')&&e.textContent.trim().length<65);
   const invisible=c=>!c||c==='transparent'||/^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*0\s*\)$/.test(c);
   const bg=e=>{for(let n=e;n;n=n.parentElement){const c=s(n)?.backgroundColor;if(!invisible(c))return c;}return null;};
   const get=(e,k)=>s(e)?.[k]||null;
   const prop=(e,k)=>{const v=get(e,k);return !v||v==='normal'||v==='auto'?null:v};
   const border=e=>e&&parseFloat(get(e,'borderTopWidth'))>0?get(e,'borderTopColor'):null;
   const pbg=e=>{const c=get(e,'backgroundColor');return invisible(c)?null:c};
   const body=document.body; const pageColor=bg(body)||bg(document.documentElement)||'#ffffff';
   const text=get(body,'color'); const heading=get(h1,'color');
   const accent=get(read,'color')||get(primary,'backgroundColor')||heading;
   const section=selected.closest('section');
   const container=Array.from((function*(e){for(let x=e;x&&x!==body;x=x.parentElement)yield x;})(h1.parentElement)).find(e=>{const max=parseFloat(get(e,'maxWidth'));const width=e.getBoundingClientRect().width;return Number.isFinite(max)&&max>=550&&max<=1700&&width>300;});
   const bounded=(v,min,max)=>{let n=parseFloat(v);return Number.isFinite(n)&&n>=min&&n<=max?v:null};
   const space=(el,which)=>bounded(get(el,which),8,180);
   const hero=h1.closest('section')||h1.parentElement;
   const result={
    '--page':pageColor,'--ink':text,'--heading':heading,'--muted':get(firstContext,'color')||get(factLabel,'color')||get(role,'color'),
    '--accent':accent,'--link':get(read,'color')||accent,'--line':border(item)||border(nav)||border(section),
    '--nav-bg':bg(nav)||pageColor,'--card-bg':bg(item)||pageColor,'--card-border':border(item),'--button-bg':bg(primary),
    '--button-text':get(primary,'color'),'--button-border':border(secondary)||border(primary),'--secondary-bg':pbg(secondary)||'transparent','--secondary-text':get(secondary,'color'),
    '--tag-bg':pbg(tag)||'transparent','--tag-text':get(tag,'color'),'--tag-border':border(tag),'--preview-bg':bg(item)||pageColor,
    '--result-text':accent,'--result-bg':bg(item)||pageColor,
    '--body-font':get(body,'fontFamily'),'--heading-font':get(h1,'fontFamily'),'--body-size':prop(factValue||body,'fontSize'),
    '--body-line':prop(body,'lineHeight'),'--body-weight':get(body,'fontWeight'),'--small-size':prop(firstContext||read,'fontSize'),
    '--hero-size':prop(h1,'fontSize'),'--hero-line':prop(h1,'lineHeight'),'--hero-weight':get(h1,'fontWeight'),'--hero-tracking':prop(h1,'letterSpacing')||'0px',
    '--role-size':prop(role,'fontSize'),'--role-weight':get(role,'fontWeight'),'--section-title-size':prop(selected,'fontSize'),'--section-title-weight':get(selected,'fontWeight'),
    '--project-title-size':prop(firstTitle,'fontSize'),'--project-title-weight':get(firstTitle,'fontWeight'),'--tag-size':prop(tag,'fontSize'),
    '--button-radius':prop(primary,'borderRadius'),'--card-radius':prop(item,'borderRadius'),'--tag-radius':prop(tag,'borderRadius'),
    '--content-width':bounded(get(container,'maxWidth'),550,1700),'--nav-height':nav?`${Math.round(nav.getBoundingClientRect().height)}px`:null,
    '--hero-top':space(hero,'paddingTop'),'--hero-bottom':space(hero,'paddingBottom'),'--section-gap':space(section,'paddingTop'),'--card-padding':space(item,'paddingTop'),
    '--card-gap':space(item?.parentElement,'rowGap')||space(item,'marginBottom')
   };
   return {values:Object.fromEntries(Object.entries(result).filter(([k,v])=>typeof v==='string'&&v.trim()&&!/[{};<>\n\r]/.test(v))),observations:{hero:h1.textContent,case:firstTitle?.textContent||null,contentWidth:container?.getBoundingClientRect().width||null}};
 });
 await mkdir(resolve(root,'reference-audit'),{recursive:true});
 await page.screenshot({path:resolve(root,'reference-audit',`reference-${viewport.width}.png`),fullPage:false});
 await page.close();return data;
}
try{
 const desktop=await sample(sizes[0]),mobile=await sample(sizes[1]);
 const vars={...desktop.values};
 for(const k of ['hero-size','role-size','section-title-size','project-title-size','hero-top','hero-bottom','section-gap','card-padding'])if(mobile.values[`--${k}`])vars[`--mobile-${k}`]=mobile.values[`--${k}`];
 // Use the existing palette as a fallback for missing or unmatched tokens. Avoid copying fonts or proprietary assets.
 const path=resolve(root,'app/reference-theme.css');let css=await readFile(path,'utf8');css=css.split('/* LIVE_REFERENCE_TOKENS */')[0].trimEnd();
 const block=Object.entries(vars).map(([k,v])=>`  ${k}: ${v};`).join('\n');
 await writeFile(path,`${css}\n\n/* LIVE_REFERENCE_TOKENS */\n:root {\n${block}\n}\n`);
 await writeFile(resolve(root,'reference-audit','computed-styles.json'),JSON.stringify({url:target,desktop,mobile},null,2));
 console.log(`Sampled ${Object.keys(vars).length} design tokens into app/reference-theme.css.`);
 console.log('Reference viewport screenshots and computed values are saved locally in reference-audit/.');
 console.log('Review the matched portfolio in your browser. Layout differences and unavailable fonts may still require adjustments.');
}finally{await browser.close();}
