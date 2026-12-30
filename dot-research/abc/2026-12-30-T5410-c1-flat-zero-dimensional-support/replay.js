
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),d2=(a,b)=>dot(sub(a,b),sub(a,b));
const depth=4,E=Array.from({length:depth+1},(_,j)=>10+10*(j+1)**3);
const S=1n<<BigInt(E[depth]+8),Q=1n<<BigInt(2+4*depth);
const V=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]];
const radius=j=>S/(1n<<BigInt(E[j]+1));
const inside=(p,delta,c,r2)=>{const d=d2(p,c),h=r2-d-delta*delta;return h>0n&&h*h>4n*delta*delta*d};
const outside=(p,delta,c,r2)=>{const d=d2(p,c),h=d-r2-delta*delta;return h>0n&&h*h>4n*r2*delta*delta};
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
let layers=Array.from({length:depth+1},()=>[]),leaves=[],paramGapChecks=0,scaleCoverChecks=0,flatScaleChecks=0,parentContainChecks=0,childTraceChecks=0,allLeafSphereSigns=0,flatPairChecks=0,separateRootPairs=0;
function make(p,L,len,j,path){
 const node={p,L,len,j,path,W:[]};layers[j].push(node);
 if(j===depth){leaves.push(node);return}
 const R=radius(j),childR=radius(j+1),sigma=R/8n;
 ok(sigma>0n&&R%8n===0n&&len%16n===0n);
 const ch=V.map(v=>add(p,mul(v,sigma)));
 for(let i=0;i<4;i++){ok(inside(ch[i],childR,p,R*R));parentContainChecks++}
 for(let mask=1;mask<16;mask++){
  let v=[0n,0n,0n],s=pc(mask);
  V.forEach((u,i)=>{if(mask&(1<<i))v=add(v,u)});
  const q=add(p,mul(v,sigma)),r2=(s===4?4n:dot(v,v)+BigInt(2*s-1))*sigma*sigma;
  const gap=R*R-d2(p,q)-r2;
  ok(gap>0n&&gap*gap>4n*d2(p,q)*r2);parentContainChecks++;
  ch.forEach((x,i)=>{ok(mask&(1<<i)?inside(x,childR,q,r2):outside(x,childR,q,r2));childTraceChecks++});
  node.W.push({mask,q,r2});
 }
 for(let i=0;i<4;i++)make(ch[i],L+BigInt(5*i)*len/16n,len/16n,j+1,path+i);
}
make([0n,0n,0n],0n,Q/4n,0,"0");
make([S/2n,0n,0n],3n*Q/4n,Q/4n,0,"1");
for(let j=0;j<layers.length;j++){
 let L=layers[j].slice().sort((a,b)=>a.L<b.L?-1:a.L>b.L?1:0),minGap=Q;
 for(let i=1;i<L.length;i++){const g=L[i].L-L[i-1].L-L[i-1].len;ok(g>0n);if(g<minGap)minGap=g;paramGapChecks++}
 if(j>0)ok(minGap===Q/(1n<<BigInt(4*j)),"actual sibling gap");
 if(j<depth){const logMnext=2*j+3;ok(E[j]>=j*j*logMnext);scaleCoverChecks++;
 const J=j+1;ok(E[j]>=J+4*J*J);flatScaleChecks++}
 for(const a of L)for(const w of a.W)for(const f of leaves){
   const exp=f.path.slice(0,a.path.length)===a.path&&!!(w.mask&(1<<Number(f.path[a.path.length])));
   ok((d2(f.p,w.q)<w.r2)===exp,"real isolated recursive witness");allLeafSphereSigns++;
 }
}
for(let i=0;i<leaves.length;i++)for(let l=i+1;l<leaves.length;l++){
 const a=leaves[i],b=leaves[l];let j=0;while(a.path[j]===b.path[j])j++;
 if(j===0){separateRootPairs++;continue}
 const dt=a.L-b.L;ok(dt!==0n);
 for(let m=1;m<=j;m++){
   ok(d2(a.p,b.p)*Q**BigInt(2*m)*(1n<<BigInt(2*j))<=dt**BigInt(2*m)*S*S,"flat difference");
   flatPairChecks++;
 }
}
const out={parameterDepth:depth,leafLabels:leaves.length,levelNodes:layers.map(x=>x.length),geometricDiameterExponent:E,parameterSiblingGapChecks:paramGapChecks,coverScaleBounds:scaleCoverChecks,flatScaleBounds:flatScaleChecks,wholeParentContainmentChecks:parentContainChecks,childContainerSphereSigns:childTraceChecks,allLeafSphereSigns,flatDifferenceChecks:flatPairChecks,independentRootPairs:separateRootPairs};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
