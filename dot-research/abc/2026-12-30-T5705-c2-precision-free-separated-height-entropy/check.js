// Exact two nonparallel equatorial clusters on tangent spheres, plus small terminal outliers.
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const abs=x=>x<0n?-x:x,sq=x=>x*x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,k)=>a.map(x=>x*k);
const det=(a,b)=>a[0]*b[1]-a[1]*b[0];
const proj=p=>p.slice(0,2);
const param=(a,b)=>{let D=a*a+b*b+a*b,r=-(2n*a+b);return {num:[r*a,r*b,r*(a+b)],den:D}};
let L=8n,base=[],ring=[];
const starts=[0n,-190000n,-300000n],A=100000n;
for(let st of starts){
 const q=param(A,st);base.push(q);L=lcm(L,q.den);
 for(let j=1n;j<=33n;j++){let p=param(A,st+j);ring.push(p);L=lcm(L,p.den)}
}
const T=1n<<300n,D=16n*T*L;
const p0=ring.map(q=>q.num.map(i=>i*D/q.den)),anchors=base.map(q=>q.num.map(i=>i*D/q.den));
const o=[0n,-D/8n],delta=D/64n;
function edgeDist(a,b,o){const e=sub(b,a),v=sub(o,a);return {sgn:det(e,v),len:dot(e,e)}}
let side=0n;
for(let i=0;i<3;i++){
 let q=edgeDist(proj(anchors[i]),proj(anchors[(i+1)%3]),o);
 assert(q.sgn!==0n,'center interior'); const sign=q.sgn>0n?1n:-1n;
 if(side)assert(sign===side,'common disk orientation');else side=sign;
 assert(1000000n*sq(q.sgn)>sq(1000n*delta+D)*q.len,'base triangle disk plus perturbation');
}
const groups=[
 {base:[-D,0n,-D],normal:[1n,1n,-1n],reflect:p=>p, t:[...Array.from({length:9},(_,i)=>BigInt(i-4)),1n<<100n]},
 {base:[D,0n,D],normal:[1n,-1n,-1n],reflect:p=>[-p[0],p[1],-p[2]], t:[...Array.from({length:9},(_,i)=>BigInt(i-4)),1n<<100n,(1n<<100n)+1n]}
];
let minArea=null,tripleTests=0;
for(let i=0;i<p0.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
 const val=abs(det(sub(proj(p0[i]),proj(p0[j])),sub(proj(p0[k]),proj(p0[j]))));
 assert(val>0n,'projected ellipse triples noncollinear'); if(minArea===null||val<minArea)minArea=val;tripleTests++;
}
// w=minArea/(128 D²) physical. Thus w scaled = minArea/(128 D).
const wNum=minArea,wDen=128n*D;
assert(wNum>0n,'positive strip width');
const rows=[],P=[],expect=[],markIds=[],ngroups=[];
let anchorChecks=0;
for(let k=0;k<groups.length;k++){
 let g=groups[k],ids=[];
 for(let t of g.t){
  let i=rows.length;ids.push(i);let shift=scale(g.normal,t*D/T);
  let c=add(g.base,shift),Trob=(k===0?-D/8n:D/8n)-3n*t*D/T;
  // Every other shift in same group differs by at least 1/T.
  let radii=2n*D*D+3n*sq(D/T)/16n;
  rows.push({c,radii,Trob,k,t});markIds.push([]);
  for(let j=0;j<p0.length;j++){
    let p=add(g.reflect(p0[j]),shift),a=g.reflect(anchors[Math.floor(j/33)]);
    assert(dot(sub(proj(p),proj(a)),sub(proj(p),proj(a)))<=sq(D)/1000000n,'anchor perturb bound');anchorChecks++;
    assert(dot(g.normal,p)===3n*t*D/T,'row physical plane');
    expect.push([i]);markIds[i].push(P.length);P.push(p);
  }
 }
 ngroups.push(ids);
}
let pairRows=rows.map((r,i)=>r.t===0n?i:-1).filter(i=>i>=0);
assert(pairRows.length===2,'two actual middle rows');
const coP=P.length;P.push([0n,0n,0n]);expect.push(pairRows);
for(let i of pairRows)markIds[i].push(coP);
let Bs=rows.map(()=>new Set()),signs=0,strictHits=0;
assert(new Set(P.map(x=>x.join(','))).size===P.length,'distinct');
for(let j=0;j<P.length;j++){
 assert(dot(sub(proj(P[j]),o),sub(proj(P[j]),o))<=16n*D*D,'L=4');
 for(let i=0;i<rows.length;i++){
  const r=rows[i],v=r.radii-dot(sub(P[j],r.c),sub(P[j],r.c));
  assert(v!==0n,'strict signs');assert((v>0n)===expect[j].includes(i),'actual ball incidence '+i+' '+j);
  if(v>0n){Bs[i].add(j);strictHits++}
  signs++;
 }
}
let pairOverlapChecks=0;for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){assert(markIds[i].filter(p=>Bs[j].has(p)).length<=1,'actual overlap');pairOverlapChecks++;}
const sorted=ids=>ids.slice().sort((i,j)=>rows[i].Trob<rows[j].Trob?-1:1);
function plane(i,j){
 const a=scale(sub(rows[j].c,rows[i].c),2n),b=rows[j].radii-rows[i].radii+dot(rows[i].c,rows[i].c)-dot(rows[j].c,rows[j].c);
 assert(a[2]!==0n,'graph separator');
 let d=a[2],ax=-a[0],ay=-a[1],z=-b;
 if(d<0n){d=-d;ax=-ax;ay=-ay;z=-z}
 assert(rows[i].Trob*d<ax*o[0]+ay*o[1]+z&&ax*o[0]+ay*o[1]+z<rows[j].Trob*d,'robust order');
 return {ax,ay,b:z,d};
}
function height(A,p){return A.ax*p[0]+A.ay*p[1]+A.b}
function width(ids){ids=sorted(ids);return rows[ids.at(-1)].Trob-rows[ids[0]].Trob}
const gap=(a,b)=>{a=sorted(a);b=sorted(b);return rows[b[0]].Trob-rows[a.at(-1)].Trob};
const left=sorted(ngroups[0]),right=sorted(ngroups[1]),g=gap(left,right),e=4n*257n*(width(left)+width(right)); // G=1+4/(1/64)=257.
assert(g>0n&&2n*e<=g,'big split gap half');
assert(8n*D*e*wDen<=wNum*g,'big split strip gap'); // 2L e/g <= w, all lengths scaled.
const Al=plane(left[0],left[left.length>>1]),Ar=plane(right[0],right[right.length>>1]);
const d=Al.d*Ar.d,x=Ar.ax*Al.d-Al.ax*Ar.d,y=Ar.ay*Al.d-Al.ay*Ar.d,b=Ar.b*Al.d-Al.b*Ar.d;
assert(x||y,'nonparallel reference slab');
let stripShared=0,brackets=0;
for(const [ids,A] of [[left,Al],[right,Ar]]){
 let lo=ids[0],hi=ids.at(-1);
 for(let i of ids.slice(1,-1)){
  let p1=plane(lo,i),p2=plane(i,hi),delta=width(ids);
  for(let p of Bs[i])if(!Bs[lo].has(p)&&!Bs[hi].has(p)){
    assert(height(p1,P[p])<P[p][2]*p1.d&&P[p][2]*p2.d<height(p2,P[p]),'actual interior bracket');brackets++;
    assert(abs(P[p][2]*A.d-height(A,P[p]))<=4n*257n*delta*A.d,'actual slab');
    const opp=ids===left?right:left;
    if(opp.some(j=>Bs[j].has(p))&&!Bs[opp[0]].has(p)&&!Bs[opp.at(-1)].has(p)){
      const v=x*P[p][0]+y*P[p][1]+b;
      assert(sq(v*wDen)<=sq(wNum)*(sq(x)+sq(y)),'shared point strip distance');
      stripShared++;
    }
  }
 }
}
assert(stripShared===2,'one shared label, two interior row incidences');
const h=15,s=1,q=2,m0=8,ell=h-(q+1)*s+1;
let selected=markIds.map(ids=>ids.slice(0,ell));
let smallCuts=0,privateChecks=0;
for(const ids of [left,right]){
 let tiny=ids.filter(i=>rows[i].t>=(1n<<100n)),core=ids.filter(i=>!tiny.includes(i));
 let g2=gap(tiny,core),d2=width(core);assert(g2>4n*257n*d2,'actual small terminal gap');
 for(let i of tiny){
  let priv=markIds[i].filter(p=>ids.every(j=>i===j||!Bs[j].has(p)));
  assert(priv.length>=ell,'real private reduced pool');selected[i]=priv.slice(0,ell);privateChecks++;
 }
 let smallSet=new Set(tiny.flatMap(i=>selected[i])),largeSet=new Set(core.flatMap(i=>selected[i]));
 assert([...smallSet].every(p=>!largeSet.has(p)),'small split reduced disjoint');smallCuts++;
}
// Keep the middle shared label in both reduced mark sets, for nonzero conditional-entropy control.
for(let i of pairRows)selected[i][ell-1]=coP;
let leftSet=new Set(left.flatMap(i=>selected[i])),rightSet=new Set(right.flatMap(i=>selected[i]));
let redShared=[...leftSet].filter(p=>rightSet.has(p));assert(redShared.length===1&&redShared[0]===coP,'actual distinct reduced overlap');
const u=3,beta=(u+4*s)/ell+2/m0;assert(beta<1,'nontrivial entropy exponent');
const sharedProbability=(ids)=>ids.reduce((sum,i)=>sum+selected[i].filter(p=>redShared.includes(p)).length,0)/(ids.length*ell);
let pl=left.length/rows.length,pr=1-pl,a=pl*sharedProbability(left),bb=pr*sharedProbability(right);
const H=p=>p===0||p===1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
const leftCommonCount=left.reduce((s,i)=>s+selected[i].filter(p=>redShared.includes(p)).length,0),rightCommonCount=right.reduce((s,i)=>s+selected[i].filter(p=>redShared.includes(p)).length,0);
assert(leftCommonCount===1&&rightCommonCount===1,'exact branch event counts');assert(52n*BigInt(leftCommonCount)<=41n*BigInt(left.length*ell)&&52n*BigInt(rightCommonCount)<=41n*BigInt(right.length*ell),'exact conditional beta');
const cond=(a+bb)*H(a/(a+bb));assert(cond<=beta*H(pl),'conditional tree entropy bound');
console.log(JSON.stringify({rows:rows.length,points:P.length,signs,strictHits,anchorChecks,tripleTests,pairOverlapChecks,leftCommonCount,rightCommonCount,sharedInteriorBrackets:brackets,sharedNonendpointCrossIncidences:stripShared,smallCuts,privateChecks,reducedMarks:ell,beta,conditionalBranchEntropy:cond,bound:beta*H(pl),rootLeft:left.length,rootRight:right.length,shiftBits:T.toString(2).length,stripWidthExponentApprox:minArea.toString(2).length-2*D.toString(2).length-7},null,2));