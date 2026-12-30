// Fixed t=4 analytic rectangle source; no seed search. NodeJS standalone.
const result=(()=>{"use strict";
const t=4,n=3*t,A=i=>i,B=i=>t+i,H=i=>2*t+i,P=v=>[v,1],N=v=>[v,0],rows=[];
for(let i=0;i<t;i++){let j=(i+1)%t;rows.push([P(A(i)),P(B(i)),P(H(i))],[P(A(i)),P(B(i)),N(H(i))],[N(A(i)),N(B(i)),P(H(j))],[N(A(i)),N(B(i)),N(H(j))])}
for(let i=0;i<t;i++)rows.push([P(A(i)),P(B(i)),P(H((i+1)%t))]);
const assert=(x,m)=>{if(!x)throw Error(m)};
const occ=Array.from({length:n},()=>[[],[]]);
for(let r=0;r<rows.length;r++){assert(new Set(rows[r].map(x=>x[0])).size===3,"proper");for(const [v,s] of rows[r])occ[v][s].push(r)}
assert(occ.every(([nn,pp])=>nn.length===2&&pp.length===3),"balanced exact5");
const E=[],U=[],adj=Array.from({length:rows.length},()=>[]);
for(let v=0;v<n;v++){const [neg,pos]=occ[v];for(let k=0;k<2;k++){const id=E.length;E.push({v,a:pos[k],b:neg[k]});adj[pos[k]].push(id);adj[neg[k]].push(id)}U.push({v,r:pos[2]})}
const comps=[],seen=new Set;
for(let r=0;r<rows.length;r++)if(!seen.has(r)){let q=[r],es=new Set;seen.add(r);for(let i=0;i<q.length;i++)for(const e of adj[q[i]]){es.add(e);const {a,b}=E[e],v=a===q[i]?b:a;if(!seen.has(v)){seen.add(v);q.push(v)}}comps.push({R:q.sort((a,b)=>a-b),E:[...es].sort((a,b)=>a-b),U:U.filter(x=>q.includes(x.r))})}
const trueRow=(w,r)=>rows[r].some(([v,s])=>((w>>v)&1)===s);
const combos=(arr,k)=>{if(k===0)return [[]];if(k<0||k>arr.length)return [];return arr.flatMap((x,i)=>combos(arr.slice(i+1),k-1).map(z=>[x,...z]))};
const put=(pins,v,s)=>{if(pins.has(v)&&pins.get(v)!==s)return false;pins.set(v,s);return true};
function orientedMenus(C){
 const menus=[];let patterns=0,shapeReject=0,pinReject=0;
 for(let s=0;s<=C.U.length;s++)for(const stubs of combos(C.U,s)){
  if(new Set(stubs.map(z=>z.r)).size!==s)continue;
  const q=C.E.length-C.R.length+s;
  for(const om of combos(C.E,q)){
   patterns++;
   const F=C.E.filter(e=>!om.includes(e)),fa=new Map(C.R.map(r=>[r,[]]));
   for(const eid of F){const e=E[eid];fa.get(e.a).push(eid);fa.get(e.b).push(eid)}
   let dirLists=[new Map()],bad=false,seen=new Set;
   for(const r of C.R)if(!seen.has(r)){
    const Q=[r],fs=new Set;seen.add(r);
    for(let i=0;i<Q.length;i++)for(const eid of fa.get(Q[i])){fs.add(eid);const {a,b}=E[eid],v=a===Q[i]?b:a;if(!seen.has(v)){seen.add(v);Q.push(v)}}
    const SS=stubs.filter(z=>Q.includes(z.r)),fsArr=[...fs];if(fsArr.length!==Q.length-SS.length||SS.length>1){bad=true;break}
    const walk=(starts,excluded)=>{const m=new Map(),vs=new Set(starts),queue=[...starts];for(let i=0;i<queue.length;i++)for(const e of fa.get(queue[i]))if(!excluded.has(e)){const {a,b}=E[e],v=a===queue[i]?b:a;if(!vs.has(v)){vs.add(v);queue.push(v);m.set(e,v)}}return m};
    let modes=[];
    if(SS.length===1){modes=[walk([SS[0].r],new Set)]}
    else{
     if(fsArr.length!==Q.length){bad=true;break}
     const remain=new Set(fsArr),deg=new Map(Q.map(v=>[v,fa.get(v).length])),leaf=Q.filter(v=>deg.get(v)<=1);
     for(let p=0;p<leaf.length;p++){let v=leaf[p];for(const e of fa.get(v))if(remain.delete(e)){const {a,b}=E[e],w=a===v?b:a;deg.set(w,deg.get(w)-1);if(deg.get(w)===1)leaf.push(w)}}
     const cycle=[...remain],verts=[...new Set(cycle.flatMap(e=>[E[e].a,E[e].b]))];if(!cycle.length){bad=true;break}
     const trees=walk(verts,remain);
     for(const first of [E[cycle[0]].a,E[cycle[0]].b]){
      const m=new Map(trees),visited=new Set;let old=-1,r=first;
      while(visited.size<cycle.length){let en=visited.size===0?cycle[0]:fa.get(r).find(e=>remain.has(e)&&e!==old&&!visited.has(e));if(en===undefined){bad=true;break}visited.add(en);const {a,b}=E[en],w=a===r?b:a;m.set(en,w);old=en;r=w}
      modes.push(m)
     }
    }
    if(bad)break;
    dirLists=dirLists.flatMap(x=>modes.map(y=>new Map([...x,...y])));
   }
   if(bad){shapeReject++;continue}
   for(const d of dirLists){let pins=new Map,ok=true;for(const e of stubs)ok&&=put(pins,e.v,1);
    for(const [eid,row] of d){const e=E[eid];ok&&=put(pins,e.v,row===e.a?1:0)}
    if(ok){assert(d.size+stubs.length===C.R.length,"provider count");menus.push(pins)}else pinReject++;
   }
  }
 }
 return{menus,patterns,shapeReject,pinReject}
}
function matchingFeasible(C,pins){
 const resources=[...C.E.map(e=>({kind:0,...E[e]})),...C.U.map(x=>({kind:1,...x}))];
 const counts=new Map;for(const r of resources)counts.set(r.v,(counts.get(r.v)||0)+1);
 const reps=[...counts].filter(([v,c])=>c>1&&!pins.has(v)).map(([v])=>v);
 for(let mask=0;mask<(1<<reps.length);mask++){
  const fixed=new Map(pins);reps.forEach((v,i)=>fixed.set(v,(mask>>i)&1));
  const nei=new Map(C.R.map(r=>[r,[]]));resources.forEach((r,i)=>{let f=fixed.get(r.v);if(r.kind===0){if(f===undefined||f===1)nei.get(r.a).push(i);if(f===undefined||f===0)nei.get(r.b).push(i)}else if(f===undefined||f===1)nei.get(r.r).push(i)});
  const mate=Array(resources.length).fill(-1);
  const aug=(r,seen)=>{for(const k of nei.get(r)){if(seen.has(k))continue;seen.add(k);if(mate[k]===-1||aug(mate[k],seen)){mate[k]=r;return true}}return false};
  if(C.R.every(r=>aug(r,new Set)))return true;
 }
 return false;
}
const groupResults=[],globalQ=[];
for(const C of comps){
 const u=C.U.length,e=C.E.length,v=C.R.length,kappa=e+u-v,vars=[...new Set(C.R.flatMap(r=>rows[r].map(x=>x[0])))],{menus,patterns,shapeReject,pinReject}=orientedMenus(C);
 const truths=[];
 for(let m=0;m<(1<<vars.length);m++){let w=0;for(let i=0;i<vars.length;i++)if((m>>i)&1)w|=1<<vars[i];const truth=C.R.every(r=>trueRow(w,r)),menu=menus.some(p=>[...p].every(([x,s])=>((w>>x)&1)===s));assert(truth===menu,"menu exact");if(truth)truths.push(w)}
 const clauses=[];for(let i=0;i<vars.length;i++)for(let j=i;j<vars.length;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)if(!truths.some(w=>((w>>vars[i])&1)===a&&((w>>vars[j])&1)===b))clauses.push([vars[i],a,vars[j],b]);
 let qwords=0;for(let m=0;m<(1<<vars.length);m++){let w=0;for(let i=0;i<vars.length;i++)if((m>>i)&1)w|=1<<vars[i];if(clauses.every(([x,a,y,b])=>((w>>x)&1)!==a||((w>>y)&1)!==b))qwords++}
 globalQ.push(...clauses);
 const resourceCounts=new Map;for(const eid of C.E){const x=E[eid].v;resourceCounts.set(x,(resourceCounts.get(x)||0)+1)}for(const st of C.U)resourceCounts.set(st.v,(resourceCounts.get(st.v)||0)+1);
 const rRepeat=[...resourceCounts.values()].filter(c=>c>1).length;
 const sole=[];
 for(const ri of C.R){let possible=[];for(let k=0;k<3;k++){const pins=new Map(rows[ri].map(([v,s],i)=>[v,i===k?s:1-s]));const m=matchingFeasible(C,pins),truth=truths.some(w=>[...pins].every(([v,s])=>((w>>v)&1)===s));assert(m===truth,"matching sole pattern");possible.push(m)}sole.push(possible)}
 assert(matchingFeasible(C,new Map)===Boolean(truths.length),"matching group nonempty");
 assert(sole.every(a=>!a.every(Boolean))===(qwords===truths.length),"sole witness bijunctivity");
 groupResults.push({rRepeat,sole,rows:C.R,e,u,kappa,patterns,shapeReject,pinReject,affineModes:menus.length,truths:truths.length,qwords,bijunctive:qwords===truths.length})
}
const reach=new Set([0]),qq=[0];for(let p=0;p<qq.length;p++){const x=qq[p],ne=x<n?rows.flatMap((r,i)=>r.some(([v])=>v===x)?[n+i]:[]):rows[x-n].map(([v])=>v);for(const y of ne)if(!reach.has(y)){reach.add(y);qq.push(y)}}assert(reach.size===n+rows.length,'source connected');
let qGlob=0,exact=0,extra=0;for(let w=0;w<(1<<n);w++){let q=globalQ.every(([x,a,y,b])=>((w>>x)&1)!==a||((w>>y)&1)!==b),sat=rows.every((_,r)=>trueRow(w,r));exact+=Number(sat);qGlob+=Number(q);extra+=Number(q&&!sat);assert(!sat||q,"all targets retained")}
assert(comps.length===2*t&&groupResults.filter(x=>x.bijunctive).length===t&&extra===0&&exact===1<<(2*t),"global analytic control");
return{t,n,m:rows.length,balanced:true,connected:true,componentCount:comps.length,groups:groupResults,globalWords:1<<n,globalQWords:qGlob,exact,globalQExtra:extra}
})();
console.log(JSON.stringify(result,null,2));
