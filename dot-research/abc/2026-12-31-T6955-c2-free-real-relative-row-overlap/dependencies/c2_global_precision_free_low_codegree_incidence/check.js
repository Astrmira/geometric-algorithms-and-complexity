"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};

const result={combBanks:[],paddingChecks:0,nestingChecks:0,stockTreeNodes:0,terminalChecks:0,membershipChecks:0,farMarks:0,apexGapChecks:0,physicalPowers:0,diameterShrinkChecks:0,metricPairs:0,horizontalChecks:0,shallowPowerChecks:0,deepChecks:0};
const p2=j=>j>=0?q(1n<<BigInt(j)):q(1,1n<<BigInt(-j)),
 abs=x=>cmp(x,zero)<0?neg(x):x, inf=p=>p.map(abs).reduce(max), pow=(a,n)=>n>=0?q(BigInt(a)**BigInt(n)):q(1,BigInt(a)**BigInt(-n)),
 power=(r,p)=>sub(r.R2,norm(minus(p,r.c)));
const floorND=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d);
function cell1(x,j,s){
 const A=j<0?1n<<BigInt(-j):1n,B=j>0?1n<<BigInt(j):1n,
  den=x[1]*B,num=x[0]*A,sh=BigInt(j%2===0?s:-s);
 return floorND(3n*num-sh*den,3n*den)
}
const cell=(p,j,s)=>p.map((x,r)=>cell1(x,j,s[r])),
 alpha=(j,s)=>q((j%2===0?s:-s),3),
 cellkey=(j,k)=>j+":"+k.join(","),
 box=(j,k,s)=>k.map((x,r)=>{const a=mul(p2(j),add(q(x),alpha(j,s[r])));return [a,add(a,p2(j))]}),
 contained=(p,Q,strict=false)=>p.every((x,r)=>cmp(x,Q[r][0])>=(strict?1:0)&&cmp(x,Q[r][1])<0);
function padded(P,d2){
 let j=0;while(cmp(sq(p2(j)),mul(q(9),d2))<=0)j++;
 while(cmp(sq(p2(j-1)),mul(q(9),d2))>0)j--;
 const s=[],kk=[];
 for(let r=0;r<3;r++){const lo=P.map(p=>p[r]).reduce(min),hi=P.map(p=>p[r]).reduce(max);let found=false;
  for(let z=0;z<3;z++){const a=cell1(lo,j,z),b=cell1(hi,j,z),left=mul(p2(j),add(q(a),alpha(j,z))),right=add(left,p2(j));
   if(a===b&&cmp(lo,left)>0&&cmp(hi,right)<0){s.push(z);kk.push(a);found=true;break}}
  assert(found,"one-third padded shift");
 }
 const Q=box(j,kk,s);assert(P.every(p=>contained(p,Q,true)),"actual padded cube");
 assert(cmp(sq(p2(j)),mul(q(9),d2))>0&&cmp(sq(p2(j)),mul(q(36),d2))<=0,"side<=6 diameter");
 result.paddingChecks++;return {j,k:kk,s,Q}
}
const rel=q(1,2n**20n);
for(const [n,origin] of [[14,[zero,zero,zero]],[18,[q(1,3),q(-2,7),q(5,11)]],[24,[q(-3,5),q(1,16),q(-7,13)]]]){
 const G=2n**24n,C=one,cY=pow(G,n+2),center=plus(origin,[zero,cY,zero]),R={c:center,R2:sub(sq(cY),C)},marks=[],stock=[origin],ids=[];
 for(let i=0;i<n;i++){
  const x=pow(G,-i),z=mul(x,q((i*7)%5-2,1024)),target=div(min(sq(x),one),q(1024)),
        y=div(sum([C,sq(x),sq(z),mul(q(3,2),target)]),mul(two,cY)),
        p=plus(origin,[x,y,z]),miss=plus(origin,[x,neg(y),z]);
  assert(cmp(power(R,p),target)>=0&&cmp(power(R,p),mul(two,target))<0&&cmp(power(R,miss),zero)<0,"real comb sphere true signs");
  marks.push(p);ids.push(stock.length);stock.push(p,miss);result.physicalPowers+=2
 }
 assert(cmp(power(R,origin),zero)<0,"apex actual miss");result.physicalPowers++;
 for(let i=0;i<4;i++){const p=plus(origin,[q(-i-3),q(-2*i-1),q(i)]);assert(cmp(power(R,p),zero)<0,"outside extra");stock.push(p);result.physicalPowers++}
 assert(new Set(stock.map(label)).size===stock.length,"distinct physical stock");
 // Compute exact suffix diameters once, using all pairs.
 const ds=Array(n).fill(zero);for(let i=n-2;i>=0;i--){ds[i]=ds[i+1];for(let j=i+1;j<n;j++)ds[i]=max(ds[i],norm(minus(marks[i],marks[j])))}
 const tip=marks[n-1],steps=[];
 for(let i=0;i<n-2;i++){
  const d2=ds[i],dn2=ds[i+1],outer=marks[i];
  assert(cmp(dn2,mul(sq(mul(two,rel)),d2))<=0,"true diameter shrink");result.diameterShrinkChecks++;
  const dist=norm(minus(outer,tip));assert(cmp(dist,mul(sq(sub(q(1,2),mul(two,rel))),d2))>=0&&cmp(dist,d2)<=0,"true far mark relative tip");
  steps.push({...padded(marks.slice(i),d2),d2,i,outer})
 }
 let groups=new Map();for(const o of steps)groups.set(o.s.join(","),[...(groups.get(o.s.join(","))||[]),o]);
 for(const seq of groups.values())for(let i=0;i<seq.length;i++)for(let j=i+1;j<seq.length;j++){
  const u=seq[i],v=seq[j];assert(u.j>v.j&&contained(tip,u.Q)&&contained(tip,v.Q)&&v.Q.every((x,r)=>cmp(x[0],u.Q[r][0])>=0&&cmp(x[1],u.Q[r][1])<=0),"same-grid nested cubes");result.nestingChecks++
 }
 const seq=[...groups.values()].sort((a,b)=>b.length-a.length)[0],s=seq[0].s;
 let top=seq[0].j+8,minsep;for(let i=0;i<stock.length;i++)for(let j=i+1;j<stock.length;j++){const d=inf(minus(stock[i],stock[j]));if(minsep===undefined||cmp(d,minsep)<0)minsep=d}
 let bottom=0;while(cmp(p2(bottom),minsep)>=0)bottom--;
 const nodes=[{id:0,parent:-1,children:[],labels:stock.map((_,i)=>i)}],lookup=new Map(),prev=Array(stock.length).fill(0);
 for(let j=top;j>=bottom;j--){
  for(let i=0;i<stock.length;i++){
   const kk=cell(stock[i],j,s),key=cellkey(j,kk);let id=lookup.get(key),parent=prev[i];
   if(id===undefined){id=nodes.length;nodes.push({id,parent,children:[],labels:[],j,kk});lookup.set(key,id);nodes[parent].children.push(id)}
   else assert(nodes[id].parent===parent,"true dyadic parent");
   nodes[id].labels.push(i);prev[i]=id
  }
 }
 assert(nodes.filter(p=>!p.children.length).every(v=>v.labels.length===1),"actual single-label min-separation leaves");result.stockTreeNodes+=nodes.length;
 for(const base of [4,16,stock.length+1]){
  const band=n=>{let b=1,j=0;while(b*base<=n){b*=base;j++}return j},C=[],of=[];
  for(const v of nodes){v.band=band(v.labels.length);if(v.parent<0||nodes[v.parent].band!==v.band){of[v.id]=C.length;C.push({root:v.id,V:[],terminal:[]})}else of[v.id]=of[v.parent];C[of[v.id]].V.push(v.id)}
  const mem=Array(stock.length).fill(0);
  for(const comp of C){
   comp.terminal=comp.V.filter(i=>nodes[i].children.every(j=>nodes[j].band!==nodes[i].band));
   assert(comp.terminal.length<base,"mass band terminal cap");const seen=new Set();
   for(const t of comp.terminal){for(const p of nodes[t].labels){assert(!seen.has(p),"disjoint terminal stocks");seen.add(p);result.terminalChecks++}for(const p of nodes[comp.root].labels)mem[p]++}
  }
  for(const x of mem){assert(x<=base*(1+band(stock.length)),"per-label apex membership");result.membershipChecks++}
  const buckets=new Map();for(const step of seq){const id=lookup.get(cellkey(step.j,step.k));assert(id!==undefined,"row padded cube in fixed tree");const co=of[id];buckets.set(co,[...(buckets.get(co)||[]),{...step,id}])}
  const [compid,vis]=[...buckets.entries()].sort((a,b)=>b[1].length-a[1].length)[0],comp=C[compid],last=vis.at(-1);
  const terminal=comp.terminal.find(t=>{let j=t;while(j>=0){if(j===last.id)return true;j=nodes[j].parent}return false});
  assert(terminal!==undefined,"fixed terminal descendant apex");const ai=nodes[terminal].labels[0],a=stock[ai];
  assert(contained(a,last.Q),"actual apex chosen in last cube");
  const marksOut=[];let prevx=null;
  for(const u of vis.slice(0,-1)){
   const z=norm(minus(u.outer,a));assert(cmp(z,div(u.d2,q(9)))>=0&&cmp(z,mul(q(4),u.d2))<=0,"deterministic apex proximity");
   assert(nodes[comp.root].labels.includes(ids[u.i]),"actual far mark in fixed group");
   const v=minus(u.outer,a),x=inf(v);if(prevx)assert(cmp(div(prevx,x),q(256))>0,"actual radial ratio target");prevx=x;
   let axis=v.findIndex(y=>cmp(abs(y),x)===0),sign=cmp(v[axis],zero),j=0;while(cmp(pow(16,j),x)>0)j--;while(cmp(pow(16,j+1),x)<=0)j++;
   marksOut.push({chart:axis+":"+sign+":"+((j%2+2)%2),block:j});result.farMarks++;result.apexGapChecks++
  }
  const keys=new Set(marksOut.map(x=>x.chart));for(const key of keys){const bs=marksOut.filter(x=>x.chart===key).map(x=>x.block);assert(new Set(bs).size===bs.length,"actual distinct radial blocks")}
  result.combBanks.push({n,stock:stock.length,steps:steps.length,gridsUsed:groups.size,selectedGridSteps:seq.length,base,selectedBandSteps:vis.length,farMarks:marksOut.length,distinctChartParity:keys.size})
 }
}
// Genuine shallow ball local metric/horizontal spread after rational horizontal rotation.
{
 const c=[zero,zero,q(100000)],R={c,R2:norm(c)},marks=[],target=q(1,2n**30n);
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){const x=q(i-3,8),y=q(j-3,8),z=div(add(add(sq(x),sq(y)),mul(q(3,2),target)),mul(two,c[2])),p=[x,y,z];
  assert(cmp(power(R,p),target)>0&&cmp(power(R,p),mul(two,target))<0,"actual shallow marks");marks.push(p);result.shallowPowerChecks++
 }
 const origin=marks[0],ax=q(20,29),ay=q(21,29),rot=p=>[add(mul(ax,p[0]),mul(ay,p[1])),sub(mul(ax,p[1]),mul(ay,p[0])),p[2]],
  aR=minus(rot(c),rot(origin)),F=p=>div(power(R,p),mul(two,aR[2])),X=marks.map(p=>rot(minus(p,origin)));
 for(let i=0;i<marks.length;i++){
  const p=X[i],k=div(one,mul(two,aR[2])),alpha=div(neg(aR[0]),aR[2]),beta=div(neg(aR[1]),aR[2]),tau=div(sub(norm(aR),R.R2),mul(two,aR[2])),
    f=sub(sub(sub(sub(p[2],mul(alpha,p[0])),mul(beta,p[1])),mul(k,norm(p))),tau);
  assert(cmp(f,F(marks[i]))===0&&cmp(f,mul(q(1,4096),k))<0&&cmp(k,q(1,1000))<0,"true rotated local score");result.horizontalChecks++;
  for(let j=i+1;j<marks.length;j++){
   assert(cmp(norm(minus(marks[i],marks[j])),q(1,128))>0,"metric spread");
   assert(cmp(abs(sub(X[i][0],X[j][0])),q(1,1000))>0,"actual horizontal spread");
   result.metricPairs++;result.horizontalChecks++
  }
 }
 const D={c:[zero,zero,zero],R2:q(100)};
 for(const p of marks){assert(cmp(power(D,p),q(1))>0,"actual deep local witness margin");result.deepChecks++}
}
console.log(JSON.stringify(result,null,2));