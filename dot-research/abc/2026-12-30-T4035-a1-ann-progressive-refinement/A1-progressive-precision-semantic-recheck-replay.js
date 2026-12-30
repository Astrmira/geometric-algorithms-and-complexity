'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const key=(x,i,y,j)=>x===y?(i<j?-1:i>j?1:0):(x<y?-1:1);
const abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>a.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),L1=a=>a.reduce((s,x)=>s+abs(x),0n),Li=a=>a.reduce((s,x)=>max(s,abs(x)),0n),d2=(a,b)=>norm(sub(a,b));
const eq=(a,b)=>JSON.stringify(a,(k,v)=>typeof v==='bigint'?v.toString():v)===JSON.stringify(b,(k,v)=>typeof v==='bigint'?v.toString():v);
function coarse(p,q,h){let z=p.map(x=>(x<0n?-1n:1n)*((abs(x)+h/2n)/h)*h),f=norm(q)+norm(p)-2n*dot(q,z),err=2n*L1(q)*Li(sub(p,z));return [max(0n,f-err),f+err]}
function make(c,online){
 const {truth,levels,costs}=c,n=truth.length,lev=Array(n).fill(0),load=costs.map(a=>a.map(()=>0)),mandatory=Array(n).fill(0),reqs=[],events=[],charges=[],reads=[];
 const low=i=>levels[i][lev[i]][0],up=i=>levels[i][lev[i]][1],single=i=>low(i)===up(i),act=i=>[i,lev[i]+1];
 const remain=([i,j])=>costs[i][j-1]-load[i][j-1];
 function buy(A){let [i,j]=A;ck(j===lev[i]+1&&remain(A)===0);lev[i]=j;reads.push(A)}
 function singleton(i){let A=act(i),r=remain(A);ck(r>0);load[A[0]][A[1]-1]+=r;charges.push([r,A]);buy(A)}
 function pair(i,j){let A=act(i),B=act(j),r=Math.min(remain(A),remain(B));ck(r>0);for(let [v,k] of [A,B])load[v][k-1]+=r;charges.push([r,A,B]);for(let C of [A,B])if(remain(C)===0)buy(C)}
 function compare(i,j){let ans=key(truth[i],i,truth[j],j);reqs.push({type:'cmp',S:[i,j],ans});if(!online||i===j)return ans;
   for(;;){if(key(up(i),i,low(j),j)<0){ck(ans===-1);return -1}if(key(up(j),j,low(i),i)<0){ck(ans===1);return 1}ck(!(single(i)&&single(j)));if(single(i))singleton(j);else if(single(j))singleton(i);else pair(i,j)}
 }
 function extreme(S,dir){S=[...new Set(S)];ck(S.length>0);let ans=S.reduce((a,b)=>dir*key(truth[a],a,truth[b],b)<0?a:b);reqs.push({type:dir===1?'min':'max',S,ans});if(!online)return ans;
  let lo=dir===1?low:up,hi=dir===1?up:low;
  for(;;){let B=S.slice().sort((i,j)=>dir*key(lo(i),i,lo(j),j)),a=B[0],b=B[1];if(B.length===1||dir*key(hi(a),a,lo(b),b)<0){ck(a===ans);return a}ck(!single(a));if(single(b))singleton(a);else pair(a,b)}
 }
 function mandate(i,j){mandatory[i]=Math.max(mandatory[i],j);events.push(['mandate',i,j]);if(online)while(lev[i]<j)singleton(i)}
 return {cmp:compare,min:S=>extreme(S,1),max:S=>extreme(S,-1),mandate,event:(...x)=>events.push(x),done:()=>({lev,load,mandatory,charges,reads,reqs,events})};
}
function runProg(c,C){
 if(c.mode==='min')return [C.min(c.truth.map((_,i)=>i))];
 if(c.mode==='mixed'){let S=c.truth.map((_,i)=>i),R=[];while(S.length){let a=C.min(S);R.push(a);S.splice(S.indexOf(a),1);if(S.length&&a%2===0){let b=C.max(S);R.push(b);S.splice(S.indexOf(b),1);C.cmp(a,b)}}return R}
 if(c.mode==='greedy'){let v=0;for(let k=0;k<=c.adj.length;k++){C.event('expand',v);if(c.force)C.mandate(v,c.levels[v].length-1);let x=C.min([v,...c.adj[v]]);C.event('choose',x);if(x===v)return [v];v=x}throw Error('cycle')}
 let F=[0],A=[0],seen=new Set([0]),k=0;
 while(F.length){ck(k++<=c.truth.length);let v=C.min(F);if(A.length===c.ef){let w=C.max(A);if(C.cmp(v,w)>0){C.event('stop',v,w);break}}
   F.splice(F.indexOf(v),1);C.event('expand',v);if(c.force)C.mandate(v,c.levels[v].length-1);
   for(let x of c.adj[v]){if(seen.has(x))continue;seen.add(x);if(A.length<c.ef){A.push(x);F.push(x);C.event('admit',x,true)}else{let w=C.max([...A,x]),yes=w!==x;C.event('admit',x,yes);if(yes){C.event('evict',w);A.splice(A.indexOf(w),1);A.push(x);F.push(x)}}}
 }
 let R=[];while(A.length){let v=C.min(A);R.push(v);A.splice(A.indexOf(v),1)}return R;
}
function certValid(c,ref,L){if(L.some((j,i)=>j<ref.mandatory[i]))return false;const lo=i=>c.levels[i][L[i]][0],up=i=>c.levels[i][L[i]][1],known=(i,j)=>key(up(i),i,lo(j),j)<0;
 for(let r of ref.reqs){if(r.type==='cmp'){if(r.S[0]!==r.S[1]){let [i,j]=r.ans<0?r.S:[r.S[1],r.S[0]];if(!known(i,j))return false}}
 else for(let j of r.S)if(j!==r.ans&&!known(...(r.type==='min'?[r.ans,j]:[j,r.ans])))return false}
 return true;
}
function test(c){for(let i=0;i<c.truth.length;i++){let old=null;for(let [l,u] of c.levels[i]){ck(l<=c.truth[i]&&c.truth[i]<=u);if(old)ck(old[0]<=l&&u<=old[1]);old=[l,u]}ck(old[0]===old[1]&&c.costs[i].length===c.levels[i].length-1&&c.costs[i].every(x=>x>0))}
 let A=make(c,false),a=runProg(c,A),ref=A.done(),B=make(c,true),b=runProg(c,B),o=B.done();ck(eq(a,b)&&eq(ref.events,o.events)&&eq(ref.reqs,o.reqs));
 let opt=Infinity,valids=0,vectors=0;const sum=(i,j)=>c.costs[i].slice(0,j).reduce((s,x)=>s+x,0),lev=[];
 function rec(i,cost){if(i===c.truth.length){vectors++;if(certValid(c,ref,lev)){valids++;opt=Math.min(opt,cost);for(let ch of o.charges)ck(ch.slice(1).some(([k,l])=>lev[k]>=l))}return}for(let j=0;j<c.levels[i].length;j++){lev.push(j);rec(i+1,cost+sum(i,j));lev.pop()}}
 rec(0,0);let pay=o.lev.reduce((s,j,i)=>s+sum(i,j),0),Z=o.charges.reduce((s,x)=>s+x[0],0);ck(pay<=2*Z&&Z<=opt);ck(certValid(c,ref,o.lev));ck(o.load.every((r,i)=>r.every((x,k)=>x<=c.costs[i][k]&&(k>=o.lev[i]||x===c.costs[i][k]))));
 return {requests:ref.reqs.length,expanded:ref.events.filter(x=>x[0]==='expand').length,admitted:ref.events.filter(x=>x[0]==='admit').length,ties:ref.reqs.reduce((s,r)=>s+(r.type==='cmp'?(r.S[0]!==r.S[1]&&c.truth[r.S[0]]===c.truth[r.S[1]]?1:0):r.S.filter(j=>j!==r.ans&&c.truth[j]===c.truth[r.ans]).length),0),returned:a,pay,Z,opt,valids,vectors,levels:o.lev,actions:o.reads.length,full:o.lev.filter((j,i)=>j===c.levels[i].length-1).length};
}
let seed=12345;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const random=[];
for(let t=0;t<48;t++){let n=5+t%3,truth=Array.from({length:n},()=>BigInt(rnd(25))),levels=truth.map(x=>{let l=BigInt(rnd(21)),u=BigInt(rnd(21));return [[x-l,x+u],[x-l/2n,x+u/2n],[x-l/4n,x+u/4n],[x,x]]}),costs=truth.map(()=>[1+rnd(6),1+rnd(12),1+rnd(30)]);random.push(test({truth,levels,costs,mode:'mixed'}))}
const binary=c=>({...c,levels:c.levels.map(a=>[a[0],a[a.length-1]]),costs:c.costs.map(a=>[a.reduce((s,x)=>s+x,0)])});
const gap=[];for(let M of [10,100,1000]){let c={truth:[4n,9n],levels:[[[0n,10n],[3n,5n],[4n,4n]],[[0n,10n],[8n,10n],[9n,9n]]],costs:[[1,M],[1,M]],mode:'min'},a=test(c),b=test(binary(c));ck(a.opt===2&&a.pay===2&&b.opt===2*(M+1));gap.push({M,a,b})}
const stocks=[[[0,0],[5,1],[9,-2],[15,0],[21,2],[28,-1]], [[-3,1,2],[0,4,-1],[4,0,1],[12,3,-2],[16,1,2],[20,4,0],[23,0,-1]], [[0,0],[6,2],[12,0],[1,8],[6,7],[13,9],[8,14]]],queries=[[[20,0],[27,-1]],[[14,2,0],[22,2,1]],[[5,7],[11,11]]],physical=[];
for(let s=0;s<stocks.length;s++){let P=stocks[s].map(p=>p.map(BigInt)),adj=P.map((p,i)=>P.map((z,j)=>[j,d2(p,z)]).filter(x=>x[0]!==i).sort((a,b)=>a[1]===b[1]?a[0]-b[0]:a[1]<b[1]?-1:1).slice(0,3).map(x=>x[0]));
 for(let qi=0;qi<queries[s].length;qi++)for(let shift of [0n,1000n])for(let [mode,ef] of [['greedy',1],['beam',2],['beam',4]])for(let force of [false,true]){let pts=P.map(p=>p.map((x,j)=>x+shift*BigInt(j+1))),q=queries[s][qi].map((x,j)=>BigInt(x)+shift*BigInt(j+1)),truth=pts.map(p=>d2(p,q)),levels=pts.map((p,i)=>{let out=[],l=0n,u=1000000000000n;for(let h of [16n,8n,4n]){let v=coarse(p,q,h);l=max(l,v[0]);u=min(u,v[1]);out.push([l,u])}out.push([truth[i],truth[i]]);return out}),costs=P.map((_,i)=>[1+(i+s)%3,2+(i*3+s)%5,10+(i*7+s)%23]),c={truth,levels,costs,adj,mode,ef,force},a=test(c),b=test(binary(c));ck(eq(a.returned,b.returned)&&a.expanded===b.expanded&&a.admitted===b.admitted&&a.opt<=b.opt);physical.push({stock:s,qi,shift:Number(shift),mode,ef,force,a,b})}
}
function aggregate(xs){let r={banks:xs.length,requests:0,expanded:0,admitted:0,ties:0,pay:0,opt:0,vectors:0,actions:0,full:0};for(let x of xs)for(let k in r)if(k!=='banks')r[k]+=x[k];return r}
const agg={random:aggregate(random),progressive:aggregate(physical.map(x=>x.a)),binary:aggregate(physical.map(x=>x.b)),noMandateProg:aggregate(physical.filter(x=>!x.force).map(x=>x.a)),noMandateBinary:aggregate(physical.filter(x=>!x.force).map(x=>x.b)),mandatoryProg:aggregate(physical.filter(x=>x.force).map(x=>x.a)),mandatoryBinary:aggregate(physical.filter(x=>x.force).map(x=>x.b))};
const compact=x=>[x.requests,x.expanded,x.admitted,x.ties,x.pay,x.Z,x.opt,x.valids,x.vectors,x.actions,x.full,x.levels,x.returned];
console.log(JSON.stringify({checks,agg,gap:gap.map(x=>({M:x.M,a:compact(x.a),b:compact(x.b)})),random:random.map(compact),physical:physical.map(x=>({...x,a:compact(x.a),b:compact(x.b)}))}));
