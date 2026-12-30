'use strict';
let checks=0;function ok(x){if(!x)throw Error('assert '+checks);checks++}
const key=(x,i,y,j)=>x===y?(i<j?-1:i>j?1:0):(x<y?-1:1);
const abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>a.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),L1=a=>a.reduce((s,x)=>s+abs(x),0n),Li=a=>a.reduce((s,x)=>max(s,abs(x)),0n),d2=(a,b)=>norm(sub(a,b));
function quant(p,h){return p.map(x=>(x<0n?-1n:1n)*((abs(x)+h/2n)/h)*h)}
function coarse(p,q,h){let z=quant(p,h),f=norm(q)+norm(p)-2n*dot(q,z),err=2n*L1(q)*Li(sub(p,z));return [max(0n,f-err),f+err]}
function local(p,s,q,h){let d=sub(p,s),r=sub(q,s),z=quant(d,h),f=norm(r)+norm(d)-2n*dot(r,z),err=2n*L1(r)*Li(sub(d,z));return [max(0n,f-err),f+err]}
const equal=(a,b)=>JSON.stringify(a,(k,v)=>typeof v==='bigint'?v.toString():v)===JSON.stringify(b,(k,v)=>typeof v==='bigint'?v.toString():v);
function make(c,online){
  const {truth,cost,initial,pts,q,h,adj,anchored}=c,n=truth.length;
  let L=initial.map(x=>x[0]),U=initial.map(x=>x[1]),mask=0,M=0,load=Array(n).fill(0),charges=[],reads=[],reqs=[],events=[],free=0,witnessSteps=0;
  const known=i=>Boolean(mask>>i&1),lower=i=>known(i)?truth[i]:L[i],upper=i=>known(i)?truth[i]:U[i];
  function fetch(i){ok(!known(i)&&load[i]===cost[i]);mask|=1<<i;reads.push(i)}
  function single(i){let d=cost[i]-load[i];ok(d>0);load[i]+=d;charges.push([d,i]);fetch(i)}
  function pair(i,j){ok(!known(i)&&!known(j));let d=Math.min(cost[i]-load[i],cost[j]-load[j]);ok(d>0);load[i]+=d;load[j]+=d;charges.push([d,i,j]);for(let v of [i,j])if(load[v]===cost[v])fetch(v)}
  function anchor(i){if(!anchored)return;M|=1<<i;events.push(['anchor',i]);if(online&&!known(i))single(i);for(let j of [i,...adj[i]]){let z=local(pts[j],pts[i],q,h);L[j]=max(L[j],z[0]);U[j]=min(U[j],z[1]);ok(L[j]<=truth[j]&&truth[j]<=U[j])}}
  function cmp(i,j){let ans=key(truth[i],i,truth[j],j);reqs.push({type:'cmp',S:[i,j],lo:[L[i],L[j]],hi:[U[i],U[j]],answer:ans});if(!online||i===j)return ans;
    function get(){if(key(upper(i),i,lower(j),j)<0)return -1;if(key(upper(j),j,lower(i),i)<0)return 1;return null}
    let a=get();if(a!==null)free++;if(a===null){if(!known(i)&&!known(j))pair(i,j);a=get();if(a===null){ok(known(i)!==known(j));single(known(i)?j:i);a=get()}}ok(a===ans);return a;
  }
  function extreme(S,dir){
    S=[...new Set(S)];ok(S.length>0);let ans=S.reduce((a,b)=>dir*key(truth[a],a,truth[b],b)<0?a:b);
    reqs.push({type:dir===1?'min':'max',S:[...S],lo:S.map(i=>L[i]),hi:S.map(i=>U[i]),answer:ans});
    if(!online)return ans;
    const lo=dir===1?lower:upper,hi=dir===1?upper:lower;
    let step=0;
    for(;;){let B=S.slice().sort((i,j)=>dir*key(lo(i),i,lo(j),j)),a=B[0],b=B[1];if(B.length===1||dir*key(hi(a),a,lo(b),b)<0){ok(a===ans);if(!step)free++;return a}
      ok(!known(a));step++;witnessSteps++;if(known(b))single(a);else pair(a,b);
    }
  }
  return {cmp,min:S=>extreme(S,1),max:S=>extreme(S,-1),anchor,event:(...x)=>events.push(x),done:()=>({reqs,events,mask,mandatory:M,charges,reads,load,free,witnessSteps})};
}
function runProgram(c,C){
  let {adj,entry,mode,ef}=c;
  if(mode==='greedy'){let v=entry;for(let i=0;i<=adj.length;i++){C.event('expand',v);C.anchor(v);let t=C.min([v,...adj[v]]);C.event('choose',t);if(t===v)return [v];v=t}throw Error('cycle')}
  if(mode==='beam'){let F=[entry],A=[entry],seen=new Set([entry]),k=0;while(F.length){ok(k++<=adj.length);let v=C.min(F);if(A.length===ef){let w=C.max(A);if(C.cmp(v,w)>0){C.event('stop',v,w);break}}
    F.splice(F.indexOf(v),1);C.event('expand',v);C.anchor(v);
    for(let x of adj[v]){if(seen.has(x))continue;seen.add(x);if(A.length<ef){A.push(x);F.push(x);C.event('admit',x,true)}else{let w=C.max([...A,x]),yes=w!==x;C.event('admit',x,yes);if(yes){C.event('evict',w);A.splice(A.indexOf(w),1);A.push(x);F.push(x)}}}
  }let R=[];while(A.length){let v=C.min(A);R.push(v);A.splice(A.indexOf(v),1)}return R}
  if(mode==='tight')return [C.min([0,1])];
  if(mode==='mixed'){let S=Array.from({length:c.truth.length},(_,i)=>i),R=[];while(S.length){let a=C.min(S);R.push(a);S.splice(S.indexOf(a),1);if(S.length&&a%2===0){let b=C.max(S);R.push(b);S.splice(S.indexOf(b),1);C.cmp(a,b)}}return R}
}
function ordered(q,i,j,mask,truth){let u=mask>>i&1?truth[i]:q.hi[q.S.indexOf(i)],l=mask>>j&1?truth[j]:q.lo[q.S.indexOf(j)];return key(u,i,l,j)<0}
function constraints(ref,truth){let forced=ref.mandatory,E=[];
  for(let q of ref.reqs){let pairs=[];if(q.type==='cmp'){if(q.S[0]!==q.S[1])pairs.push(q.answer<0?q.S:[q.S[1],q.S[0]])}
    else for(let j of q.S)if(j!==q.answer)pairs.push(q.type==='min'?[q.answer,j]:[j,q.answer]);
    for(let [i,j] of pairs){if(ordered(q,i,j,0,truth))continue;let a=ordered(q,i,j,1<<i,truth),b=ordered(q,i,j,1<<j,truth);if(a&&b)E.push((1<<i)|(1<<j));else if(a)forced|=1<<i;else if(b)forced|=1<<j;else forced|=(1<<i)|(1<<j)}
  }return {forced,E};
}
function valid(ref,truth,mask){if((mask&ref.mandatory)!==ref.mandatory)return false;for(let q of ref.reqs){if(q.type==='cmp'){if(q.S[0]!==q.S[1]){let [i,j]=q.answer<0?q.S:[q.S[1],q.S[0]];if(!ordered(q,i,j,mask,truth))return false}}
 else for(let j of q.S)if(j!==q.answer){let [i,k]=q.type==='min'?[q.answer,j]:[j,q.answer];if(!ordered(q,i,k,mask,truth))return false}}return true}
function legacy(c){
 const {truth,adj,entry,mode,ef}=c,E=[],cmp=(i,j)=>key(truth[i],i,truth[j],j),ex=(S,dir)=>S.reduce((v,u)=>dir*cmp(v,u)<0?v:u);
 if(mode==='greedy'){let v=entry;for(let k=0;k<=adj.length;k++){E.push(['expand',v]);let x=ex([v,...adj[v]],1);E.push(['choose',x]);if(x===v)return {R:[v],E};v=x}throw Error('legacy cycle')}
 let F=[entry],A=[entry],seen=new Set([entry]);while(F.length){let v=ex(F,1);if(A.length===ef){let w=ex(A,-1);if(cmp(v,w)>0){E.push(['stop',v,w]);break}}
 F.splice(F.indexOf(v),1);E.push(['expand',v]);for(let x of adj[v]){if(seen.has(x))continue;seen.add(x);let yes=A.length<ef||cmp(x,ex(A,-1))<0;E.push(['admit',x,yes]);if(yes){A.push(x);F.push(x);if(A.length>ef){let w=ex(A,-1);E.push(['evict',w]);A.splice(A.indexOf(w),1)}}}}
 return {R:A.slice().sort(cmp),E};
}
function test(c){let R=make(c,false),r=runProgram(c,R),ref=R.done(),O=make(c,true),z=runProgram(c,O),o=O.done();ok(equal(r,z)&&equal(ref.events,o.events)&&equal(ref.reqs,o.reqs));if(c.mode==='greedy'||c.mode==='beam'){let V=legacy(c);ok(equal(r,V.R)&&equal(ref.events.filter(e=>e[0]!=='anchor'),V.E))}let {forced,E}=constraints(ref,c.truth),opt=Infinity,valids=0;
 for(let M=0;M<1<<c.truth.length;M++){let v=valid(ref,c.truth,M),formula=(M&forced)===forced&&E.every(e=>M&e);ok(v===formula);if(v){valids++;for(let ch of o.charges)ok(ch.slice(1).some(i=>M>>i&1));let cost=c.cost.reduce((s,x,i)=>s+((M>>i&1)?x:0),0);opt=Math.min(opt,cost)}}
 let pay=o.reads.reduce((s,i)=>s+c.cost[i],0),Z=o.charges.reduce((s,e)=>s+e[0],0);ok(pay<=2*Z&&Z<=opt);ok((o.mask&ref.mandatory)===ref.mandatory);ok(o.load.every((v,i)=>v<=c.cost[i]&&(!(o.mask>>i&1)||v===c.cost[i])));
 return {requests:ref.reqs.length,ties:ref.reqs.reduce((s,T)=>s+(T.type==='cmp'?(T.S[0]!==T.S[1]&&c.truth[T.S[0]]===c.truth[T.S[1]]?1:0):T.S.filter(j=>j!==T.answer&&c.truth[j]===c.truth[T.answer]).length),0),min:ref.reqs.filter(x=>x.type==='min').length,max:ref.reqs.filter(x=>x.type==='max').length,cmp:ref.reqs.filter(x=>x.type==='cmp').length,winnerIneq:ref.reqs.reduce((s,x)=>s+(x.type==='cmp'?1:x.S.length-1),0),free:o.free,witnessSteps:o.witnessSteps,expansions:ref.events.filter(x=>x[0]==='expand').length,admissions:ref.events.filter(x=>x[0]==='admit').length,returned:r,reads:o.reads,pay,Z,opt,valids,optional:E.length};
}
let seed=918273645;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let random=[];for(let t=0;t<64;t++){let n=7+t%3,truth=Array.from({length:n},()=>BigInt(rnd(21))),initial=truth.map(x=>[x-BigInt(rnd(9)),x+BigInt(rnd(9))]),cost=truth.map(()=>1+rnd(30));random.push(test({truth,initial,cost,mode:'mixed'}))}
const tight=[test({truth:[9n,16n],initial:[[1n,9n],[4n,16n]],cost:[1,1],mode:'tight'}),test({truth:[1n,4n],initial:[[1n,9n],[4n,16n]],cost:[1,1],mode:'tight'})];ok(tight.every(x=>x.pay===2&&x.opt===1));
let separation=[];
for(let n of [2,3,5,8,10]){let Q=64n*BigInt(n*n),pts=[...Array.from({length:n},(_,j)=>[Q+64n*BigInt(n),16n*BigInt(j+1)+4n]),[Q,16n]],q=[Q,0n],truth=pts.map(p=>d2(p,q)),initial=pts.map(p=>coarse(p,q,16n)),adj=pts.map((_,i)=>pts.map((_,j)=>j).filter(j=>j!==i));
 let c={truth,initial,pts,q,h:16n,adj,entry:0,cost:truth.map(()=>1),mode:'greedy',anchored:false},r=test(c);ok(r.pay===0&&r.opt===0&&r.returned[0]===n);
 // Independent brute certificate for reference running-min implementation, including all scan comparisons.
 let scan=[[0,...Array.from({length:n},(_,j)=>j+1)],[n,...Array.from({length:n},(_,j)=>j)]],pairs=[];
 for(let S of scan){let v=S[0];for(let u of S.slice(1)){if(key(truth[u],u,truth[v],v)<0){pairs.push([u,v]);v=u}else pairs.push([v,u])}}
 let cmpOpt=Infinity;
 for(let M=0;M<1<<(n+1);M++){let legal=pairs.every(([i,j])=>key(M>>i&1?truth[i]:initial[i][1],i,M>>j&1?truth[j]:initial[j][0],j)<0);if(legal)cmpOpt=Math.min(cmpOpt,truth.filter((_,i)=>M>>i&1).length)}
 ok(cmpOpt===n);separation.push({n,cmpOpt,semantic:r.opt,reads:r.reads.length,requests:r.requests,winnerIneq:r.winnerIneq,scanComparisons:pairs.length});
}
let P0=[[[0,0],[4,2],[9,-1],[13,1],[17,-3],[21,2],[25,0],[29,1],[33,-2],[40,2],[43,-1]], [[-4,0,2],[-3,4,1],[1,2,-1],[10,3,0],[14,0,1],[11,5,-2],[20,2,2],[22,4,-1],[24,1,0],[32,1,3],[35,0,-1],[33,4,2]], [[0,0],[7,1],[13,0],[19,-2],[1,7],[6,8],[14,7],[20,6],[0,13],[8,14],[13,12],[19,14]]],qs=[[[18,1],[39,0]],[[12,2,1],[34,3,0]],[[10,9],[18,13]]],physical=[];
for(let s=0;s<P0.length;s++){let P=P0[s].map(p=>p.map(BigInt)),n=P.length,adj=P.map((p,i)=>P.map((z,j)=>[j,d2(p,z)]).filter(x=>x[0]!==i).sort((a,b)=>a[1]===b[1]?a[0]-b[0]:a[1]<b[1]?-1:1).slice(0,4).map(x=>x[0])),cost=P.map((_,j)=>1+((j*7+s*11)%19));if(s===0)adj[0]=[1];
 for(let qi=0;qi<qs[s].length;qi++)for(let h of [4n,12n])for(let [mode,ef] of [['greedy',1],['beam',2],['beam',4]]){let group=[];for(let shift of [0n,100000n])for(let anchored of [false,true]){let pts=P.map(p=>p.map((x,j)=>x+shift*BigInt(j+1))),q=qs[s][qi].map((x,j)=>BigInt(x)+shift*BigInt(j+1)),truth=pts.map(p=>d2(p,q)),initial=anchored?pts.map(()=>[0n,1000000000000000000n]):pts.map(p=>coarse(p,q,h)),r=test({truth,initial,pts,q,h,adj,entry:0,cost,mode,ef,anchored});group.push({shift:Number(shift),anchored,...r})}
   ok(group.every(x=>equal(x.returned,group[0].returned)&&x.expansions===group[0].expansions&&x.admissions===group[0].admissions));ok(equal(group[1].reads,group[3].reads)&&group[1].pay===group[3].pay&&group[1].opt===group[3].opt);physical.push({stock:s,query:qi,h:Number(h),mode,ef,group});
 }}
let failure=[];for(let mode of ['greedy','beam']){let pts=[[0n,0n],[1n,0n],[100n,0n],[101n,1n]],q=[100n,0n],truth=pts.map(p=>d2(p,q)),adj=[[1],[0],[3],[2]],initial=pts.map(p=>coarse(p,q,4n)),r=test({pts,q,h:4n,truth,adj,initial,cost:[1,2,3,4],entry:0,ef:2,mode,anchored:false});ok(r.returned[0]!==2);failure.push({mode,global:2,best:r.returned[0]})}
const aggregate=xs=>{let r={banks:xs.length,requests:0,ties:0,min:0,max:0,cmp:0,winnerIneq:0,free:0,witnessSteps:0,expansions:0,admissions:0,pay:0,opt:0,reads:0};for(let x of xs){for(let k in r)if(k!=='banks')r[k]+=k==='reads'?x.reads.length:x[k]}return r};
let agg={random:aggregate(random),abs0:aggregate(physical.map(x=>x.group[0])),anchor0:aggregate(physical.map(x=>x.group[1])),absShift:aggregate(physical.map(x=>x.group[2])),anchorShift:aggregate(physical.map(x=>x.group[3]))};
const compact=x=>[x.requests,x.ties,x.min,x.max,x.cmp,x.winnerIneq,x.free,x.witnessSteps,x.expansions,x.admissions,x.pay,x.Z,x.opt,x.reads.length,x.valids,x.optional];
console.log(JSON.stringify({checks,agg,tight:tight.map(compact),separation,failure,random:random.map(compact),physical:physical.map(x=>({...x,group:x.group.map(y=>({shift:y.shift,anchored:y.anchored,values:compact(y),reads:y.reads,returned:y.returned}))}))}));
