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
const stats={banks:0,labels:0,queries:0,physicalSigns:0,actualEqualities:0,poleLabels:0,menuGroups:0,menuLabels:0,axisMenuPartitions:0,stationaryGapHits:0,outerHits:0,monotonicComparisons:0,pairPrivateChecks:0,maxPrivateRuns:0,crossAxisIntersections:0,anchorTies:0};
const value=(F,x)=>F.eval(x);
function polyQuad(c,scale,constant=zero){return {cuts:[c],eval:x=>add(mul(scale,sq(sub(x,c))),constant)}}
function ellipse(cx,cy,a,b){
  let F=polyQuad(cx,div(one,sq(a))),G=polyQuad(cy,div(one,sq(b)),q(-1));
  return {F,G,kind:"ellipse",physical:(x,y)=>sub(add(sq(div(sub(x,cx),a)),sq(div(sub(y,cy),b))),one)};
}
function cyl(cx,r1,r2,S){
  let r3=neg(add(r1,r2)),cy=div(mul(mul(r1,r2),r3),q(2));
  let cz=sub(one,div(add(add(mul(r1,r2),mul(r1,r3)),mul(r2,r3)),q(2)));
  let F=polyQuad(cx,one),G={cuts:uniqSorted([r1,r2,r3]),eval:y=>sub(add(sq(sub(y,cy)),sq(sub(div(sq(y),q(2)),cz))),S)};
  return {F,G,kind:"cyl",physical:(x,y)=>sub(dot([sub(x,cx),sub(y,cy),sub(div(sq(y),q(2)),cz)],[sub(x,cx),sub(y,cy),sub(div(sq(y),q(2)),cz)]),S)};
}
function poleProfile(p,o,shift){return {cuts:uniqSorted([p,o]),eval:x=>cmp(x,o)===0?null:add(sq(div(sub(x,p),sub(x,o))),shift)}}
function discontinuous(p,d){
  return {cuts:uniqSorted([p,d]),eval:x=>cmp(x,d)===0?q(1,3):add(sq(sub(x,p)),cmp(x,d)<0?q(-2):q(3))};
}
const cell=(v,A)=>{for(let i=0;i<A.length;i++){let s=cmp(v,A[i]);if(s<0)return 2*i;if(s===0)return 2*i+1;}return 2*A.length};
function anchors(P,axis,B){
 let L=P.map(p=>p[axis]).sort(cmp),m=Math.ceil(L.length/B),A=[];
 for(let i=m-1;i<L.length;i+=m)A.push(L[i]);A.push(L.at(-1));A=uniqSorted(A);assert(A.length<=B+1,"anchors");
 let mass=Array(2*A.length+1).fill(0);
 for(let v of L)mass[cell(v,A)]++;
 for(let j=0;j<mass.length;j++)if(j%2===0)assert(mass[j]<m,"strict rank gap");else if(mass[j]>1)stats.anchorTies++;
 return A;
}
function pieces(F,A){
 // Work on elementary anchor gaps/fibres. A continuous monotonicity interval
 // may include many anchor cells; collect all such cells in one canonical interval.
 const bad=new Set();
 let cuts=uniqSorted(F.cuts);
 for(let c of cuts){let j=cell(c,A);if(j%2===0)bad.add(j)}
 let out=[];
 // Open intervals between consecutive cuts. Every surviving open anchor-gap
 // or anchor-fibre is wholly within one monotone interval (or a defined singleton cut).
 for(let i=-1;i<cuts.length;i++){
   let lo=i>=0?cuts[i]:null,hi=i+1<cuts.length?cuts[i+1]:null;
   let ids=[];
   for(let j=0;j<2*A.length+1;j++){
     if(bad.has(j))continue;
     if(j%2===1){let a=A[(j-1)/2];if((!lo||cmp(a,lo)>0)&&(!hi||cmp(a,hi)<0))ids.push(j);}
     else{
       let g0=j>0?A[j/2-1]:null,g1=j<2*A.length?A[j/2]:null;
       // Entire open cell belongs when lower cell endpoint >= lo and upper <= hi.
       if((!lo||(g0&&cmp(g0,lo)>=0))&&(!hi||(g1&&cmp(g1,hi)<=0)))ids.push(j);
     }
   }
   if(ids.length){assert(ids.at(-1)-ids[0]+1===ids.length,"one anchor interval per monotone component");out.push([ids[0],ids.at(-1)])}
 }
 for(let c of cuts){let j=cell(c,A);if(j%2===1&&F.eval(c)!==null)out.push([j,j])}
 assert(out.length<=2*cuts.length+1,"bounded pieces");
 return {out,bad};
}
function verifyBank(P,queries,B){
 stats.banks++;stats.labels+=P.length;stats.queries+=queries.length;
 const Ax=anchors(P,0,B),Ay=anchors(P,1,B);
 let grids=[Ax,Ay];
 let cs=grids.map((A,a)=>P.map(p=>cell(p[a],A)));
 let groups=[new Map(),new Map()];
 let signs=queries.map(Q=>P.map(p=>{
   let f=Q.F.eval(p[0]),g=Q.G.eval(p[1]);if(f===null||g===null){stats.poleLabels++;return null}
   let s=add(f,g);
   if(Q.physical){assert(cmp(s,Q.physical(p[0],p[1]))===0,"actual geometry");stats.physicalSigns++}
   let sign=cmp(s,zero);if(!sign)stats.actualEqualities++;return sign;
 }));
 for(let i=0;i<queries.length;i++){
   const maps=[0,1].map(a=>{
      let F=a===0?queries[i].F:queries[i].G,A=grids[a],{out,bad}=pieces(F,A);
      const result=[];
      for(let [l,r] of out){
        let idx=P.map((_,j)=>j).filter(j=>cs[a][j]>=l&&cs[a][j]<=r).sort((p,q)=>cmp(P[p][a],P[q][a]));
        if(!idx.length)continue;
        let values=idx.map(j=>F.eval(P[j][a]));
        assert(values.every(x=>x!==null),"finite domain inside group");
        let up=true,down=true;
        for(let j=1;j<values.length;j++){let d=cmp(values[j-1],values[j]);if(d>0)up=false;if(d<0)down=false;stats.monotonicComparisons++}
        assert(up||down,"common-group monotonic");
        let dir=up?1:-1,key=l+","+r+","+dir;
        if(!groups[a].has(key))groups[a].set(key,{idx,qs:[]});
        groups[a].get(key).qs.push(i);stats.menuGroups++;stats.menuLabels+=idx.length;
        result.push({l,r,dir});
      }
      for(let j=0;j<P.length;j++){
        if(bad.has(cs[a][j]))continue;
        if(F.eval(P[j][a])===null)continue;
        assert(result.some(z=>cs[a][j]>=z.l&&cs[a][j]<=z.r),"all surviving finite labels menu covered")
      }
      return {bad,result};
   });
   for(let closed of [false,true]){
     let n=0,out=[0,0],both=0,badBoth=0;
     for(let j=0;j<P.length;j++){
       let s=signs[i][j];if(s===null||(closed?s>0:s>=0))continue;n++;
       let good=maps.map((M,a)=>!M.bad.has(cs[a][j]));
       for(let a=0;a<2;a++){
         if(good[a]){out[a]++;assert(maps[a].result.some(z=>cs[a][j]>=z.l&&cs[a][j]<=z.r),"actual hit covered");}
         else stats.stationaryGapHits++;
       }
       if(good[0]&&good[1])both++;
       if(!good[0]&&!good[1])badBoth++;
     }
     assert(badBoth>=n-out[0]-out[1],"joint rank localization");
     stats.outerHits+=out[0]+out[1];stats.axisMenuPartitions+=2;stats.crossAxisIntersections++;
   }
 }
 for(let a=0;a<2;a++)for(let g of groups[a].values()){
   let idx=g.idx.slice().sort((p,q)=>cmp(P[p][1-a],P[q][1-a]));
   for(let i=0;i<g.qs.length;i++)for(let j=i+1;j<g.qs.length;j++)for(let closed of [false,true]){
     let A=g.qs[i],Bq=g.qs[j];
     const hit=(q,p)=>signs[q][p]!==null&&(closed?signs[q][p]<=0:signs[q][p]<0);
     let last=null,at=0,prev=0,runs=0;
     for(let p of idx){
       let t=P[p][1-a],sg=Number(hit(A,p))-Number(hit(Bq,p));
       if(!last||cmp(t,last)!==0){last=t;at=0}
       if(sg){assert(!at||at===sg,"private slices nested");at=sg;if(prev!==sg){runs++;prev=sg}}
     }
     stats.pairPrivateChecks++;stats.maxPrivateRuns=Math.max(stats.maxPrivateRuns,runs);assert(runs<=128,"finite replay alternation")
   }
 }
}
for(let E of [8,64,256,1024]){
 let eps=q(1,1n<<BigInt(E)),large=q(1n<<BigInt(E));
 let vals=[neg(large),q(-3),q(-2),q(-1),neg(eps),zero,zero,eps,q(1),q(2),q(3),large];
 let P=[];for(let i=0;i<vals.length;i++)for(let j=0;j<vals.length;j++)if(rng(4)!==0)P.push([vals[i],vals[j]]);
 let Q=[];
 for(let i=0;i<18;i++){
   let c=q(rng(7)-3,2),d=q(rng(7)-3,2);
   Q.push(ellipse(c,d,i%3===0?eps:q(rng(8)+1,2),i%4===0?large:q(rng(8)+1,2)));
   Q.push(cyl(c,q(rng(7)-3,2),q(rng(7)-3,2),q(rng(25)+1,4)));
   Q.push({F:poleProfile(c,d,q(-1)),G:polyQuad(q(0),one,q(-1)),kind:"rational"});
   Q.push({F:discontinuous(c,d),G:poleProfile(q(1),q(-1),q(-3)),kind:"piecewise"});
 }
 // Strict/closed exact boundary and repeated stationary/anchor values.
 Q.push(ellipse(zero,zero,one,one),cyl(zero,q(-1),q(1),one));
 for(let B of [2,3,7,17])verifyBank(P,Q,B);
}
console.log(JSON.stringify(stats,null,2));
