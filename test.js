// Run with Node.js 18+ using only the standard library.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {lessons,papers} = require('./docs/content.js');
const {examples,flowKinds,initial,model,softmax,sum,tiled,memory,featureApprox,patchWeights,patchVisible,sample} = require('./docs/models.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' should equal '+b);
test('each lesson has a unique route, a source and a complete explanation',()=>{
  assert.equal(new Set(lessons.map(x=>x.id)).size,lessons.length);
  for(const x of lessons){
    assert.match(x.id,/^[a-z0-9-]+$/);
    assert.ok(papers[x.paper]);assert.equal(x.steps.length,3);
    for(const value of [x.group,x.title,x.summary,x.problem,...x.steps,x.formula,x.cost,x.trade])assert.ok(value);
  }
});
test('ordinary weights sum to one and signed rows sum to 1 − λ',()=>{
  for(const k of flowKinds) for(const ex of examples.keys()){
    const s=initial(k,ex),m=model(k,s);
    assert.ok(m.selected);
    m.rows.forEach((r,i)=>{
      near(sum(r.w),k==='diff'?1-s.v:1);
      assert.ok(Number.isFinite(r.out));
      r.allow.forEach((ok,j)=>{
        if(!ok)assert.equal(r.w[j],0);
        if(['causal','alibi','stride','dsa','sas','dual'].includes(k)&&j>i)assert.equal(ok,false);
        if(k==='window')assert.equal(ok,Math.abs(i-j)<=s.v);
      });
    });
  }
});
test('opening example and numerical stability',()=>{
  const m=model('self',initial('self'));near(m.selected.w[1],.56);
  near(sum(softmax([-Infinity,1000,995])),1);
  near(model('gate',{...initial('gate'),v:0}).selected.out,0);
});
test('online softmax matches dense attention across examples and rows',()=>{
  for(const ex of examples.keys())for(const r of model('self',initial('self',ex)).rows){
    near(tiled(r.scores,r.values,4).out,r.out);
  }
});
test('memory, features and image examples',()=>{
  near(memory('linear',3).read,6);near(memory('fast',3).read,12);near(memory('delta',3).read,6.9184);
  for(const n of [2,4,8,16])near(sum(featureApprox(n).approx),1);
  near(sum(patchWeights),1);assert.equal(sample(patchWeights,0),0);assert.equal(sample(patchWeights,.99999),15);
  assert.equal(patchVisible(27,28,0),false);assert.equal(patchVisible(27,28,2),true);
});
test('every lesson and diagram produces markup for its controls',()=>{
  const runtime=vm.createContext({});
  for(const name of ['content','models','app']){
    const src=fs.readFileSync(__dirname+'/docs/'+name+'.js','utf8').split("document.addEventListener('click'")[0];
    vm.runInContext(src,runtime);
  }
  const outputs=vm.runInContext(`lessons.flatMap(x=>{
    current=x;state=initial(x.kind);
    if(!flowKinds.includes(x.kind))return [special(x.kind)];
    const out=[];
    for(let ex=0;ex<3;ex++){
      state=initial(x.kind,ex);
      const m=model(x.kind,state);
      for(const row of range(m.queries.length)){
        state.row=row;const view=model(x.kind,state);
        out.push(flowGraph(view),heatmap(view),mathView(view),insight(view));
      }
    }
    return out;
  })`,runtime);
  for(const html of outputs){assert.ok(html);assert.doesNotMatch(html,/undefined|NaN/)}
});
