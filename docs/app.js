const $=sel=>document.querySelector(sel);
const iconPaths={
  menu:'M3 6h18M3 12h18M3 18h18',search:'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  x:'M6 6l12 12M18 6 6 18',moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  down:'M6 9l6 6 6-6',next:'M9 6l6 6-6 6',prev:'M15 6l-6 6 6 6',
  book:'M12 6c-3-2-6-2-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14',
  link:'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5m2 6a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19',
  reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  flow:'M4 3h4v4H4zM16 3h4v4h-4zM4 17h4v4H4zM16 17h4v4h-4zM6 7c0 5 12 5 12 10M18 7c0 5-12 5-12 10',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  math:'M18 5q-5-4-6 2l-2 10q-1 6-6 2m2-9h11',
  bulb:'M9 18c0-5-4-4-4-10a7 7 0 1 1 14 0c0 6-4 5-4 10Zm1 3h4',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.3',
  file:'M14 3H5v18h14V8zm0 0v5h5M9 12h6m-6 4h4',
  pointer:'M8 11V5a2 2 0 0 1 4 0v7-3a2 2 0 0 1 4 0v3-1a2 2 0 0 1 4 0v5q0 6-6 6h-1q-3 0-5-2l-5-6q0-3 3-2l2 2z',
  compare:'M3 5h7v14H3zM14 5h7v14h-7z',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
};
function icon(k,size=18){
  if(k==='github')return '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 .7a11.5 11.5 0 0 0-3.63 22.41c.58.11.79-.25.79-.55v-2.14c-3.22.7-3.9-1.35-3.9-1.35-.52-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.17.09 1.78 1.2 1.78 1.2 1.03 1.76 2.7 1.25 3.36.96.11-.75.4-1.25.73-1.54-2.57-.29-5.27-1.28-5.27-5.71 0-1.26.45-2.29 1.19-3.09-.12-.3-.51-1.48.11-3.06 0 0 .98-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.76.12 3.06.74.8 1.19 1.83 1.19 3.09 0 4.44-2.71 5.41-5.29 5.7.42.36.79 1.07.79 2.16v3.11c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .7Z"/></svg>';
  return '<svg width="'+size+'" height="'+size+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+iconPaths[k]+'"/></svg>';
}
function motif(k){
  const masks={self:[31,31,31,31,31],scale:[16,24,12,6,3],cross:[31,31,31,0,0],mha:[27,27,0,27,27],causal:[16,24,28,30,31],add:[4,4,31,4,4],mul:[17,10,4,10,17],hard:[0,0,4,0,0],stride:[21,10,21,10,21],lsh:[25,25,6,6,25],window:[24,28,14,7,3],global:[31,28,30,23,19],bird:[31,29,30,23,27],flash:[6,12,31,6,12],mqa:[31,0,4,0,4],gqa:[31,0,10,0,10],mla:[31,14,4,14,31]};
  const m=masks[k]||range(5).map((_,i)=>k.charCodeAt(i%k.length)%31);
  return '<svg class="motif" width="17" height="17" viewBox="0 0 19 19" aria-hidden="true">'+range(25).map(i=>{
    const x=i%5,y=Math.floor(i/5),on=m[y]&(16>>x);
    return '<rect x="'+4*x+'" y="'+4*y+'" width="3" height="3" rx=".65" fill="currentColor" opacity="'+(on?(k==='self'&&x!==y?0.62:1):.15)+'"/>';
  }).join('')+'</svg>';
}
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const find=id=>lessons.find(x=>x.id===id);
const groups=[...new Set(lessons.map(x=>x.group))];
let current,state,page,comparison=['multi-head','grouped-query'],timer;
const join=a=>a.join('');
const pct=x=>(x<0?'−':'')+(Math.abs(x)>0&&Math.abs(x)<0.005?'<1':Math.round(Math.abs(x)*100))+'%';
const num=x=>Number(x.toFixed(3)).toString().replace('-','−');
const button=(act,txt,label,cl='icon')=>`<button class="${cl}" data-action="${act}" aria-label="${label}" title="${label}">${txt}</button>`;
const navLink=(x,active)=>`<a href="#${x.id}" ${active?'aria-current="page"':''}>${motif(x.kind)}<span>${x.title}</span></a>`;
function sidebar(){
  $('#side-list').innerHTML=join(groups.map(g=>`<details open><summary>${g}${icon('down',15)}</summary>${join(lessons.filter(x=>x.group===g).map(x=>navLink(x,false)))}</details>`));
}
function navigate(){
  closeMenu();
  $('#finder').close();$('#wide').close();
  let hash=location.hash.slice(1).split('/');
  if(hash[0]==='content')return;
  const parts=['timeline','compare','glossary'];
  page=parts.includes(hash[0])?hash[0]:'guide';
  current=find(hash[0])||lessons[0];
  if(page==='compare'&&find(hash[1])&&find(hash[2]))comparison=hash.slice(1,3);
  const sections=[['guide','Guide'],['timeline','Timeline'],['compare','Compare'],['glossary','Glossary']];
  $('#top').innerHTML=$('#mobile-nav').innerHTML=join(sections.map(([key,label])=>`<a href="#${key==='guide'?current.id:key}" ${page===key?'aria-current="page"':''}>${label}</a>`));
  document.querySelectorAll('#side-list a').forEach(a=>{
    if(page==='guide'&&a.hash==='#'+current.id){
      a.setAttribute('aria-current','page');a.parentElement.open=true;
      const b=a.getBoundingClientRect();
      if(b.top<68||b.bottom>innerHeight)$('#side').scrollTop+=b.top-innerHeight/2;
    }else a.removeAttribute('aria-current');
  });
  document.title=(page==='guide'?current.title:sections.find(x=>x[0]===page)[1])+' · Attention Atlas';
  if(page==='guide') renderLesson();
  if(page==='timeline') timeline();
  if(page==='glossary') glossaryPage();
  if(page==='compare') compare();
  window.scrollTo(0,0);
}
function crumb(section){
  return `<div class="crumb"><a href="#self-attention">${icon('book',16)} Guide</a>${icon('next',14)}<span>${section}</span>${button('copy',icon('link',16)+' Copy link','Copy page link','copy')}</div>`;
}
function source(x){
  return `<a class="paper" target="_blank" rel="noopener" href="${paperURL(x.paper)}">${icon('file',19)}<span>${papers[x.paper]}</span></a>`;
}
function renderLesson(){
  const x=current,i=lessons.indexOf(x),before=lessons[i-1],after=lessons[i+1];
  state=initial(x.kind);
  $('#content').innerHTML=`${crumb(x.group)}<div class="heading"><h1>${x.title}</h1><span class="year">${x.year}</span></div>
    <p class="intro">${x.summary}</p>
    <div id="demo-slot"><section id="demo" aria-label="Interactive visualization"></section></div>
    <section class="lesson"><h2>What problem does it solve?</h2><p>${x.problem}</p>
    <h2>How it works</h2><ol class="steps">${join(x.steps.map(s=>'<li>'+s+'</li>'))}</ol>
    <div class="equation">${escapeHTML(x.formula)}</div>
    <h2>Cost and trade-offs</h2><p><b>${x.cost}.</b> ${x.trade}</p>
    <h2>Reference paper</h2>${source(x)}
    <p class="fine">Years mark the featured milestone or paper. Examples use illustrative values, independent of any trained model. <a href="#glossary">Open glossary</a></p>
    <div class="nextrow">${before?`<a href="#${before.id}"><small>Previous</small>${before.title}</a>`:'<a href="#timeline"><small>Start with the history</small>Timeline</a>'}
    ${after?`<a href="#${after.id}"><small>Next</small>${after.title}</a>`:'<a href="#compare"><small>Explore more</small>Compare</a>'}</div>
    <a class="edit" href="https://github.com/ilan-1/attention-atlas/edit/main/docs/content.js" target="_blank" rel="noopener">Suggest an edit on GitHub</a></section>`;
  renderDemo();
}
function select(label,items,active,key){
  return `<label class="select"><select aria-label="${label}" data-set="${key}">${join(items.map(([n,t])=>`<option value="${n}" ${String(n)===String(active)?'selected':''}>${t}</option>`))}</select>${icon('down',15)}</label>`;
}
function pick(label,opts,key='v'){
  return `<div class="choices"><span>${label}</span>${join(opts.map(([v,s])=>`<button data-${key}="${v}" aria-pressed="${state[key]===v}">${s}</button>`))}</div>`;
}
function demoControls(k){
  switch(k){
    case 'scale':return pick('Scaling',[[0,'Off'],[1,'Divide by √d']]);
    case 'window':return pick('Window radius',[1,2,3,4].map(n=>[n,n]));
    case 'stride':return pick('Stride',[[2,2],[3,3],[4,4]]);
    case 'lsh':return pick('Hash draw',[[0,'A'],[1,'B']]);
    case 'global':case 'bird':return pick('Global token',[[0,'First'],[3,'Middle'],[6,'Last']]);
    case 'relative':return pick('Distance term',[[0,'Off'],[1,'On']]);
    case 'rope':return pick('Angle per step',[[0,'0 rad'],[0.5,'0.5 rad'],[1,'1 rad'],[2,'2 rad']]);
    case 'alibi':return pick('Slope',[[0,'0'],[0.45,'0.45'],[1,'1'],[2,'2']]);
    case 'diff':return pick('Subtract λ',[[0,'0'],[0.3,'0.3'],[0.6,'0.6'],[1,'1']]);
    case 'gate':return pick('Output gate',[[0,0],[0.3,0.3],[0.6,0.6],[1,1]]);
    case 'dsa':case 'sas':return pick('Top k',[[1,1],[2,2],[3,3],[5,5]]);
    case 'dual':return pick('Mass target',[[0.5,'50%'],[0.8,'80%'],[0.95,'95%'],[1,'100%']]);
    default:return '';
  }
}
function renderDemo(){
  const k=current.kind,flow=flowKinds.includes(k),wide=$('#wide').open;
  const tabs=flow?[['flow','Token flow'],['grid','Heatmap'],['math','Math']]:[['flow',({mha:'Head sharing',gqa:'Head sharing',mqa:'Head sharing',mla:'KV compression',flash:'Tile by tile',swin:'Patch grid',vit:'Patch grid',hard:'Region sampling',fast:'Memory updates',linear:'Memory updates',delta:'Memory updates',performer:'Kernel approximation',linformer:'Sequence projection',nsa:'Three paths',hybrid:'Layer types'})[k]]];
  const m=flow?model(k,state):null;
  const keep=document.activeElement?.closest('#demo')?.querySelector(':focus');
  const focusKey=keep?['row','tab','v','set','patch','action'].find(a=>keep.dataset[a]!=null):null;
  $('#demo').innerHTML=`<div class="toolbar"><div class="tabs">${join(tabs.map(([ic,t],i)=>tabs.length===1?`<b>${icon(ic)} ${t}</b>`:`<button data-tab="${i}" aria-pressed="${state.tab===i}">${icon(ic)}${t}</button>`))}</div>
  <div class="actions">${flow&&!isAligned(k)?select('Change sentence',examples.map((e,i)=>[i,'Example '+(i+1)]),state.ex,'ex'):''}
  ${button('reset',icon('reset',17),'Reset example')}${button('expand',icon(wide?'x':'expand',17),wide?'Close expanded view':'Expand visualization')}</div></div>
  ${flow?demoControls(k)+(state.tab===0?flowGraph(m):state.tab===1?heatmap(m):mathView(m))+insight(m):special(k)}`;
  if(focusKey)$('#demo').querySelector('[data-'+focusKey+'="'+keep.dataset[focusKey]+'"]')?.focus({preventScroll:true});
}
function tokenButton(t,i,pressed,body=t){
  return `<button class="token" data-row="${i}" aria-label="Query ${t}, position ${i+1}" aria-pressed="${pressed}">${body}</button>`;
}
function tint(weight){
  return 'color-mix(in srgb, var(--'+(weight<0?'negative':'accent')+') '+(Math.min(Math.abs(weight)*100,100))+'%, var(--paper))';
}
function flowGraph(m){
  const {keys,queries,rows,selected:r}=m,q=state.row,n=keys.length,b=queries.length;
  const curve=(i,j)=>`M ${(i+0.5)*1000/b} 0 C ${(i+0.5)*1000/b} 79 ${(j+0.5)*1000/n} 65 ${(j+0.5)*1000/n} 144`;
  const ghost=join(rows.map((row,i)=>i===q?'':join(row.w.map((w,j)=>w?`<path d="${curve(i,j)}" class="ghost"/>`:''))));
  const lines=join(r.w.map((w,j)=>w?`<path d="${curve(q,j)}" stroke="var(--${w<0?'negative':'accent'})" stroke-opacity="${0.29+Math.min(0.71,Math.abs(w)*1.75)}" stroke-width="${1.2+Math.abs(w)*13}"/>`:''));
  return `<div class="canvas dots"><div class="caption"><span>${isAligned(current.kind)?'Target queries':'Query tokens'}</span><small>${icon('pointer',15)} Select a token</small></div>
    <div class="tokens">${join(queries.map((t,i)=>tokenButton(t,i,q===i)))}</div>
    <div class="arcs"><svg viewBox="0 0 1000 144" preserveAspectRatio="none" aria-hidden="true">${ghost}${lines}</svg></div>
    <div class="tokens">${join(keys.map((t,j)=>`<div class="key ${r.allow[j]?'':'masked'}" style="--weight:${Math.abs(r.w[j])};--ink:var(--${r.w[j]<0?'negative':'accent'})"><div>${t}</div><b>${r.allow[j]?pct(r.w[j]):'—'}</b></div>`))}</div>
    <div class="caption bottom"><span>${isAligned(current.kind)?'Source keys':'Key tokens'}</span><small class="illustrative">Illustrative weights</small><small>Low <i></i> High</small></div></div>`;
}
function queryList(m){
  return '<div class="tokens mini">'+join(m.queries.map((t,i)=>tokenButton(t,i,state.row===i)))+'</div>';
}
function heatmap(m){
  return `<div class="matrix-wrap"><p>Rows are queries. Columns are keys. Select a row to inspect its weights.</p>
  <div class="matrix" style="--n:${m.keys.length}"><span></span>${join(m.keys.map(x=>'<b>'+x+'</b>'))}
    ${join(m.rows.map(({w,allow},i)=>`<button data-row="${i}" aria-pressed="${i===state.row}"><b>${m.queries[i]}</b>${join(w.map((x,j)=>`<span style="background:${allow[j]?tint(x*1.34):'var(--wash)'};color:${Math.abs(x)>.49?'white':'var(--ink)'}">${allow[j]?pct(x):'–'}</span>`))}</button>`))}
  </div></div>`;
}
function mathView(m){
  const r=m.selected,k=current.kind;
  const desc={
    add:'A four-unit tanh network scores projected two-dimensional states. Similar coordinates get higher scores.',
    mul:'This example uses W = diag(1.2, 1) to transform two-dimensional keys.',
    rope:'A rotating coordinate pair adds cos((j − i) × angle) to a base score.',
    relative:'The example adds a fixed offset for each clipped distance from −2 to 2.',
    scale:state.v?'Divide the raw dot product by √7.':'Without scaling, the raw dot products go straight to softmax.'
  }[k]||'The scores below are illustrative logits after any scaling and masking. A value here has just one coordinate.';
  return `<div class="math-panel">${queryList(m)}<p>${desc}</p>
    ${k==='self'?`<details class="derive"><summary>Where did the scores come from?</summary>In this toy construction d = 7. Query ${state.row+1} has √7 in slot ${state.row+1} and zeros elsewhere. Each key stores the log of the chosen mass in that slot. For “${m.keys[0]}”, the dot product is √7 × ${num(r.scores[0])}. Dividing by √7 gives ${num(r.scores[0])}.</details>`:''}
    <table><thead><tr><th>Key</th>${r.extra.length?'<th>Est.</th>':''}<th>Score</th>${r.other?'<th>P₁</th><th>P₂</th>':''}<th>Weight</th><th>Value</th><th>Product</th></tr></thead><tbody>
    ${join(m.keys.map((t,j)=>`<tr><td>${t}</td>${r.extra.length?'<td>'+pct(r.extra[j])+'</td>':''}<td>${r.allow[j]?num(r.scores[j]):'−∞'}</td>${r.other?'<td>'+num(r.prob[j])+'</td><td>'+num(r.other[j])+'</td>':''}<td>${num(r.w[j])}</td><td>${r.values[j]}</td><td>${num(r.values[j]*r.w[j])}</td></tr>`))}</tbody></table>
    <p>${r.other?'Weight = P₁ − λP₂. The score column shows the first map.':'Weight = exp(score) / sum of all exp(scores).'} <b>Sum of products = ${num(r.mix)}.</b> ${k==='gate'?'After gating = '+num(r.out)+'.':''} Values are rounded for display.</p></div>`;
}
function note(txt){return `<div class="insight" aria-live="polite">${icon('bulb',20)}<div>${txt}</div></div>`}
function insight(m){
  const r=m.selected,k=current.kind,q=state.row,j=r.w.indexOf(Math.max(...r.w));
  const hints={
    scale:state.v?'Scaling softens the distribution.':'Without scaling, the largest scores dominate.',
    causal:'Only the current token and earlier tokens are visible.',
    lsh:'This isolates one hash bucket per query. Reformer also considers adjacent chunks and combines multiple rounds.',
    stride:'This view combines the allowed positions of local and strided heads.',
    window:'Move the query to see the window slide.',global:'The global token can always read every key.',bird:'The global token and fixed random shortcuts extend the local window.',
    add:'The alignment comes from a small nonlinear scorer.',mul:'The alignment comes from a bilinear scorer.',
    rope:'One pair rotates while the other score components stay fixed.',relative:'Distances beyond two steps share an offset.',
    alibi:'The penalty grows with distance into the past.',dsa:'Illustrative index scores select the shortlist before full attention.',
    sas:'The current two-token block keeps its visible prefix. The top-k budget applies to previous blocks.',
    dual:'Here the estimated masses are supplied for two-token blocks. Change the threshold to see which blocks survive.'
  };
  if(k==='diff')return note(`Blue adds and red subtracts. The signed weights sum to <b>${num(sum(r.w))}</b> because λ is ${state.v}. Inspect both maps in Math.`);
  if(k==='gate')return note(`The weights stay fixed. A gate of <b>${state.v}</b> turns the blended value ${num(r.mix)} into <b>${num(r.out)}</b>.`);
  let hint=hints[k]||(q===m.info.start?m.info.note:'Thicker lines carry more weight in this example.');
  return note(`<strong>“${m.queries[q]}”</strong> gives <strong>${pct(r.w[j])}</strong> of its attention to <strong>“${m.keys[j]}”</strong>. ${hint}`);
}

// The other visualizations expose changes that a token heatmap would hide.
function boxes(labels,active=[],subtle=[],cls=''){
  return `<div class="boxes ${cls}">${join(labels.map((t,i)=>`<span class="${active.includes(i)?'on':subtle.includes(i)?'dim':''}">${t}</span>`))}</div>`;
}
function wires(n,m,pairs){
  return `<svg class="wires" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">${join(pairs.map(([i,j])=>{
    const a=(i+.5)*1000/n,b=(j+.5)*1000/m;
    return `<path d="M${a},0 C${a},50 ${b},40 ${b},90"/>`;
  }))}</svg>`;
}
function bars(entries){
  return '<div class="bars">'+join(entries.map(([name,n,label])=>`<div><span>${name}</span><div><i style="width:${n*100}%"></i></div><b>${label}</b></div>`))+'</div>';
}
const stage=(content,help)=>'<div class="stage dots">'+content+'</div>'+note(help);
const cap=s=>'<div class="caption">'+s+'</div>';
function special(k){
  const {v,patch,draw}=state;
  if(['mha','mqa','gqa'].includes(k)){
    const label=v===1?'Multi-query':v===8?'Multi-head':'Grouped-query';
    return pick('KV heads',[1,2,4,8].map(i=>[i,i]))+stage(cap('8 query heads')+
      boxes(range(8).map(i=>'Q'+(i+1)))+wires(8,v,range(8).map(i=>[i,Math.floor(i*v/8)]))+
      boxes(range(v).map(i=>'KV'+(i+1)),range(v))+bars([['KV cache',v/8,(v*12.5)+'%']]),
      `<b>${label}.</b> Each cached pair serves ${8/v} query head${v===8?'':'s'}. With width 64, one token stores ${2*v*64} numbers per layer, versus 1,024 with eight KV heads.`);
  }
  if(k==='mla')return pick('Latent width',[[128,128],[256,256],[512,512]])+stage(
    cap('Example • 16 heads of width 128')+boxes(['Input token'])+wires(1,2,[[0,0],[0,1]])+boxes(['Content latent · '+v,'Position key · 64'],[0,1])+
    bars([['Full KV',1,'4,096'],['Latent + key',(v+64)/4096,v+64]]),
    `This example caches <b>${v+64} numbers</b> per token instead of 4,096. The positional key still takes 64 numbers as you change the latent width.`);
  if(k==='flash'){
    const m=model('self',state),r=m.selected,t=tiled(r.scores,r.values,v);
    return pick('Tiles processed',[1,2,3,4].map(i=>[i,i]))+stage(cap('Choose a query')+queryList(m)+cap('Keys • two at a time')+
      boxes(m.keys,range(7).filter(i=>Math.floor(i/2)===v-1),range(7).filter(i=>i>=2*v))+
      bars([['Keys read',Math.min(1,2*v/7),Math.min(v*2,7)+' of 7']])+
      '<p class="mono">Running max = '+num(t.hi)+' · Sum = '+num(t.z)+' · Weighted sum = '+num(t.y)+'</p>',
      `Running output <b>${num(t.out)}</b>. The dense answer is <b>${num(r.out)}</b>. ${v===4?'All keys have contributed and the results match.':'Advance one tile to incorporate more values.'}`);
  }
  if(['linear','delta','fast'].includes(k)){
    const r=memory(k,v),desc=k==='delta'?'Decay by 0.9, then correct 80% of the error.':k==='linear'?'Divide the sum for A by the number of writes to A.':'The unnormalized read adds all writes to A.';
    return pick('Writes processed',[1,2,3,4].map(i=>[i,i]))+stage(cap('Input • key and value')+
      boxes(r.log.map(z=>z.name+' = '+z.val),[v-1],range(4).filter(i=>i>=v))+
      cap('Memory after the highlighted write')+
      bars(r.state.map((a,i)=>['Slot '+(i?'B':'A'),a/12,num(a)]))+
      '<p>Two independent keys use coordinates [1, 0] and [0, 1]. Each value is one number.</p>',
      `Reading A gives <b>${num(r.read)}</b>. ${desc} Watch what happens when A changes from 4 to 8 at step 3.`);
  }
  if(k==='performer'){
    const a=featureApprox(v);
    return pick('Features',[[2,2],[4,4],[8,8],[16,16]])+stage(cap('Exact softmax and feature estimate')+
      '<div class="pairs">'+join(a.keys.map((key,i)=>`<div><b>${key}</b><div><i style="width:${a.exact[i]*100}%"></i><i style="width:${a.approx[i]*100}%"></i></div><span>${pct(a.exact[i])} / ${pct(a.approx[i])}</span></div>`))+'</div>',
      'Blue is exact and teal is approximate. Each row is one key. This scalar example uses fixed feature directions for repeatability and omits FAVOR+ orthogonalization.');
  }
  if(k==='linformer'){
    return pick('Projected slots',[[2,2],[3,3],[4,4],[6,6]])+stage(cap('Seven input positions')+
      boxes(examples[0].words.split(' '))+wires(7,v,range(7*v).map(i=>[i%7,Math.floor(i/7)]))+boxes(range(v).map(i=>'Slot '+(i+1)),range(v))+
      bars([['Score pairs',v/7,7*v+' / 49']]),
      `Seven queries now compare with <b>${v} projected keys</b> each. Each line is a possible projection coefficient, independent of the attention weights.`);
  }
  if(['hard','swin','vit'].includes(k)){
    const hard=k==='hard',n=hard?4:8,sel=hard?draw:patch;
    const count=range(n*n).filter(i=>k==='swin'?patchVisible(sel,i,v*2):!hard||sel===i).length;
    const grid=`<div class="patches" style="--side:${n}">${join(range(n*n).map(i=>{
      const open=hard?i===sel:k==='vit'||patchVisible(sel,i,v*2);
      if(hard)return `<span class="${open?'on':''}">${pct(patchWeights[i])}</span>`;
      return `<button data-patch="${i}" class="${open?'lit':''}" aria-label="Patch ${i+1}" aria-pressed="${sel===i}">${sel===i?'Q':''}</button>`;
    }))}</div>`;
    const controls=hard?'<div class="choices"><button data-action="sample" class="primary">Sample a region</button></div>':k==='swin'?pick('Partition',[[0,'Regular'],[1,'Shifted']]):'';
    return controls+stage(grid,hard?`Only <b>region ${sel+1}</b> is read in this draw. Its sampling probability is ${pct(patchWeights[sel])}. The other regions contribute zero to this read.`:
      `Select a patch. Its query can reach <b>${count} of 64</b> image patches, shown in blue. ${k==='vit'?'The class token is omitted.':'Switch the partition to see which new neighbors become visible.'}`);
  }
  if(k==='nsa'){
    const labels=range(12).map(i=>i+1);
    return pick('Inspect path',[[0,'Compressed'],[1,'Selected'],[2,'Local']])+stage(
      cap('History • query at position 12')+boxes(labels,v===0?range(12):v===1?[3,4,5]:[9,10,11],[],'narrow')+
      wires(12,4,range(12).map(i=>[i,Math.floor(i/3)]))+boxes(['1–3','4–6','7–9','10–12'],v===0?range(4):v===1?[1]:[])+
      '<p>Each group of three tokens has one summary in this simplified example.</p>',
      ['The compressed path reads four summaries. These scores also guide block selection.','The selected path opens block 2 and reads its three original token values.','The local path reads the latest three tokens in full. All three path outputs are gated and added.'][v]);
  }
  if(k==='hybrid')return pick('Layer',[[0,'CSA'],[1,'HCA']])+stage(
    cap('Earlier context • 12 tokens')+boxes(range(12).map(i=>i+1),[],[],'narrow')+
    wires(12,v?2:6,range(12).map(i=>[i,Math.floor(i/(v?6:2))]))+
    boxes(range(v?2:6).map(i=>'S'+(i+1)),v?[0,1]:[1,4],v?[]:[0,2,3,5])+
    cap('Recent context • same local window')+boxes(['13','14','15','16'],[0,1,2,3]),
    v?'HCA reads every coarse summary plus recent tokens. Here each summary stands for six tokens, scaled down from the full architecture.':'CSA ranks the finer summaries and reads two in blue, plus recent tokens. Blocks here are small and non-overlapping for clarity.');
}
function timeline(){
  const sorted=[...lessons].sort((a,b)=>a.year-b.year||a.paper.localeCompare(b.paper));
  const years=[...new Set(sorted.map(x=>x.year))];
  $('#content').innerHTML=`${crumb('Timeline')}<h1>Timeline</h1><p class="intro">Follow the ideas from fast weights to today’s long-context models. Years mark selected milestones, and several ideas evolved in parallel.</p>
    <div class="choices eras">${join([['all','All years'],['early','Before 2017'],['base','2017–2021'],['recent','2022–2026']].map(([k,t])=>`<button data-era="${k}" aria-pressed="${k==='all'}">${t}</button>`))}</div>
    <div id="timeline">${join(years.map(y=>`<section data-period="${y<2017?'early':y<2022?'base':'recent'}"><h2>${y}</h2><div>${join(sorted.filter(x=>x.year===y).map(x=>`<a href="#${x.id}"><b>${motif(x.kind)}${x.title}</b><p>${x.summary}</p></a>`))}</div></section>`))}</div>`;
}
function glossaryPage(){
  $('#content').innerHTML=crumb('Glossary')+'<h1>Glossary</h1><p class="intro">The terms and symbols used throughout the guide.</p><dl>'+join(Object.entries(glossary).map(([k,v],i)=>`<div id="term-${i}"><dt>${k}</dt><dd>${v}</dd></div>`))+'</dl>';
  const i=Number(location.hash.split('/')[1]);
  if(Number.isInteger(i))requestAnimationFrame(()=>$('#term-'+i)?.scrollIntoView({block:'center'}));
}
function compare(){
  const pair=comparison.map(find);
  const row=(label,fn)=>'<h3>'+label+'</h3><div class="compare-row">'+join(pair.map(x=>'<div>'+fn(x)+'</div>'))+'</div>';
  $('#content').innerHTML=crumb('Compare')+'<h1>Compare mechanisms</h1><p class="intro">Pick two approaches to compare their purpose, computation and trade-offs.</p>'+
  '<div class="compare-row presets">'+join(pair.map((x,i)=>select('Mechanism '+(i+1),lessons.map(l=>[l.id,l.title]),x.id,'compare'+i)))+'</div>'+
  '<div class="compared">'+row('Main idea',x=>navLink(x,false)+'<p>'+x.year+' · '+x.summary+'</p>')+row('Problem',x=>x.problem)+row('Core operation',x=>x.steps[1]+'<div class="equation">'+escapeHTML(x.formula)+'</div>')+row('Cost and trade-offs',x=>'<b>'+x.cost+'</b><p>'+x.trade+'</p>')+row('Read more',x=>'<a href="#'+x.id+'">Explore '+x.title+'</a>')+'</div><p class="fine">n is the sequence length, m the target length, h the number of query heads and g the number of KV groups. Pair counts, memory use and wall-clock speed measure different things.</p>';
}
function themeIcon(){
  $('[data-action="theme"]').innerHTML=icon(document.documentElement.dataset.theme==='dark'?'sun':'moon',20);
}
function closeMenu(){
  document.body.classList.remove('menu-open');$('[data-action="menu"]').setAttribute('aria-expanded','false');
}
function search(){
  const q=$('#term').value.trim().toLowerCase();
  const results=lessons.filter(x=>([x.title,x.group,x.year,x.alias,x.summary,papers[x.paper],x.formula].join(' ')).toLowerCase().includes(q));
  const terms=Object.keys(glossary).map((t,i)=>[t,i]).filter(([t])=>q&&t.toLowerCase().includes(q));
  $('#hits').innerHTML=join(results.map(x=>`<a href="#${x.id}">${motif(x.kind)}${x.title}<small>${x.year}</small></a>`))+join(terms.map(([t,i])=>`<a href="#glossary/${i}">${icon('book')}${t}<small>Glossary</small></a>`))||'<p>No results. Try “cache”, “GQA” or a paper year.</p>';
  $('#hits').scrollTop=0;
}
function toast(txt){
  clearTimeout(timer);$('#toast').textContent=txt;timer=setTimeout(()=>$('#toast').textContent='',2400);
}
function expandDemo(){
  const dlg=$('#wide'),el=$('#demo');
  if(dlg.open){$('#demo-slot').append(el);dlg.close()}else{dlg.append(el);dlg.showModal()}
  renderDemo();$('#demo [data-action="expand"]').focus({preventScroll:true});
}
function action(key){
  switch(key){
    case 'menu':$('[data-action="menu"]').setAttribute('aria-expanded',document.body.classList.toggle('menu-open'));break;
    case 'theme':{
      const root=document.documentElement;root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
      try{localStorage.setItem('atlas-theme',root.dataset.theme)}catch{}themeIcon();break;
    }
    case 'close':$('#finder').close();break;
    case 'search':if($('#wide').open)expandDemo();closeMenu();$('#term').value='';search();$('#finder').showModal();$('#term').focus();break;
    case 'copy':{
      const url=location.href.split('#')[0]+(page==='guide'?'#'+current.id:location.hash);
      if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast('Link copied')).catch(()=>prompt('Copy link',url));
      else prompt('Copy link',url); break;
    }
    case 'reset':state=initial(current.kind);renderDemo();break;
    case 'expand':expandDemo();break;
    case 'sample':state.draw=sample(patchWeights);renderDemo();break;
  }
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a){if(a.closest('#finder'))$('#finder').close();closeMenu();if(a.hash===location.hash&&a.hash!=='#content')window.scrollTo(0,0);return}
  const b=e.target.closest('button,[data-action]');
  if(!b)return;
  const d=b.dataset;
  if(d.action)return action(d.action);
  if(d.era){
    document.querySelectorAll('[data-era]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    document.querySelectorAll('[data-period]').forEach(x=>x.hidden=d.era!=='all'&&x.dataset.period!==d.era);return;
  }
  for(const k of ['tab','row','v','patch'])if(d[k]!=null){state[k]=+d[k];renderDemo();return}
});
document.addEventListener('change',e=>{
  const key=e.target.dataset.set;
  if(key==='ex'){const old=state;state=initial(current.kind,+e.target.value);state.tab=old.tab;state.v=old.v;renderDemo()}
  if(key?.startsWith('compare')){
    const i=+key.slice(-1),p=[...comparison];
    if(p[1-i]===e.target.value)p[1-i]=p[i];
    p[i]=e.target.value;location.hash='compare/'+p.join('/');
  }
});
document.addEventListener('keydown',e=>{
  const searchOpen=$('#finder').open;
  if((e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!searchOpen&&e.target.tagName!=='SELECT')){e.preventDefault();action('search')}
  if(e.key==='Escape')closeMenu();
  if(searchOpen){
    const a=document.activeElement;
    if(e.key==='Enter'&&a===$('#term'))$('#hits a')?.click();
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      if(a===$('#term'))$('#hits a')?.focus();
      else (e.key==='ArrowDown'?a.nextElementSibling:a.previousElementSibling||$('#term'))?.focus();
    }
  }
});
$('#term').addEventListener('input',search);
$('#finder').addEventListener('click',e=>{if(e.target===$('#finder'))$('#finder').close()});
$('#wide').addEventListener('cancel',e=>{e.preventDefault();expandDemo()});
$('#wide').addEventListener('click',e=>{if(e.target===$('#wide'))expandDemo()});
document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon));
if(!/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='Ctrl K';
window.addEventListener('hashchange',navigate);
sidebar();themeIcon();navigate();
