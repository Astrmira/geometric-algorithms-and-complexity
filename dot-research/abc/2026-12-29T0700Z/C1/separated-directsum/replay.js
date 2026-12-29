"use strict";
const n=24, all=2**n-1, pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}, sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function sphere(P,i,j,k,l){const a=P[i],u=sub(P[j],a),v=sub(P[k],a),w=sub(P[l],a), c=[cr(v,w),cr(w,u),cr(u,v)],d=dot(u,c[0]);if(!d)return null;const e=[j,k,l].map(j=>dot(P[j],P[j])-dot(a,a));const h=[0,1,2].map(t=>dot(e,c.map(q=>q[t])));return {d,h,a,r0:dot(a,a)};}
function sign(P,s){return Math.sign(s.d)*((dot(P,P)-s.r0)*s.d-dot(sub(P,s.a),s.h))}
function points(seed){let state=seed,roll=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%63-31;},p=[],rej=0;
 for(let j=0;j<n;){let v=[roll(),roll(),roll()],ok=true;
 if(p.some(t=>dot(sub(t,v),sub(t,v))===0)){rej++;continue}
 if(j>=2)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)if(dot(cr(sub(p[a],v),sub(p[b],v)),cr(sub(p[a],v),sub(p[b],v)))===0)ok=false;
 if(j>=3)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)for(let c=b+1;c<j&&ok;c++)if(dot(sub(p[a],v),cr(sub(p[b],v),sub(p[c],v)))===0)ok=false;
 if(j>=4)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)for(let c=b+1;c<j&&ok;c++)for(let d=c+1;d<j&&ok;d++)if(!sign(v,sphere(p,a,b,c,d)))ok=false;
 if(!ok){rej++;continue;}p.push(v);j++}
 return {p,rej};}
function rows(P){let rows=Array.from({length:n+1},()=>new Set), supports=0,strict=0,minAbs=Infinity,maxAbs=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 let S=sphere(P,a,b,c,d);if(!S)throw "coplanar";let base=0,B=(1<<a)|(1<<b)|(1<<c)|(1<<d);supports++;
 for(let i=0;i<n;i++){let v=sign(P[i],S);if(v<0)base|=1<<i;if(v){strict++;minAbs=Math.min(minAbs,Math.abs(v));maxAbs=Math.max(maxAbs,Math.abs(v))}else if(!(B&(1<<i)))throw "5-on-sphere";}
 for(let j=B;;j=(j-1)&B){let mask=base|j;rows[pc(mask)].add(mask);if(!j)break}}
 return {rows,supports,strict,minAbs,maxAbs};}

const fixtures=[
 {
  "seed": 9,
  "points": [
   [
    28,
    4,
    -26
   ],
   [
    -26,
    -6,
    15
   ],
   [
    18,
    14,
    -13
   ],
   [
    31,
    11,
    4
   ],
   [
    -31,
    29,
    -20
   ],
   [
    -25,
    -6,
    28
   ],
   [
    -15,
    -9,
    19
   ],
   [
    -27,
    -28,
    -22
   ],
   [
    -18,
    -14,
    29
   ],
   [
    -3,
    11,
    -13
   ],
   [
    24,
    16,
    -6
   ],
   [
    25,
    2,
    -19
   ],
   [
    -4,
    -17,
    -9
   ],
   [
    26,
    7,
    -29
   ],
   [
    -2,
    -25,
    -29
   ],
   [
    25,
    0,
    -4
   ],
   [
    29,
    22,
    4
   ],
   [
    -26,
    26,
    -26
   ],
   [
    14,
    2,
    -13
   ],
   [
    23,
    -1,
    -28
   ],
   [
    -10,
    30,
    31
   ],
   [
    -11,
    -1,
    -22
   ],
   [
    -22,
    14,
    27
   ],
   [
    -25,
    1,
    -18
   ]
  ],
  "lower": 11,
  "upper": 5,
  "lowExtension": [
   3177566,
   2100304
  ],
  "highExtension": [
   3434590,
   2113566
  ]
 },
 {
  "seed": 12,
  "points": [
   [
    4,
    -21,
    17
   ],
   [
    -30,
    -13,
    -21
   ],
   [
    15,
    -27,
    -2
   ],
   [
    -3,
    25,
    -14
   ],
   [
    -25,
    -10,
    19
   ],
   [
    4,
    7,
    12
   ],
   [
    12,
    18,
    4
   ],
   [
    -2,
    -31,
    23
   ],
   [
    -30,
    18,
    -14
   ],
   [
    -12,
    -7,
    -15
   ],
   [
    -10,
    -13,
    -21
   ],
   [
    26,
    5,
    -16
   ],
   [
    -15,
    -2,
    31
   ],
   [
    18,
    29,
    -3
   ],
   [
    31,
    -17,
    -5
   ],
   [
    -29,
    1,
    -26
   ],
   [
    -28,
    17,
    21
   ],
   [
    -23,
    6,
    16
   ],
   [
    1,
    -2,
    28
   ],
   [
    18,
    -4,
    -17
   ],
   [
    -6,
    -30,
    -2
   ],
   [
    0,
    16,
    30
   ],
   [
    -20,
    7,
    15
   ],
   [
    8,
    16,
    -11
   ]
  ],
  "lower": 11,
  "upper": 6,
  "lowExtension": [
   991919,
   131756
  ],
  "highExtension": [
   4805323,
   21194
  ]
 }
];
const dotB=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0n),subB=(x,y)=>x.map((t,i)=>t-y[i]),absB=x=>x<0n?-x:x;
function det(A){A=A.map(r=>r.slice());let prior=1n,sg=1n;for(let i=0;i<A.length-1;i++){let j=i;while(j<A.length&&!A[j][i])j++;if(j===A.length)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];sg=-sg;}for(let a=i+1;a<A.length;a++)for(let b=i+1;b<A.length;b++){let v=A[a][b]*A[i][i]-A[a][i]*A[i][b];if(v%prior)throw "non-integral Bareiss";A[a][b]=v/prior;}prior=A[i][i];}return sg*A[A.length-1][A.length-1];}
function amplification(){
 const m=8,P=Array.from({length:m},(_,i)=>{let t=BigInt(i+1);return [t,t*t,t*t*t]}),lift=P.map(v=>[dotB(v,v),...v,1n]);
 let five=0,minAbs=null;
 for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)for(let c=b+1;c<m;c++)for(let e=c+1;e<m;e++)for(let f=e+1;f<m;f++){let D=absB(det([a,b,c,e,f].map(j=>lift[j])));if(!D)throw "center lift degeneracy";five++;if(minAbs===null||D<minAbs)minAbs=D}
 const c0=P[0],M=P.slice(1,4).map(x=>subB(x,c0)),b=P.slice(1,4).map(x=>dotB(x,x)-dotB(c0,c0));
 let D=det(M),znum=[0,1,2].map(k=>det(M.map((r,i)=>r.map((v,j)=>j===k?b[i]:v))));let zd=2n*D;if(zd<0n){zd=-zd;znum=znum.map(x=>-x)}
 const Q=1n<<140n;
 const rnum=dotB(subB(c0.map(t=>t*zd),znum),subB(c0.map(t=>t*zd),znum));
 let signs=[],maxDispNum=0n;const qden=zd*Q;
 for(let i=0;i<4;i++){let w=subB(P[i].map(t=>t*zd),znum);
  if(dotB(w,w)!==rnum)throw "bad sphere";
  let ab=[];
  for(let s of [-1n,1n]){let p=P[i].map((x,k)=>x*qden+s*w[k]);let v=subB(p,znum.map(t=>t*Q)),pow=dotB(v,v)-rnum*Q*Q;if(pow*s<=0n)throw "incorrect physical split";ab.push(pow>0n?1:-1);
   for(let k=0;k<3;k++){let d=absB(w[k]);if(d>maxDispNum)maxDispNum=d;}}
  signs.push(ab);
 }
 if(maxDispNum*((1n<<18n)*BigInt(m)**27n)>=qden)throw "sharp split not small enough";
 return {m,fiveCenterDeterminants:five,minimumAbsLiftDeterminant:minAbs.toString(),fourSplitSigns:signs,centerNumerators:znum.map(String),centerDenominator:zd.toString(),radialPerturbation:"2^-140",maxDispNumerator:maxDispNum.toString(),dispDenominator:qden.toString()};
}
function guardTest(){
 const L=1n<<40n,V=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]].map(q=>q.map(t=>t*L));
 let out=[];
 for(const f of fixtures){
  let faceChecks=0,distChecks=0,minimumSlack=null,largestD=0n;
  for(let p0 of f.points){let p=p0.map(BigInt);
   for(let v of V){let w=v.map(t=>t/L),s=L+dotB(w,p);if(s<=0n||4n*s*s<3n*L*L)throw "delta bound";faceChecks++;if(minimumSlack===null||s<minimumSlack)minimumSlack=s;
    let d=subB(v,p),sq=dotB(d,d);if(sq>=4n*L*L)throw "D bound";distChecks++;if(sq>largestD)largestD=sq;}
  }
  let RR=rows(f.points);let witnessControls=[];
  for(let [a,b] of [f.lowExtension,f.highExtension]){
   if((a&b)!==b)throw "non-nested pair";
   if([...RR.rows[4]].some(r=>!(r&a))||[...RR.rows[8]].some(r=>!(r&b)))throw "bad pair";
   witnessControls.push([pc(a),pc(b)]);
  }
  let table=[];
  const a=f.lower+4,b=f.upper+4;
  // For 1..100 blocks, compare direct integer allocation to nearest
  // candidates around the crossing of the two linear costs.
  const cmp=(X,Y)=>X[0]*Y[1]-Y[0]*X[1];
  for(let m=1;m<=100;m++){
   let cost=i=>cmp([i,m*a],[m-i,m*b])>=0?[i,m*a]:[m-i,m*b];let best=[1,1],bestI=-1;
   for(let i=0;i<=m;i++){let v=cost(i);if(cmp(v,best)<0){best=v;bestI=i;}}
   let i=Math.floor(m*a/(a+b)),c=cost(i),d=cost(Math.min(i+1,m));
   if(cmp(best,cmp(c,d)<=0?c:d)!==0)throw "allocation mismatch";
   if([1,a+b,100].includes(m))table.push({m,excess:best,extraAt4Blocks:bestI});
  }
  out.push({seed:f.seed,checkedTetraFaces:faceChecks,checkedDistances:distChecks,minimumFaceSlack:minimumSlack.toString(),largestGuardDistanceSquared:largestD.toString(),witnessSizes:witnessControls,mandatoryGuardNetSizes:[a,b],allocationCases:100,selectedAllocationControls:table,limitExcess:[1,a+b]});
 }
 // Explicit physically mixed ball: center halfway between two blocks,
 // radius 21L. It contains their core points, and at least one guard
 // from each block, as required.
 const C=[20n*L,0n,0n],r2=(21n*L)**2n,interior=x=>dotB(subB(x,C),subB(x,C))<r2;
 let mixed={cores:[],guards:[]};
 for(let j=0;j<2;j++){let tr=[BigInt(j)*40n*L,0n,0n];
  mixed.cores.push(fixtures[0].points.filter(p=>interior(p.map((t,k)=>BigInt(t)+tr[k]))).length);
  mixed.guards.push(V.filter(v=>interior(v.map((t,k)=>t+tr[k]))).length);
 }
 if(mixed.cores[0]!==24||mixed.cores[1]!==24||mixed.guards.some(x=>!x))throw "bad mixed ball control";
 return {L:L.toString(),fixtures:out,explicitMixedBall:mixed};
}
function replay(){return {fourPartial:amplification(),guarded:guardTest()}}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
