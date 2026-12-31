// C1 exact true circular cone radial pivot localization.
const assert=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a||1n}
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0};
const sq=a=>mul(a,a), zero=q(0), one=q(1);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero);
const dir=t=>{let D=add(one,sq(t));return [mul(q(3,5),div(sub(one,sq(t)),D)),mul(q(6,5),div(t,D)),q(4,5)]};
const fmt=a=>a.map(String).join("/");
const mkBall=(c,C)=>{let S=sub(dot(c,c),C);assert(cmp(S,zero)>0,"real radius");return {c,C,S}};
let seed=84752399n;
const rng=m=>{seed=(1664525n*seed+1013904223n)&((1n<<32n)-1n);return Number(seed%BigInt(m))};

const neg=a=>q(-a[0],a[1]);
const pow=(a,k)=>{let z=one;for(let i=0;i<k;i++)z=mul(z,a);return z};
const uniqSorted=a=>a.slice().sort(cmp).filter((x,i,L)=>i===0||cmp(x,L[i-1])!==0);


const stats={banks:0,labels:0,queries:0,physicalCylinderSigns:0,physicalConeSigns:0,actualEqualities:0,poleLabels:0,pieces:0,coverageChecks:0,rankWindowStrings:0,actualWindowMarks:0,stringDomainChecks:0,monotonicComparisons:0,privatePairChecks:0,maxPrivateRuns:0,orientedPairs:0,dominationChecks:0,nearestSideTies:0};
function poly(c){return {cuts:[c],eval:x=>sq(sub(x,c))}}
function cylinder(cx,r1,r2,S){
 let r3=neg(add(r1,r2)),cy=div(mul(mul(r1,r2),r3),q(2)),cz=sub(one,div(add(add(mul(r1,r2),mul(r1,r3)),mul(r2,r3)),q(2)));
 return {F:poly(cx),G:{cuts:uniqSorted([r1,r2,r3]),eval:y=>sub(add(sq(sub(y,cy)),sq(sub(div(sq(y),q(2)),cz))),S)},kind:"cyl",physical:(x,y)=>sub(dot([sub(x,cx),sub(y,cy),sub(div(sq(y),q(2)),cz)],[sub(x,cx),sub(y,cy),sub(div(sq(y),q(2)),cz)]),S)};
}
function cone(t0,amp,cz,C,pivot){
 let d=dir(t0),c=[mul(amp,d[0]),mul(amp,d[1]),cz],S=sub(dot(c,c),C);
 assert(cmp(S,zero)>0,"actual sphere");
 let ac=[t0];if(cmp(t0,zero)!==0)ac.push(div(q(-1),t0));
 return {F:{cuts:pivot?[zero,pivot]:[zero],eval:r=>cmp(r,zero)>0?add(r,div(C,r)):null},G:{cuts:uniqSorted(ac),eval:t=>neg(mul(q(2),dot(c,dir(t))))},kind:"cone",physical:(r,t)=>div(sub(dot(dir(t).map((v,j)=>sub(mul(r,v),c[j])),dir(t).map((v,j)=>sub(mul(r,v),c[j]))),S),r)};
}
function pole(p,o,shift){return {cuts:uniqSorted([p,o]),eval:x=>cmp(x,o)===0?null:add(sq(div(sub(x,p),sub(x,o))),shift)}}
function jump(p,d){return {cuts:uniqSorted([p,d]),eval:x=>cmp(x,d)===0?q(1,3):add(sq(sub(x,p)),cmp(x,d)<0?q(-2):q(3))}}
function intervals(F){
 let cuts=uniqSorted(F.cuts),A=[];
 for(let i=-1;i<cuts.length;i++){let l=i<0?null:cuts[i],r=cuts[i+1]??null;
   A.push(x=>(l===null||cmp(x,l)>0)&&(r===null||cmp(x,r)<0)&&F.eval(x)!==null);
 }
 for(let t of cuts)if(F.eval(t)!==null)A.push(x=>cmp(x,t)===0);
 return A
}
function verify(P,queries){
 stats.banks++;stats.labels+=P.length;stats.queries+=queries.length;
 let orders=[0,1].map(a=>P.map((_,j)=>j).sort((i,j)=>cmp(P[i][a],P[j][a])||i-j)),ranks=orders.map(o=>{let r=[];for(let i=0;i<o.length;i++)r[o[i]]=i;return r});
 let groups=[new Map(),new Map()],qpieces=[];
 for(let J of queries){
   let scores=P.map(p=>{let f=J.F.eval(p[0]),g=J.G.eval(p[1]);if(f===null||g===null){stats.poleLabels++;return null}
    let s=add(f,g);if(J.physical){assert(cmp(s,J.physical(...p))===0,"actual power");if(J.kind==="cone")stats.physicalConeSigns++;else stats.physicalCylinderSigns++}
    let v=cmp(s,zero);if(!v)stats.actualEqualities++;return v;
   });
   let parts=[];
   for(let I of intervals(J.F))for(let T of intervals(J.G)){
     let is=[I,T],Fs=[J.F,J.G];
     let ranges=is.map((pred,a)=>{
      let idx=orders[a].map((i,j)=>[i,j]).filter(([i])=>pred(P[i][a])).map(z=>z[1]);if(!idx.length)return null;
      assert(idx.at(-1)-idx[0]+1===idx.length,"contiguous domain ranks");
      let vals=idx.map(j=>Fs[a].eval(P[orders[a][j]][a]));assert(vals.every(v=>v!==null),"true domain");
      let up=true,down=true;for(let j=1;j<vals.length;j++){let c=cmp(vals[j-1],vals[j]);if(c>0)up=false;if(c<0)down=false;stats.monotonicComparisons++}
      assert(up||down,"monotone domain");
      return {l:idx[0],r:idx.at(-1),fav:up?0:1,dir:up?1:-1};
     });
     if(ranges.some(x=>!x))continue;
     const inPart=p=>ranges.every((R,a)=>R.l<=ranks[a][p]&&ranks[a][p]<=R.r);
     const ps=P.map((_,i)=>i).filter(inPart);
     if(!ps.length)continue;
     let part={ranges,scores,inPart,ps,id:qpieces.length};
     qpieces.push(part);parts.push(part);stats.pieces++;
     let info=ps.map(p=>[0,1].map(a=>{let R=ranges[a],rank=ranks[a][p],dl=rank-R.l+1,dr=R.r-rank+1;
       if(dl===dr)stats.nearestSideTies++;
       let side=dl<=dr?0:1,d=Math.min(dl,dr),sigma=side===R.fav?1:-1;
       return {d,side,sigma};
     }));
     // Actual nearest-rank windows in each piece; compare all member labels exactly.
     for(let a=0;a<2;a++)for(let side of [0,1])for(let b=0;b<=Math.ceil(Math.log2(P.length));b++)for(let w of [1,2,4]){
       let d0=2**b,d1=2**(b+w),width=Math.max(1,Math.floor(d0/4));
       let marked=ps.filter((p,j)=>scores[p]<=0&&info[j][a].side===side&&info[j][a].d>=d0&&info[j][a].d<d1);
       if(!marked.length)continue;
       let bins=marked.map(p=>Math.floor(ranks[a][p]/width)),lo=Math.min(...bins),hi=Math.max(...bins);
       let R=ranges[a],l=lo*width,r=Math.min(P.length,(hi+1)*width)-1;
       assert(l>=R.l&&r<=R.r,"whole string lies inside actual monotonicity interval");
       assert(hi-lo+1<=2**(w+3)+2,"string length");
       for(let j=l;j<=r;j++){let f=Fs[a].eval(P[orders[a][j]][a]);assert(f!==null,"finite string");
        if(j>l){let g=Fs[a].eval(P[orders[a][j-1]][a]);assert(R.dir*cmp(f,g)>=0,"monotone string")}
        stats.stringDomainChecks++;
       }
       let key=l+","+r+","+R.dir;if(!groups[a].has(key))groups[a].set(key,{l,r,ps:new Set()});groups[a].get(key).ps.add(part.id);
       stats.rankWindowStrings++;stats.actualWindowMarks+=marked.length;
     }
     for(let closed of [false,true]){
       let hit=p=>scores[p]!==null&&(closed?scores[p]<=0:scores[p]<0);
       let ids=ps.map((p,j)=>[p,j]).filter(([p])=>hit(p));
       for(let [p,j] of ids){
         let R=info[j],rr=[0,1].map(a=>{let K=ranges[a],x=ranks[a][p];return K.dir===1?[K.l,x]:[x,K.r]});
         for(let q of ps){if(rr.every(([l,r],a)=>l<=ranks[a][q]&&ranks[a][q]<=r)){assert(hit(q),"actual favorable rectangle");stats.dominationChecks++}}
         for(let [q,i] of ids){
           let T=info[i];
           if(![0,1].every(a=>T[a].side===R[a].side))continue;
           if(![0,1].every(a=>T[a].sigma*(R[a].d-T[a].d)>0))continue;
           assert(rr.every(([l,r],a)=>l<=ranks[a][q]&&ranks[a][q]<=r),"oriented strict depth domination");
           stats.orientedPairs++;
         }
       }
     }
   }
   for(let i=0;i<P.length;i++)for(let closed of [false,true]){
     let hit=scores[i]!==null&&(closed?scores[i]<=0:scores[i]<0);
     assert(hit===parts.some(A=>A.inPart(i)&&scores[i]!==null&&(closed?scores[i]<=0:scores[i]<0)),"all actual hits covered by pieces");stats.coverageChecks++;
   }
 }
 for(let a=0;a<2;a++)for(let g of groups[a].values()){
   let pids=orders[a].slice(g.l,g.r+1).sort((i,j)=>cmp(P[i][1-a],P[j][1-a])),ids=[...g.ps];
   for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)for(let closed of [false,true]){
     let A=qpieces[ids[i]],B=qpieces[ids[j]],hit=(Q,p)=>Q.inPart(p)&&Q.scores[p]!==null&&(closed?Q.scores[p]<=0:Q.scores[p]<0);
     let last=null,at=0,prev=0,runs=0;
     for(let p of pids){let t=P[p][1-a],s=Number(hit(A,p))-Number(hit(B,p));if(!last||cmp(t,last)!==0){last=t;at=0}
       if(s){assert(!at||at===s,"actual strings nested private");at=s;if(prev!==s){runs++;prev=s}}
     }
     stats.privatePairChecks++;stats.maxPrivateRuns=Math.max(stats.maxPrivateRuns,runs);assert(runs<128,"finite alternation");
   }
 }
}
for(let E of [8,128,512,1024]){
 let eps=q(1,1n<<BigInt(E)),L=q(1n<<BigInt(E));
 let vals=[neg(L),q(-3),q(-1),neg(eps),zero,zero,eps,q(1),q(3),L],P=[];
 for(let i=0;i<vals.length;i++)for(let j=0;j<vals.length;j++)if(rng(3)!==0)P.push([vals[i],vals[j]]);
 let Q=[];
 for(let i=0;i<9;i++){let c=q(rng(7)-3,2),d=q(rng(7)-3,2);
  Q.push(cylinder(c,q(rng(7)-3,2),q(rng(7)-3,2),q(rng(25)+1,4)));
  Q.push({F:pole(c,d,q(-1)),G:jump(q(0),q(1))});
  Q.push({F:jump(c,d),G:pole(q(1),q(-1),q(-3))});
 }
 verify(P,Q);
 let radii=[eps,q(1,16),q(1,4),q(1,2),q(1),q(1),q(3,2),q(2),q(4),L],angles=[q(-4),q(-1),neg(eps),zero,zero,eps,q(1),q(4)],Pc=[],Qc=[];
 for(let r of radii)for(let t of angles)if(rng(3)!==0)Pc.push([r,t]);
 for(let i=0;i<18;i++){let t0=q(rng(9)-4,2),p=q(rng(5)+1,2),C=i%3===0?sq(p):i%3===1?neg(sq(p)):zero;
   Qc.push(cone(t0,q(5),q(5),C,cmp(C,zero)>0?p:null));
 }
 verify(Pc,Qc);
}
console.log(JSON.stringify(stats,null,2));
