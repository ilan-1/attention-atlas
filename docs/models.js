// Pure demonstration models. The inputs are designed for teaching, not model traces.
const examples = [
  {words:'The cat purred because it felt safe',start:4,
   mass:[[8,67,9,3,4,3,6],[19,13,44,4,9,4,7],[4,51,9,10,7,6,13],[3,8,34,5,10,24,16],[3,56,10,4,7,8,12],[3,13,6,4,32,5,37],[3,14,6,7,22,41,7]],
   note:'Here, “it” refers to the cat that purred.'},
  {words:'The keys near the door are missing',start:5,
   mass:[[5,73,7,3,5,4,3],[21,7,14,3,9,16,30],[4,29,7,9,43,3,5],[5,5,8,3,71,2,6],[3,15,19,43,8,5,7],[4,54,3,3,9,6,21],[5,45,5,3,6,25,11]],
   note:'The plural verb agrees with “keys,” even though “door” is closer.'},
  {words:'We rested on the bank by water',start:4,
   mass:[[7,63,4,3,8,6,9],[30,5,22,4,20,5,14],[4,31,4,7,43,3,8],[3,7,8,4,65,3,10],[3,10,6,9,5,15,52],[3,6,5,4,30,6,46],[4,9,4,3,45,26,9]],
   note:'The nearby water suggests a riverbank rather than a financial institution.'}
];
const align = {words:'The cat is sleeping',target:'Le chat dort',start:1,mass:[[78,14,5,3],[6,81,4,9],[3,8,26,63]],note:'The target step for “chat” draws most strongly on the English word “cat”.'};
const range = n=>Array.from({length:n},(_,i)=>i);
const sum = arr=>arr.reduce((a,b)=>a+b,0);
const dot = (a,b)=>sum(a.map((x,i)=>x*b[i]));
function softmax(a) {
  const m=Math.max(...a), p=a.map(x=>Math.exp(x-m)), z=sum(p);
  return p.map(x=>x/z);
}
const isAligned = kind=>['cross','mul','add'].includes(kind);
const flowKinds=['self','scale','cross','causal','add','mul','stride','lsh','window','global','bird','relative','rope','alibi','diff','gate','dsa','sas','dual'];
const defaults={scale:1,window:1,global:0,bird:0,stride:3,lsh:0,relative:1,rope:1,alibi:0.45,diff:0.6,gate:0.6,dsa:3,sas:2,dual:0.8,mha:8,mqa:1,gqa:2,mla:512,flash:1,vit:1,swin:0,hard:0,fast:2,linear:2,delta:2,performer:2,linformer:3,nsa:1,hybrid:0};
function initial(kind,ex=0) {
  const info=isAligned(kind)?align:examples[ex];
  return {ex,row:['dsa','sas','dual','stride','alibi'].includes(kind)?5:info.start,v:defaults[kind]??0,tab:0,patch:27,draw:10};
}
function blocks(weights,size,limit){
  const masses=range(Math.ceil(weights.length/size)).map(b=>({b,w:sum(weights.slice(b*size,(b+1)*size))})).sort((a,b)=>b.w-a.w);
  let total=0, keep=[];
  for(const {b,w} of masses){keep.push(b);total+=w;if(total+1e-9>=limit)break}
  return keep;
}
function model(kind,state){
  const {ex,v,row}=state,info=isAligned(kind)?align:examples[ex];
  const keys=info.words.split(' '), queries=info.target?info.target.split(' '):keys;
  const n=keys.length, ids=range(n), d=n;
  const buckets=v?[1,1,0,1,0,0,1]:[0,1,2,0,1,2,1];
  const rows=info.mass.map((mass,i)=>{
    // For the default diagram q_i = sqrt(d) e_i and k_j[i] = log(mass_ij).
    // Dividing the dot product by sqrt(d) recovers these illustrative logits.
    const base=mass.map(x=>Math.log(x));
    let scores=[...base],allow=ids.map(()=>true),other=null,extra=[];
    if(kind==='add'||kind==='mul'){
      const q=[[1.6,-1],[-1,1.8],[1.4,1.5]][i],k=[[1.6,-1],[-1.4,1.5],[0.8,0.9],[1.5,1.6]];
      scores=k.map(t=>kind==='mul'?dot(q,[1.2*t[0],t[1]]):
        sum(q.map((x,h)=>2*(Math.tanh(x-t[h]+0.6)-Math.tanh(x-t[h]-0.6)))));
    }
    if(kind==='scale'&&!v) scores=base.map(x=>x*Math.sqrt(d));
    if(kind==='relative') scores=base.map((x,j)=>x+v*[-0.4,0.8,0,-0.3,0.15][Math.max(-2,Math.min(2,j-i))+2]);
    if(kind==='rope') scores=base.map((x,j)=>x+Math.cos((j-i)*v));
    if(kind==='alibi') scores=base.map((x,j)=>x-v*(i-j));
    if(['causal','alibi','dsa','sas','dual'].includes(kind))allow=ids.map(j=>j<=i);
    if(kind==='stride')allow=ids.map(j=>i>=j&&(i-j<v||(i-j)%v===0));
    if(kind==='lsh')allow=ids.map(j=>buckets[i]===buckets[j]);
    if(kind==='window') allow=ids.map(j=>Math.abs(i-j)<=v);
    if(kind==='global'||kind==='bird')allow=ids.map(j=>Math.abs(i-j)<=1||i===v||j===v||(kind==='bird'&&j===[4,5,6,1,2,3,1][i]));
    if(['dsa','sas','dual'].includes(kind)){
      // Stand-ins for low-cost relevance estimates, kept distinct from the full attention scores.
      extra=softmax(base.map((x,j)=>j<=i?0.78*x+0.4*Math.cos(3*i+j):-Infinity));
      if(kind==='dual'){
        const keep=blocks(extra,2,v);
        allow=ids.map(j=>j<=i&&keep.includes(Math.floor(j/2)));
      }else{
        const cut=kind==='sas'?i-i%2:i+1;
        const best=ids.slice(0,cut).sort((a,b)=>extra[b]-extra[a]).slice(0,v);
        allow=ids.map(j=>j<=i&&(j>=cut||best.includes(j)));
      }
    }
    scores=scores.map((x,j)=>allow[j]?x:-Infinity);
    const prob=softmax(scores);
    if(kind==='diff')other=softmax(base.map((x,j)=>0.25*x+Math.cos(j-i)));
    const w=prob.map((x,j)=>other?x-v*other[j]:x);
    const values=ids.map(j=>[2,8,-1,4,5,3,6][j]);
    const mix=dot(w,values),out=kind==='gate'?v*mix:mix;
    return {scores,allow,other,prob,w,values,mix,out,extra};
  });
  return {keys,queries,rows,selected:rows[row],info,d,buckets};
}
// One-row online softmax with at most two resident scores per tile.
function tiled(scores,values,tiles){
  let hi=-Infinity,z=0,y=0;
  for(let i=0;i<Math.min(tiles*2,scores.length);i+=2){
    const a=scores.slice(i,i+2),m=Math.max(hi,...a),scale=Math.exp(hi-m);
    const w=a.map(x=>Math.exp(x-m));
    z=z*scale+sum(w); y=y*scale+dot(w,values.slice(i,i+2)); hi=m;
  }
  return {hi,z,y,out:y/z};
}
// A two-coordinate key and one scalar value make every state update visible.
function memory(kind,steps){
  const events=[['A',[1,0],4],['B',[0,1],6],['A',[1,0],8],['B',[0,1],2]];
  let a=[0,0],z=[0,0];
  const log=events.map(([name,k,val])=>{
    const prev=a;
    const decay=kind==='delta'?0.9:1;
    const decayed=prev.map(x=>x*decay);
    const change=kind==='delta'?0.8*(val-dot(decayed,k)):val;
    a=k.map((x,i)=>decayed[i]+change*x);
    z=k.map((x,i)=>z[i]+x);
    return {name,val,prev,change,state:a,z,read:kind==='linear'?a[0]/z[0]:a[0]};
  });
  return {log,...log[steps-1]};
}
// A small positive random feature example in one dimension. Fixed directions for replay.
function featureApprox(r){
  const dirs=[-0.61,0.33,1.07,-1.64,0.77,-0.09,-0.97,1.95,-0.42,0.49,1.39,-1.21,0.14,-0.78,0.93,-0.26];
  const keys=[-1.3,-0.6,0.2,0.9,1.4],q=0.8;
  const f=x=>dirs.slice(0,r).map(w=>Math.exp(w*x-x*x/2)/Math.sqrt(r));
  const k=keys.map(x=>dot(f(x),f(q)));
  return {keys,exact:softmax(keys.map(x=>q*x)),approx:k.map(x=>x/sum(k))};
}
const patchWeights = [0.02,0.04,0.03,0.03,0.06,0.09,0.08,0.04,0.02,0.07,0.20,0.09,0.04,0.05,0.10,0.04];
function sample(p,random=Math.random()){
  let s=0;
  return p.findIndex(x=>(s+=x)>random);
}
function patchVisible(i,j,shift){
  const region=x=>Math.floor((x%8+shift)/4)+3*Math.floor((Math.floor(x/8)+shift)/4);
  return region(i)===region(j);
}
if(typeof module!=='undefined') module.exports={range,examples,initial,model,flowKinds,softmax,sum,tiled,memory,featureApprox,patchWeights,patchVisible,sample};
