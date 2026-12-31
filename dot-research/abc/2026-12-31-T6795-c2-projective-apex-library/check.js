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

const result={geometryBanks:[],powerChecks:0,dividedPowerChecks:0,exclusiveChecks:0,apexShiftChecks:0,treeBanks:[],membershipChecks:0,terminalChecks:0,spineChecks:0};
const A=[q(7,13),q(-3,11),q(2,7)],delta=q(1,4096);
for(const M of [2,4,7,9]){
 const stock=[],own=[],rows=[];
 for(let i=0;i<M;i++){
  const t=q(2*i-(M-1),16),h=[sub(delta,sq(t)),mul(two,t),q(-1)],c=scale(h,q(1,2));
  rows.push({t,h,c,R2:norm(c)});
  for(let j=0;j<9;j++){
   const u=q((j%3)-1,512),v=q(Math.floor(j/3)-1,32768),Y=add(t,u),Z=add(sq(Y),v),
    r=q(1,2n**BigInt(16+3*(2**j)+i%3)),p=scale([one,Y,Z],r);
   assert(cmp(norm(p),mul(sq(r),sum([one,sq(Y),sq(Z)])))===0,"exact radial norm");
   stock.push(plus(A,p));own.push(i)
  }
 }
 assert(new Set(stock.map(label)).size===stock.length,"distinct physical stock");
 for(let i=0;i<M;i++){
  const R=rows[i],col=[];
  for(let k=0;k<stock.length;k++){
   const p=minus(stock[k],A),x=p[0],X=[div(p[1],x),div(p[2],x),div(one,x)],
      g=sub(R.R2,norm(minus(stock[k],plus(A,R.c)))),
      model=sub(dot(R.h,p),norm(p));
   assert(cmp(g,model)===0,"true translated sphere power");
   assert(cmp(g,zero)===(own[k]===i?1:-1),"true hit sign");result.powerChecks++;
   const divided=sub(sum([R.h[0],mul(R.h[1],X[0]),mul(R.h[2],X[1])]),div(norm(p),x));
   assert(cmp(divided,div(g,x))===0,"divided score");result.dividedPowerChecks++;
   for(let j=i+1;j<M;j++){
    const S=rows[j],gj=sub(S.R2,norm(minus(stock[k],plus(A,S.c)))),
     diff=add(sub(R.h[0],S.h[0]),add(mul(sub(R.h[1],S.h[1]),X[0]),mul(sub(R.h[2],S.h[2]),X[1])));
    assert(cmp(diff,div(sub(g,gj),x))===0,"actual projective exclusive diff");
    if(own[k]===i||own[k]===j){assert(cmp(diff,zero)===(own[k]===i?1:-1),"exclusive sep");result.exclusiveChecks++}
   }
   if(i===0){
    // Actual new apex in a bounded coordinate cube about the reference.
    const L=q(4096),d=div(x,L),shift=[d,neg(d),div(d,q(3))],
      p2=minus(stock[k],plus(A,shift)),x2=p2[0],err=div(two,sub(L,one));
    assert(cmp(x2,zero)>0,"chart positive");
    for(const j of [1,2]){
     const Y=div(p[j],x),Y2=div(p2[j],x2);
     assert(cmp(sub(Y,Y2),err)<=0&&cmp(sub(Y2,Y),err)<=0,"true angular shift");
     assert(cmp(Y2,one)<=0&&cmp(Y2,q(-1))>=0,"same chart");
     result.apexShiftChecks++;
    }
   }
  }
 }
 result.geometryBanks.push({M,N:stock.length,hitsPerRow:9,maxRadialExponent:16+3*256+2,maxCodegree:1});
}
// Nonzero physical constant difference to independently test the 1/x height term.
{
 const p=[q(1,7),q(1,29),q(-1,31)],ca=[q(2,3),q(1,5),q(-1,7)],cb=[q(1,3),q(-1,5),q(3,7)],
 ra=q(4),rb=q(3),ga=sub(ra,norm(minus(p,ca))),gb=sub(rb,norm(minus(p,cb))),x=p[0],X=[div(p[1],x),div(p[2],x),div(one,x)],
 C=sub(sub(ra,norm(ca)),sub(rb,norm(cb))),h=scale(minus(ca,cb),two),
 diff=sum([h[0],mul(h[1],X[0]),mul(h[2],X[1]),mul(C,X[2])]);
 assert(cmp(diff,div(sub(ga,gb),x))===0&&cmp(C,zero)!==0,"nonzero inverse height");result.dividedPowerChecks++;
}
let seed=0x6b8b4567;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function makeTree(N,mode){
 let nodes=[];
 function build(labels,parent,depth){
  const id=nodes.length,node={id,parent,labels,child:[]};nodes.push(node);
  if(mode==="unary"&&depth<Math.min(24,N)&&depth%3!==2) node.child.push(build(labels,id,depth+1));
  else if(labels.length>1){
   let groups=[];
   if(mode==="comb")groups=[[labels[0]],labels.slice(1)];
   else {let at=0;while(at<labels.length){let k=Math.min(labels.length-at,1+rand(Math.max(1,Math.ceil(labels.length/2))));if(at===0&&k===labels.length)k--;groups.push(labels.slice(at,at+k));at+=k}}
   for(const g of groups)node.child.push(build(g,id,depth+1))
  } return id
 }
 build(Array.from({length:N},(_,i)=>i),-1,0);return nodes
}
for(const N of [12,31,64,127,257])for(const mode of ["comb","unary","irregular"])for(const base of [2,3,7,17]){
 const nodes=makeTree(N,mode),band=n=>{let p=1,j=0;while(p*base<=n){p*=base;j++}return j},maxBand=band(N),components=[],of=[];
 for(const node of nodes){
  node.band=band(node.labels.length);
  if(node.parent<0||nodes[node.parent].band!==node.band){of[node.id]=components.length;components.push({root:node.id,band:node.band,nodes:[],terminals:[]})}
  else of[node.id]=of[node.parent];components[of[node.id]].nodes.push(node.id);
 }
 const mem=Array(N).fill(0);
 for(const C of components){
  const R=nodes[C.root],seen=new Set();
  C.terminals=C.nodes.filter(i=>nodes[i].child.every(j=>nodes[j].band!==C.band));
  assert(C.terminals.length<base,"few terminal nodes");
  for(const i of C.terminals){let node=nodes[i];assert(node.labels.length>=base**C.band,"terminal size");
   for(const p of node.labels){assert(!seen.has(p),"disjoint terminal stock");seen.add(p);result.terminalChecks++}
   for(const p of R.labels)mem[p]++;
  }
 }
 for(const m of mem){assert(m<=base*(1+maxBand),"per-label apex multiplicity");result.membershipChecks++}
 // Each leaf path gives side-branch representative marks, then deepest mark.
 for(const leaf of nodes.filter(x=>x.child.length===0)){
  let path=[],cur=leaf;while(cur){path.push(cur.id);cur=cur.parent<0?null:nodes[cur.parent]}path.reverse();
  const assigned=[];
  for(let k=0;k<path.length-1;k++){const v=nodes[path[k]],other=v.child.find(j=>j!==path[k+1]);if(other!==undefined)assigned.push([v.id,nodes[other].labels[0]])}
  assigned.push([leaf.id,leaf.labels[0]]);
  assert(new Set(assigned.map(x=>x[1])).size===assigned.length,"spine side marks distinct");
  let groups=new Map();for(const [v,p] of assigned){let j=nodes[v].band;groups.set(j,[...(groups.get(j)||[]),[v,p]])}
  const selected=[...groups.values()].sort((a,b)=>b.length-a.length)[0];
  assert(selected.length*(1+maxBand)>=assigned.length,"band pigeonhole");
  const C=components[of[selected[0][0]]],v=nodes[selected.at(-1)[0]];
  assert(selected.every(([i,p])=>of[i]===of[selected[0][0]]&&nodes[C.root].labels.includes(p)),"one component contains marks");
  const terminal=C.terminals.find(i=>{let j=i;while(j>=0){if(j===v.id)return true;j=nodes[j].parent}return false});
  assert(terminal!==undefined&&v.labels.includes(nodes[terminal].labels[0]),"deterministic apex in final node");result.spineChecks++;
 }
 result.treeBanks.push({N,mode,base,nodes:nodes.length,components:components.length,maxMultiplicity:Math.max(...mem),bound:base*(1+maxBand)});
}
console.log(JSON.stringify(result,null,2));