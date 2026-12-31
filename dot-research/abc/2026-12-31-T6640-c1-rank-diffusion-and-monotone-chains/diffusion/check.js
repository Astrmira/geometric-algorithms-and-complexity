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

const neg=a=>q(-a[0],a[1]), abs=a=>a[0]<0n?neg(a):a;
const stats={banks:0,labels:0,queries:0,physicalSigns:0,exactBoundaryHits:0,rankTies:0,windowChecks:0,windowMembershipChecks:0,actualWindowHits:0,monotoneComparisons:0,privatePairChecks:0,maxPrivateRuns:0,dominationChecks:0,actualDominatedLabels:0,quadrantPairs:0,strictConcordancePairs:0,antiDiagonalBanks:[]};
function ellipse(u,v,a,b){
 let F=x=>sq(div(sub(x,u),a)),G=y=>sub(sq(div(sub(y,v),b)),one);
 return {u,v,F,G,physical:p=>sub(add(sq(div(sub(p[0],u),a)),sq(div(sub(p[1],v),b))),one)};
}
function cylinder(u,v,cz,S){
 // g'(v)=v^3+(2-2cz)v-2cy=0; cz<=1 gives a single minimum.
 assert(cmp(cz,one)<=0,"unimodal");
 let cy=div(add(mul(sq(v),v),mul(sub(q(2),mul(q(2),cz)),v)),q(2));
 let F=x=>sq(sub(x,u)),G=y=>sub(add(sq(sub(y,cy)),sq(sub(div(sq(y),q(2)),cz))),S);
 return {u,v,F,G,physical:p=>{let z=[sub(p[0],u),sub(p[1],cy),sub(div(sq(p[1]),q(2)),cz)];return sub(dot(z,z),S)}};
}
function rankOrder(P,a){
 let idx=P.map((_,i)=>i).sort((i,j)=>cmp(P[i][a],P[j][a])||i-j),rank=[];
 for(let j=0;j<idx.length;j++){rank[idx[j]]=j;if(j&&cmp(P[idx[j]][a],P[idx[j-1]][a])===0)stats.rankTies++}
 return {idx,rank};
}
function pathTo(P,a,idx,u,D){
 let low=0,high=idx.length;
 while(low<high){let m=(low+high)>>1;if(cmp(P[idx[m]][a],u)<0) low=m+1;else high=m}
 let c=Math.min(low,idx.length-1),l=0,r=idx.length-1,path=[[l,r]];
 for(let d=1;d<=D;d++){
  let m=(l+r)>>1;if(c<=m)r=m;else l=m+1;
  path.push([l,r]);
 }
 return path;
}
function exit(path,rank){for(let j=1;j<path.length;j++)if(rank<path[j][0]||rank>path[j][1])return j;return path.length}
function replay(P,queries,k){
 stats.banks++;stats.labels+=P.length;stats.queries+=queries.length;
 let R=P.length/k,D=Math.min(Math.ceil(Math.log2(P.length)),Math.ceil(Math.log2(R*Math.pow(Math.log(4*R),3))));
 let orders=[rankOrder(P,0),rankOrder(P,1)],groups=[new Map(),new Map()];
 let B=[];
 for(let Q of queries){
   let scores=P.map(p=>{let s=add(Q.F(p[0]),Q.G(p[1]));assert(cmp(s,Q.physical(p))===0,"actual geometry");stats.physicalSigns++;let z=cmp(s,zero);if(!z)stats.exactBoundaryHits++;return z});
   let paths=[pathTo(P,0,orders[0].idx,Q.u,D),pathTo(P,1,orders[1].idx,Q.v,D)];
   let exits=paths.map((path,a)=>P.map((_,j)=>exit(path,orders[a].rank[j])));
   let qi=B.length;B.push({scores,paths,exits,Q});
   for(let axis=0;axis<2;axis++){
     let path=paths[axis],ord=orders[axis];
     for(let a=1;a<=D;a++)for(let b=a;b<=D;b++){
       let [l,r]=path[a-1],[L,H]=path[b],parts=[];
       if(l<L)parts.push([l,L-1,-1]);if(H<r)parts.push([H+1,r,1]);
       stats.windowChecks++;
       for(let j=0;j<P.length;j++){
         let good=exits[axis][j]>=a&&exits[axis][j]<=b,rr=ord.rank[j],side=parts.some(([s,t])=>s<=rr&&rr<=t);
         assert(good===side,"rank exit window partition");stats.windowMembershipChecks++;if(good&&scores[j]<0)stats.actualWindowHits++;
       }
       for(let [s,t,dir] of parts){
         let pivot=axis?Q.v:Q.u,F=axis?Q.G:Q.F,last=null;
         for(let rank=s;rank<=t;rank++){
           let x=P[ord.idx[rank]][axis],v=F(x);
           assert(dir*cmp(x,pivot)>=0,"side weak correct");
           if(last){assert(dir*cmp(v,last)>=0,"actual monotone group");stats.monotoneComparisons++}
           last=v;
         }
         let key=s+","+t+","+dir;
         if(!groups[axis].has(key))groups[axis].set(key,{ids:ord.idx.slice(s,t+1),qs:new Set()});
         groups[axis].get(key).qs.add(qi);
       }
     }
   }
   for(let closed of [false,true]){
     let hit=j=>closed?scores[j]<=0:scores[j]<0,quad=j=>(cmp(P[j][0],Q.u)>=0?1:0)+(cmp(P[j][1],Q.v)>=0?2:0);
     let ids=P.map((_,i)=>i).filter(hit);
     const Mmax=[0,0,0,0],Mcounts=[0,0,0,0],concord=[0,0,0,0];
     for(let p of ids){
       let px=P[p],m=0,quadr=quad(p);Mcounts[quadr]++;
       for(let j=0;j<P.length;j++){
         let x=P[j],inside=[0,1].every(a=>{let c=a?Q.v:Q.u;return cmp(x[a],c)*cmp(x[a],px[a])<=0});
         if(inside){assert(hit(j),"actual domination rectangle");m++;stats.actualDominatedLabels++}
         stats.dominationChecks++;
       }
       Mmax[quadr]=Math.max(Mmax[quadr],m);
       for(let j of ids)if(quad(j)===quadr){
         stats.quadrantPairs++;
         if(exits[0][p]<exits[0][j]&&exits[1][p]<exits[1][j]){
           assert(cmp(abs(sub(P[j][0],Q.u)),abs(sub(px[0],Q.u)))<=0,"X rank dominance");
           assert(cmp(abs(sub(P[j][1],Q.v)),abs(sub(px[1],Q.v)))<=0,"Y rank dominance");
           concord[quadr]++;stats.strictConcordancePairs++;
         }
       }
     }
     for(let c=0;c<4;c++)assert(concord[c]<=Mmax[c]*Mcounts[c],"finite concordance bound");
   }
 }
 for(let a=0;a<2;a++)for(let g of groups[a].values()){
   let ids=g.ids.slice().sort((i,j)=>cmp(P[i][1-a],P[j][1-a])),qs=[...g.qs];
   for(let i=0;i<qs.length;i++)for(let j=i+1;j<qs.length;j++)for(let closed of [false,true]){
     const hit=(q,p)=>closed?B[q].scores[p]<=0:B[q].scores[p]<0;
     let angle=null,at=0,prev=0,runs=0;
     for(let p of ids){
       let t=P[p][1-a],s=Number(hit(qs[i],p))-Number(hit(qs[j],p));
       if(!angle||cmp(angle,t)!==0){angle=t;at=0}
       if(s){assert(!at||at===s,"exclusive sections nested");at=s;if(prev!==s){runs++;prev=s}}
     }
     stats.privatePairChecks++;stats.maxPrivateRuns=Math.max(stats.maxPrivateRuns,runs);assert(runs<128,"finite private bound");
   }
 }
 return B;
}
for(let E of [8,128,512,1024]){
 let eps=q(1,1n<<BigInt(E)),large=q(1n<<BigInt(E));
 let vals=[neg(large),q(-3),q(-2),q(-1),neg(eps),zero,zero,eps,q(1),q(2),q(3),large],P=[];
 for(let i=0;i<vals.length;i++)for(let j=0;j<vals.length;j++)if(rng(3)!==0)P.push([vals[i],vals[j]]);
 let Q=[];
 for(let i=0;i<12;i++){
  let u=q(rng(9)-4,2),v=q(rng(9)-4,2);
  Q.push(ellipse(u,v,i%3===0?eps:q(rng(8)+1,2),i%4===0?large:q(rng(8)+1,2)));
  Q.push(cylinder(u,v,q(1-rng(4)),q(rng(40)+1,4)));
 }
 replay(P,Q,8);
}
// Explicit anti-diagonal rank control. One genuine unit-circle query, not a hard family.
// Fillers outside the circle impose chosen coordinate ranks independently.
for(let d=6;d<=11;d++){
 let k=d-2,N=2**(d-1),P=[];
 let x=Array.from({length:k},(_,i)=>q(i+1,k+1));
 for(let i=0;i<k;i++)P.push([x[i],sub(one,x[i])]);
 // Each target at increasing coordinate rank 2^(i+1)+1, using strict fillers between targets.
 for(let a=0;a<2;a++){
  let count=0;
  for(let i=0;i<k;i++){
   let target=2**(i+1)+1,need=target-count-1,lo=i?x[i-1]:zero,hi=x[i];
   assert(need>=0,"filler count");
   for(let j=1;j<=need;j++){
    let v=add(lo,mul(sub(hi,lo),q(j,need+1)));
    P.push(a===0?[v,q(100)]:[q(100),v]);
   }
   count=target;
  }
 }
 while(P.length<N){let z=q(1000+P.length,10);P.push([z,z])}
 assert(P.length===N,"power two stock");
 let Q=ellipse(zero,zero,one,one),ord=[rankOrder(P,0),rankOrder(P,1)],D=d-1;
 let path=[pathTo(P,0,ord[0].idx,zero,D),pathTo(P,1,ord[1].idx,zero,D)],depths=[];
 for(let i=0;i<P.length;i++){let s=cmp(Q.physical(P[i]),zero);
  assert((s<0)===(i<k),"actual antidiagonal and outsider separation");stats.physicalSigns++;
  if(i<k){let a=exit(path[0],ord[0].rank[i]),b=exit(path[1],ord[1].rank[i]);
    assert(a+b===d-1,"one exact rank anti-diagonal");depths.push([a,b]);
    for(let j=0;j<P.length;j++)if(cmp(P[j][0],P[i][0])<=0&&cmp(P[j][1],P[i][1])<=0){assert(j===i,"single-label domination rectangle");stats.dominationChecks++}
  }
 }
 assert(new Set(depths.map(z=>z[0])).size===k&&new Set(depths.map(z=>z[1])).size===k,"diffuse each axis");
 stats.antiDiagonalBanks.push({d,N,k,depths});
}
console.log(JSON.stringify(stats,null,2));
