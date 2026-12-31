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
const stats={banks:0,labels:0,balls:0,actualEqualities:0,actualSigns:0,monotoneChecks:0,groupTraceMemberships:0,pairChecks:0,maxPrivateRuns:0,anchorPartitions:0,rankGapChecks:0,labelsInTrueOuterParts:0,labelsInPivotGaps:0,fourCrossingArcWitnesses:[]};
function evalBank(ts,rs,balls,anchors){
  ts=ts.slice().sort(cmp);rs=rs.slice().sort(cmp);
  const P=[];
  for(let t of ts){let d=dir(t);assert(cmp(dot(d,d),one)===0,"unit ray");for(let r of rs){assert(cmp(r,zero)>0,"positive ray");P.push({t,r,d,p:d.map(x=>mul(r,x))})}}
  stats.banks++;stats.labels+=P.length;stats.balls+=balls.length;
  const powers=balls.map(b=>P.map(z=>{
    let d=z.p.map((x,i)=>sub(x,b.c[i]));
    let physical=sub(dot(d,d),b.S);
    let H=mul(q(2),dot(b.c,z.d));
    let divided=sub(add(z.r,div(b.C,z.r)),H);
    assert(cmp(physical,mul(z.r,divided))===0,"divided actual sign");
    let s=cmp(physical,zero);stats.actualSigns++;if(s===0)stats.actualEqualities++;return s;
  }));
  const groups=[{side:1,a:null,idx:P.map((_,i)=>i),qs:balls.map((b,i)=>[b,i]).filter(([b])=>cmp(b.C,zero)<=0).map(z=>z[1])}];
  for(let a of anchors){let A=sq(a);
    groups.push({side:1,a,idx:P.map((z,i)=>[z,i]).filter(([z])=>cmp(z.r,a)>=0).map(z=>z[1]),qs:balls.map((b,i)=>[b,i]).filter(([b])=>cmp(b.C,zero)>0&&cmp(b.C,A)<=0).map(z=>z[1])});
    groups.push({side:-1,a,idx:P.map((z,i)=>[z,i]).filter(([z])=>cmp(z.r,a)<=0).map(z=>z[1]),qs:balls.map((b,i)=>[b,i]).filter(([b])=>cmp(b.C,A)>=0&&cmp(b.C,zero)>0).map(z=>z[1])});
  }
  for(let g of groups)for(let closed of [false,true]){
    const hit=(i,j)=>closed?powers[i][j]<=0:powers[i][j]<0;
    for(let i of g.qs){
      let lastT=null,last=null;
      for(let j of g.idx){
        let z=P[j],h=hit(i,j);stats.groupTraceMemberships++;
        if(lastT&&cmp(lastT,z.t)===0){
          if(g.side===1)assert(!(h&&!last),"prefix");
          else assert(!(!h&&last),"suffix");
          stats.monotoneChecks++;
        }
        last=h;lastT=z.t;
      }
    }
    for(let x=0;x<g.qs.length;x++)for(let y=x+1;y<g.qs.length;y++){
      const i=g.qs[x],k=g.qs[y];
      let angle=null,at=0,prev=0,runs=0;
      for(let j of g.idx){
        let t=P[j].t,sg=Number(hit(i,j))-Number(hit(k,j));
        if(!angle||cmp(angle,t)!==0){angle=t;at=0;}
        if(sg){assert(!at||at===sg,"private angle nested");at=sg;if(prev!==sg){runs++;prev=sg;}}
      }
      stats.pairChecks++;stats.maxPrivateRuns=Math.max(stats.maxPrivateRuns,runs);assert(runs<128,"alternation bound");
    }
  }
  // Explicit common-rank pivot gap partition; all memberships from actual powers.
  for(let B of [1,2,3,7,13,32,128]){
    let radii=P.map(z=>z.r).sort(cmp),m=Math.ceil(radii.length/B),aa=[];
    for(let j=m-1;j<radii.length;j+=m)aa.push(radii[j]);aa.push(radii.at(-1));
    aa=aa.filter((x,j)=>j===0||cmp(x,aa[j-1])!==0);
    assert(aa.length<=B+1,"anchor count");
    for(let j=-1;j<aa.length;j++){
      let inside=radii.filter(x=>(j<0||cmp(x,aa[j])>0)&&(j+1>=aa.length||cmp(x,aa[j+1])<0)).length;
      assert(inside<m,"open rank gap");stats.rankGapChecks++;
    }
    for(let i=0;i<balls.length;i++){let C=balls[i].C;if(cmp(C,zero)<=0)continue;
      let lo=null,hi=null;
      for(let a of aa){let s=cmp(sq(a),C);if(s<=0)lo=a;if(s>=0&&hi===null)hi=a}
      for(let closed of [false,true]){
        let n=0,out=0,inside=0;
        for(let j=0;j<P.length;j++){if(closed?powers[i][j]>0:powers[i][j]>=0)continue;n++;
          let r=P[j].r;
          if((lo&&cmp(r,lo)<=0)||(hi&&cmp(r,hi)>=0))out++;else inside++;
        }
        assert(n===out+inside,"actual menu partition");stats.anchorPartitions++;
        stats.labelsInTrueOuterParts+=out;stats.labelsInPivotGaps+=inside;
      }
    }
  }
  return {P,powers};
}
const anchors=[q(1,8),q(1,2),q(1),q(3,2),q(2),q(4),q(16)];
for(let E of [4,64,256,1024]){
  let ts=[q(-4),q(-2),q(-1),q(-1,2),q(0),q(1,2),q(1),q(2),q(4),q(1,1n<<BigInt(E))];
  let rs=[q(1,1n<<BigInt(E)),q(1,16),q(1,4),q(1,2),q(3,4),q(1),q(1),q(3,2),q(2),q(3),q(4),q(16),q(1n<<BigInt(E))];
  let balls=[mkBall([zero,zero,q(5,4)],q(1)),mkBall([zero,zero,q(5,4)],zero),mkBall([zero,zero,q(5,4)],q(-1))];
  for(let i=0;i<35;i++){
    let c=[q(rng(25)-12,2),q(rng(25)-12,2),q(rng(28)+1,2)],C=q(rng(60)-20,4);
    if(cmp(dot(c,c),C)<=0)C=q(-1);
    balls.push(mkBall(c,C));
  }
  let M=q(1n<<BigInt(E));
  balls.push(mkBall([M,zero,M],q(-1)),mkBall([M,zero,M],sq(div(M,q(2)))));
  evalBank(ts,rs,balls,anchors);
}
// Exact genuine four-crossing pair: cos-thresholds -3/4 and +3/4.
const A=mkBall([q(5,6),zero,q(15,32)],q(-1));
const D=mkBall([q(5,3),zero,q(-15,16)],q(-4));
const ts=[q(-4),q(-1),q(0),q(1),q(4)];
const rs=Array.from({length:320},(_,i)=>q(i+1,100));
let bank=evalBank(ts,rs,[A,D],[q(1)]);
for(let t of ts){
 let j=bank.P.findIndex((z,i)=>cmp(z.t,t)===0&&(bank.powers[0][i]<0)!==(bank.powers[1][i]<0));
 assert(j>=0,"four-crossing arc witness");
 let z=bank.P[j];
 stats.fourCrossingArcWitnesses.push({t:fmt(t),r:fmt(z.r),signs:[bank.powers[0][j],bank.powers[1][j]]})
}
for(let j=1;j<stats.fourCrossingArcWitnesses.length;j++)assert(stats.fourCrossingArcWitnesses[j].signs[0]!==stats.fourCrossingArcWitnesses[j-1].signs[0],"four alternating changes");
assert(stats.maxPrivateRuns>=5,"five actual private arcs");
console.log(JSON.stringify(stats,null,2));
