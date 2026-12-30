'use strict';
let assertions=0;function ck(x){if(!x)throw Error('assert '+assertions);assertions++}
const qp=(a,i,b,j)=>a===b?(i<j?-1:i>j?1:0):a<b?-1:1;
const norm=p=>p.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),abs=x=>x<0n?-x:x,L1=p=>p.reduce((s,x)=>s+abs(x),0n),Linfty=p=>p.reduce((s,x)=>abs(x)>s?abs(x):s,0n),squ=(a,b)=>norm(sub(a,b)),max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const quant=(p,h)=>p.map(x=>{let s=x<0n?-1n:1n,v=abs(x);return s*((v+h/2n)/h)*h});
function absInterval(p,q,h){let c=quant(p,h),err=2n*Linfty(sub(p,c))*L1(q),f=norm(q)+norm(p)-2n*dot(q,c);return [max(0n,f-err),f+err]}
function deltaInterval(p,s,q,h){let d=sub(p,s),z=sub(q,s),c=quant(d,h),err=2n*Linfty(sub(d,c))*L1(z),f=norm(z)+norm(d)-2n*dot(z,c);return [max(0n,f-err),f+err]}
function guarantee(i,j,l,u,truth,mask){if(i===j)return 0;const li=(mask>>i&1)?truth[i]:l[i],ui=(mask>>i&1)?truth[i]:u[i],lj=(mask>>j&1)?truth[j]:l[j],uj=(mask>>j&1)?truth[j]:u[j];if(qp(ui,i,lj,j)<0)return -1;if(qp(uj,j,li,i)<0)return 1;return null}
function makeCtx(config,online){
  const {truth,cost,initial,pts,query,h,adj,anchored}=config,n=truth.length;
  let l=initial.map(x=>x[0]),u=initial.map(x=>x[1]),mask=0,mandatory=0,reads=[],charges=[],load=Array(n).fill(0),trace=[],events=[];
  function fetch(i){ck(!(mask>>i&1));ck(load[i]===cost[i]);mask|=1<<i;reads.push(i)}
  function charge(v){let d=cost[v]-load[v];ck(d>0);load[v]+=d;charges.push([d,v]);fetch(v)}
  function anchor(i){if(!anchored)return;mandatory|=1<<i;events.push(['anchor',i]);if(online&&!(mask>>i&1))charge(i);
    for(let j of [i,...adj[i]]){let t=deltaInterval(pts[j],pts[i],query,h);l[j]=max(l[j],t[0]);u[j]=min(u[j],t[1]);ck(l[j]<=truth[j]&&truth[j]<=u[j]);}
  }
  function cmp(i,j){let actual=qp(truth[i],i,truth[j],j),ans=actual;
    let lo=[l[i],l[j]],hi=[u[i],u[j]];ck(lo[0]<=truth[i]&&truth[i]<=hi[0]&&lo[1]<=truth[j]&&truth[j]<=hi[1]);
    if(online&&i!==j){ans=guarantee(i,j,l,u,truth,mask);
      if(ans===null){let a=mask>>i&1,b=mask>>j&1;ck(!(a&&b));
        if(!a&&!b){let d=Math.min(cost[i]-load[i],cost[j]-load[j]);ck(d>0);load[i]+=d;load[j]+=d;charges.push([d,i,j]);for(let v of [i,j])if(load[v]===cost[v])fetch(v)}
        ans=guarantee(i,j,l,u,truth,mask);
        if(ans===null){a=mask>>i&1;b=mask>>j&1;ck(a!==b);charge(a?j:i);ans=guarantee(i,j,l,u,truth,mask)}
      }
      ck(ans===actual);
    }
    trace.push({i,j,lo,hi,result:ans});return ans;
  }
  return {cmp,anchor,event:(...x)=>events.push(x),done:()=>({trace,events,mandatory,mask,reads,charges,load})};
}
function select(L,cmp,want){let pos=0;for(let k=1;k<L.length;k++){let t=cmp(L[k],L[pos]);if(want*t>0)pos=k}return pos}
function sorted(L,cmp){let out=[];for(let v of L){let j=out.length;while(j>0&&cmp(v,out[j-1])<0)j--;out.splice(j,0,v)}return out}
function program(config,ctx){
  const {adj,entry,mode,ef}=config,{cmp,anchor,event}=ctx;
  if(mode==='greedy'){let cur=entry;for(let k=0;k<=adj.length;k++){event('expand',cur);anchor(cur);let L=[cur,...adj[cur]],v=L[select(L,cmp,-1)];event('choose',v);if(v===cur)return [cur];cur=v}throw Error('cycle')}
  if(mode==='beam'){
    let F=[entry],A=[entry],seen=new Set([entry]);let k=0;
    while(F.length){ck(k++<=adj.length);let z=select(F,cmp,-1),v=F[z];if(A.length===ef){let w=A[select(A,cmp,1)];if(cmp(v,w)>0){event('stop',v,w);break}}
      F.splice(z,1);event('expand',v);anchor(v);
      for(let p of adj[v]){if(seen.has(p))continue;seen.add(p);let ok=A.length<ef;if(!ok){let w=A[select(A,cmp,1)];ok=cmp(p,w)<0}
        event('admit',p,ok);if(ok){F.push(p);A.push(p);if(A.length>ef){let pos=select(A,cmp,1);event('evict',A[pos]);A.splice(pos,1)}}
      }
    }return sorted(A,cmp);
  }
  if(mode==='cycleCmp'){for(let j=1;j<config.truth.length;j++)cmp(0,j);return []}
  if(mode==='tight'){cmp(0,1);return []}
  if(mode==='sort'){let S=sorted(Array.from({length:config.truth.length},(_,i)=>i),cmp);let t=S[0];for(let j=1;j<S.length;j++)if((S[j]+t)%2===0)cmp(S[j],t);return S}
}
function cert(config,ref){const {truth,cost}=config,n=truth.length;let forced=ref.mandatory,edges=[];
  for(let T of ref.trace){let {i,j,lo,hi,result}=T;if(i===j)continue;
    let l=[],u=[];l[i]=lo[0];l[j]=lo[1];u[i]=hi[0];u[j]=hi[1];
    if(guarantee(i,j,l,u,truth,0)===result)continue;
    let a=guarantee(i,j,l,u,truth,1<<i)===result,b=guarantee(i,j,l,u,truth,1<<j)===result;
    if(a&&b)edges.push((1<<i)|(1<<j));else if(a)forced|=1<<i;else if(b)forced|=1<<j;else forced|=(1<<i)|(1<<j);
  }
  let opt=Infinity,optMask=0,valid=0;
  for(let M=0;M<1<<n;M++){
    let direct=(M&ref.mandatory)===ref.mandatory;
    if(direct)for(let T of ref.trace){let {i,j,lo,hi,result}=T;if(i===j)continue;let l=[],u=[];l[i]=lo[0];l[j]=lo[1];u[i]=hi[0];u[j]=hi[1];if(guarantee(i,j,l,u,truth,M)!==result){direct=false;break}}
    let formula=(M&forced)===forced&&edges.every(e=>M&e);ck(direct===formula);
    if(direct){valid++;let w=cost.reduce((s,c,i)=>s+((M>>i&1)?c:0),0);if(w<opt){opt=w;optMask=M}}
  }
  return {opt,optMask,forced,optional:edges.length,valid};
}
const eqObj=(a,b)=>JSON.stringify(a,(k,v)=>typeof v==='bigint'?v.toString():v)===JSON.stringify(b,(k,v)=>typeof v==='bigint'?v.toString():v);
function run(c){let R=makeCtx(c,false),r=program(c,R),ref=R.done(),C=makeCtx(c,true),z=program(c,C),o=C.done();ck(eqObj(r,z));ck(eqObj(ref.events,o.events));ck(eqObj(ref.trace,o.trace));let opt=cert(c,ref),pay=o.reads.reduce((s,v)=>s+c.cost[v],0),Z=o.charges.reduce((s,a)=>s+a[0],0);
  ck(pay<=2*Z&&Z<=opt.opt);ck((o.mask&ref.mandatory)===ref.mandatory);ck(c.cost.every((x,i)=>o.load[i]<=x&&(!(o.mask>>i&1)||o.load[i]===x)));
  // Independent check every valid certificate has a charged label on every charge.
  for(let M=0;M<1<<c.truth.length;M++){if((M&opt.forced)!==opt.forced)continue;let valid=true;for(let T of ref.trace){let {i,j,lo,hi,result}=T;if(i===j)continue;let l=[],u=[];l[i]=lo[0];l[j]=lo[1];u[i]=hi[0];u[j]=hi[1];if(guarantee(i,j,l,u,c.truth,M)!==result){valid=false;break}}
    if(valid)for(let ch of o.charges)ck(ch.slice(1).some(v=>M>>v&1));
  }
  return {comparisons:ref.trace.length,ties:ref.trace.filter(T=>T.i!==T.j&&c.truth[T.i]===c.truth[T.j]).length,expansions:ref.events.filter(x=>x[0]==='expand').length,admissions:ref.events.filter(x=>x[0]==='admit').length,returned:r,pay,Z,reads:o.reads,mandatory:o.mandatory,...opt};
}
let seed=123456789;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let intervalBanks=[];
for(let t=0;t<64;t++){let n=7+(t%3),truth=Array.from({length:n},()=>BigInt(rnd(31))),initial=truth.map(x=>[x-BigInt(rnd(14)),x+BigInt(rnd(14))]),cost=truth.map(()=>1+rnd(30));intervalBanks.push(run({truth,initial,cost,mode:'sort'}))}
const tight=[run({truth:[9n,16n],initial:[[1n,9n],[4n,16n]],cost:[1,1],mode:'tight'}),run({truth:[1n,4n],initial:[[1n,9n],[4n,16n]],cost:[1,1],mode:'tight'})];ck(tight.every(x=>x.pay===2&&x.opt===1));
const hetero=run({truth:[100n,...Array(8).fill(150n)],initial:[[1n,100n],...Array.from({length:8},()=>[2n,200n])],cost:[100,...Array(8).fill(1)],mode:'cycleCmp'});ck(hetero.pay===8&&hetero.opt===8&&!hetero.reads.includes(0));
const amort=run({truth:[1n,...Array(8).fill(150n)],initial:[[1n,100n],...Array.from({length:8},()=>[2n,200n])],cost:[4,...Array(8).fill(1)],mode:'cycleCmp'});ck(amort.pay===8&&amort.opt===4);
let stocks=[
 [[0,0],[4,2],[9,-1],[13,1],[17,-3],[21,2],[25,0],[29,1],[33,-2],[40,2],[43,-1]],
 [[-4,0,2],[-3,4,1],[1,2,-1],[10,3,0],[14,0,1],[11,5,-2],[20,2,2],[22,4,-1],[24,1,0],[32,1,3],[35,0,-1],[33,4,2]],
 [[0,0],[7,1],[13,0],[19,-2],[1,7],[6,8],[14,7],[20,6],[0,13],[8,14],[13,12],[19,14]]
],queries=[[[18,1],[39,0]],[[12,2,1],[34,3,0]],[[10,9],[18,13]]],physical=[];
for(let s=0;s<stocks.length;s++){
  let P=stocks[s].map(p=>p.map(BigInt)),n=P.length;
  let adj=P.map((p,i)=>P.map((z,j)=>[j,squ(p,z)]).filter(x=>x[0]!==i).sort((a,b)=>a[1]===b[1]?a[0]-b[0]:a[1]<b[1]?-1:1).slice(0,4).map(x=>x[0]));
  if(s===0)adj[0]=[1]; // deliberately sparse possible poor entry
  let costs=P.map((_,j)=>1+((j*7+s*11)%19));
  for(let qi=0;qi<queries[s].length;qi++)for(let h of [4n,12n])for(let mode of ['greedy','beam'])for(let ef of (mode==='greedy'?[1]:[2,4])) {
    let group=[];
    for(let shift of [0n,100000n])for(let anchored of [false,true]){
      let pts=P.map(p=>p.map((v,j)=>v+shift*BigInt(j+1))),query=queries[s][qi].map((v,j)=>BigInt(v)+shift*BigInt(j+1)),truth=pts.map(p=>squ(p,query));
      // Anchored mode uses a neutral initial interval, so its coarse records are purely local and translation invariant.
      let initial=anchored?truth.map(()=>[0n,1000000000000000000n]):pts.map(p=>absInterval(p,query,h));
      let c={pts,query,truth,initial,h,adj,entry:0,cost:costs,mode,ef,anchored},r=run(c);
      let global=P.map((_,i)=>i).sort((i,j)=>qp(truth[i],i,truth[j],j))[0];
      group.push({shift:Number(shift),anchored,best:r.returned[0],global,...r});
    }
    ck(group.every(x=>eqObj(x.returned,group[0].returned)&&x.expansions===group[0].expansions&&x.comparisons===group[0].comparisons));
    ck(eqObj(group[1].reads,group[3].reads)&&group[1].pay===group[3].pay&&group[1].opt===group[3].opt);
    physical.push({stock:s,query:qi,h:Number(h),mode,ef,group});
  }
}
let failure=[];for(let mode of ['greedy','beam']){let pts=[[0n,0n],[1n,0n],[100n,0n],[101n,1n]],query=[100n,0n],truth=pts.map(p=>squ(p,query)),adj=[[1],[0],[3],[2]],initial=pts.map(p=>absInterval(p,query,4n));let r=run({pts,query,truth,adj,initial,h:4n,cost:[1,2,3,4],entry:0,ef:2,mode,anchored:false});ck(r.returned[0]!==2);failure.push({mode,global:2,...r})}
const aggregate=xs=>xs.reduce((r,x)=>{r.banks++;r.comparisons+=x.comparisons;r.ties+=x.ties;r.pay+=x.pay;r.opt+=x.opt;r.reads+=x.reads.length;r.expansions+=x.expansions;r.admissions+=x.admissions;return r},{banks:0,comparisons:0,ties:0,pay:0,opt:0,reads:0,expansions:0,admissions:0});
let agg={interval:aggregate(intervalBanks),abs0:aggregate(physical.map(x=>x.group[0])),anchor0:aggregate(physical.map(x=>x.group[1])),absShift:aggregate(physical.map(x=>x.group[2])),anchorShift:aggregate(physical.map(x=>x.group[3])),poorReference:physical.filter(x=>x.group[0].best!==x.group[0].global).length};
const compact=x=>({comparisons:x.comparisons,ties:x.ties,expansions:x.expansions,admissions:x.admissions,returned:x.returned,pay:x.pay,Z:x.Z,reads:x.reads,mandatory:x.mandatory,opt:x.opt,optional:x.optional});
console.log(JSON.stringify({assertions,agg,tight,hetero,amort,failure,intervalBanks:intervalBanks.map(compact),physical:physical.map(x=>({...x,group:x.group.map(y=>({shift:y.shift,anchored:y.anchored,best:y.best,global:y.global,...compact(y)}))}))}));
