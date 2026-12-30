'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const key=(x,i,y,j)=>x===y?(i<j?-1:i>j?1:0):(x<y?-1:1);
const abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>a.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),L1=a=>a.reduce((s,x)=>s+abs(x),0n),Li=a=>a.reduce((s,x)=>max(s,abs(x)),0n),d2=(a,b)=>norm(sub(a,b));
const eq=(a,b)=>JSON.stringify(a,(k,v)=>typeof v==='bigint'?v.toString():v)===JSON.stringify(b,(k,v)=>typeof v==='bigint'?v.toString():v);
function coarse(p,q,h){let z=p.map(x=>(x<0n?-1n:1n)*((abs(x)+h/2n)/h)*h),f=norm(q)+norm(p)-2n*dot(q,z),err=2n*L1(q)*Li(sub(p,z));return [max(0n,f-err),f+err]}
function make(c,online,global=null){
 const {truth,levels,costs}=c,n=truth.length,lev=global?global.lev:Array(n).fill(0),load=global?global.load:costs.map(a=>a.map(()=>0)),mandatory=Array(n).fill(0),reqs=[],events=[],charges=global?global.charges:[],reads=global?global.reads:[];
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

function batch(C){let n=C[0].truth.length,costs=C[0].costs,global={lev:Array(n).fill(0),load:costs.map(a=>a.map(()=>0)),charges:[],reads:[]},refs=[],queries=[],resetPay=0,resetActions=0,resetFull=0;
 const cost=(L)=>L.reduce((s,j,i)=>s+costs[i].slice(0,j).reduce((u,v)=>u+v,0),0);
 for(let c of C){ck(eq(c.costs,costs));let A=make(c,false),a=runProg(c,A),ref=A.done(),B=make(c,true,global),b=runProg(c,B),on=B.done();ck(eq(a,b)&&eq(ref.reqs,on.reqs)&&eq(ref.events,on.events));refs.push(ref);
  let R=make(c,true),z=runProg(c,R),reset=R.done();ck(eq(a,z)&&eq(ref.reqs,reset.reqs)&&eq(ref.events,reset.events));let pay=cost(reset.lev);resetPay+=pay;resetActions+=reset.reads.length;resetFull+=reset.lev.filter((j,i)=>j===costs[i].length).length;
  queries.push({requests:ref.reqs.length,expanded:ref.events.filter(e=>e[0]==='expand').length,returned:a,sharedCost:cost(global.lev),sharedLevels:global.lev.slice(),resetCost:pay})
 }
 let opt=Infinity,vecs=0,valids=0,V=[];
 function rec(i,w){if(i===n){vecs++;if(C.every((c,k)=>certValid(c,refs[k],V))){valids++;opt=Math.min(opt,w);for(let ch of global.charges)ck(ch.slice(1).some(([j,l])=>V[j]>=l))}return}for(let j=0;j<=costs[i].length;j++){V.push(j);rec(i+1,w+costs[i].slice(0,j).reduce((s,x)=>s+x,0));V.pop()}}
 rec(0,0);let Z=global.charges.reduce((s,x)=>s+x[0],0),pay=cost(global.lev);ck(pay<=2*Z&&Z<=opt);ck(C.every((c,k)=>certValid(c,refs[k],global.lev)));ck(global.load.every((r,i)=>r.every((z,k)=>z<=costs[i][k]&&(k>=global.lev[i]||z===costs[i][k]))));
 return {queries,requests:queries.reduce((s,x)=>s+x.requests,0),pay,Z,opt,vecs,valids,actions:global.reads.length,full:global.lev.filter((j,i)=>j===costs[i].length).length,resetPay,resetActions,resetFull};
}
const stocks=[[[0,0],[5,1],[9,-2],[15,0],[21,2],[28,-1]], [[-3,1,2],[0,4,-1],[4,0,1],[12,3,-2],[16,1,2],[20,4,0],[23,0,-1]]];
let banks=[];
for(let [s,P0] of stocks.entries()){let P=P0.map(a=>a.map(BigInt)),adj=P.map((p,i)=>P.map((z,j)=>[j,d2(p,z)]).filter(x=>x[0]!==i).sort((a,b)=>a[1]===b[1]?a[0]-b[0]:a[1]<b[1]?-1:1).slice(0,3).map(x=>x[0])),costs=P.map((_,i)=>[1+i%3,2+(i*3)%5,20+(i*7)%33]);let Qset=s===0?[[18,0],[20,0],[22,1],[24,0],[26,-1],[28,-1]]:[[8,1,0],[12,2,1],[14,2,1],[18,3,0],[20,2,1],[22,2,1]];
 for(let sequence of ['near','mixed','repeat'])for(let [mode,ef] of [['greedy',1],['beam',2],['beam',4]])for(let force of [false,true]){let queries=sequence==='near'?Qset:sequence==='repeat'?Array.from({length:6},()=>Qset[2]):[Qset[0],Qset[5],Qset[1],Qset[4],Qset[2],Qset[3]];
  let C=queries.map(q0=>{let q=q0.map(BigInt),truth=P.map(p=>d2(p,q)),levels=P.map((p,i)=>{let L=0n,U=1000000000n,A=[];for(let h of [16n,8n,4n]){let z=coarse(p,q,h);L=max(L,z[0]);U=min(U,z[1]);A.push([L,U])}A.push([truth[i],truth[i]]);return A});return {truth,levels,costs,adj,mode,ef,force}});
  let B=batch(C);if(sequence==='repeat')ck(B.pay<=B.resetPay&&B.queries.every(x=>x.sharedCost===B.pay));banks.push({stock:s,sequence,mode,ef,force,...B});
 }
}
let agg=banks.reduce((s,x)=>{for(let k of ['requests','pay','Z','opt','vecs','valids','actions','full','resetPay','resetActions','resetFull'])s[k]=(s[k]||0)+x[k];return s},{});
console.log(JSON.stringify({checks,agg,banks}));
