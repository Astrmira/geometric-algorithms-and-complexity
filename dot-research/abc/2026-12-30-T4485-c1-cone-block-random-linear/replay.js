'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},abs=x=>x<0n?-x:x;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),sm=(a,t)=>a.map(x=>x*t),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
let seed=20261230,ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const out={axes:[],orientationMasks:0,strictWitnesses:0,positiveTetras:0,cofactorChecks:0,momentChecks:0,trees:[],thresholdBanks:0,blocks:0,blockGroups:0,coneTetraBlocks:0,coneAllBlocks:0,planeBlocks:0,hemisphereBlockChecks:0,heavyPrefixChecks:0,nontrivialNets:0};
function cofs(V){return V.map((_,r)=>{let q=V.filter((_,t)=>t!==r);return (r%2?-1n:1n)*det(q[0],q[1],q[2]);});}
function checkRelation(V,C){assert(C.reduce((S,x,t)=>add(S,sm(V[t],x)),[0n,0n,0n]).every(x=>x===0n),'cofactor relation');out.cofactorChecks++;}
function positiveTetra(A){for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(let l=0;l<k;l++){
 const I=[l,k,j,i],V=I.map(z=>A[z]),C=cofs(V);if(C.every(x=>x>0n)||C.every(x=>x<0n)){checkRelation(V,C);return I;}}return null;}
for(let m=1;m<=12;m++){
 let A=Array.from({length:m},(_,i)=>[1n,BigInt(i+1),BigInt((i+1)**2)]),H=new Set(),T=new Map();
 function get(n){let mask=0;for(let i=0;i<m;i++){let q=dot(n,A[i]);assert(q!==0n,'strict');if(q>0n)mask|=1<<i;}H.add(mask);out.strictWitnesses++;}
 if(m===1){get([1n,0n,0n]);get([-1n,0n,0n]);}
 else for(let i=0;i<m;i++)for(let j=0;j<i;j++){
  let u=A[i],v=A[j],uu=dot(u,u),vv=dot(v,v),uv=dot(u,v),D=uu*vv-uv*uv;
  for(let sign of [-1n,1n])for(let a of [-1n,1n])for(let b of [-1n,1n]){let n0=sm(cross(u,v),sign),g=add(sm(u,a*vv-b*uv),sm(v,b*uu-a*uv));assert(dot(g,u)===a*D&&dot(g,v)===b*D);let M=1n;for(let z of A)if(abs(dot(g,z))+1n>M)M=abs(dot(g,z))+1n;get(add(sm(n0,M),g));}
 }
 assert(H.size===m*m-m+2,'sign-cell count');
 for(let i=0;i<m;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(let l=0;l<k;l++){
  const I=[l,k,j,i],V=I.map(z=>A[z]),C=cofs(V);checkRelation(V,C);let bits=0,full=0;for(let r=0;r<4;r++){assert(C[r]!==0n);full|=1<<I[r];if(C[r]>0n)bits|=1<<I[r];}
  for(let mask=0;mask<(1<<m);mask++)if((mask&full)===bits||(mask&full)===(bits^full))T.set(mask,I);
 }
 for(let mask=0;mask<(1<<m);mask++){out.orientationMasks++;assert(H.has(mask)!==T.has(mask),'hemisphere/positive tetra dichotomy');if(T.has(mask)){const V=T.get(mask).map(i=>sm(A[i],mask&(1<<i)?1n:-1n)),C=cofs(V);assert(C.every(x=>x>0n)||C.every(x=>x<0n),'positive');checkRelation(V,C);out.positiveTetras++;}}
 out.axes.push({m,regions:H.size,positiveTetraMasks:T.size});
}
for(let m=1n;m<=200n;m++){let p=m*m-m+2n,P=2n**m,Q=3n**m;assert(P*P+p*(Q-P)<=40n*P*P,'uniform moment');out.momentChecks++;}
function run(name,spec,mode,fracs){
 let nodes=[],leaves=[],t0=0;
 function build(s){let v={id:nodes.length,children:[],mass:0,label:null,ls:[]};nodes.push(v);
  if(typeof s==='number'){v.label=leaves.length;v.mass=s;v.ls=[v.label];leaves.push(v);return v;}
  v.children=s.map(q=>({v:build(q)}));v.mass=v.children.reduce((a,c)=>a+c.v.mass,0);v.ls=v.children.flatMap(c=>c.v.ls);
  v.heavy=v.children.reduce((a,z)=>a.v.mass>=z.v.mass?a:z);
  for(let ch of v.children){if(ch===v.heavy){ch.a=[0n,0n,0n];continue;}let t=++t0,sign=ri(2)?1n:-1n;Object.assign(ch,{t,sign,plane:mode==='plane2'?ri(2):0});ch.a=mode==='moment'?sm([1n,BigInt(t),BigInt(t*t)],sign):ch.plane?sm([0n,1n,BigInt(t)],sign):sm([1n,BigInt(t),0n],sign);}
  return v;
 }
 const root=build(spec),N=root.mass,b=Math.max(...nodes.map(v=>v.children.length)),orders=[];
 for(let r=0;r<48;r++){let n=[BigInt(ri(401)-200),BigInt(ri(401)-200),BigInt(ri(401)-200)];if(!nodes.every(v=>v.children.every((a,i)=>v.children.slice(0,i).every(z=>dot(n,sub(a.a,z.a))!==0n))))continue;
  let O=[];for(let i=nodes.length-1;i>=0;i--){let v=nodes[i];O[i]=v.children.length?v.children.slice().sort((a,b)=>dot(n,sub(a.a,b.a))<0n?-1:1).flatMap(z=>O[z.v.id]):[v.label];}orders.push({n,O});
 }
 for(const k of [...new Set(fracs.map(f=>Math.max(1,Math.floor(N*f))))]){
  out.thresholdBanks++;const large=v=>v.mass*10*b>=k,net=new Set(),blocks=[];const pick=v=>net.add(v.ls[0]);
  function traverse(v){let L=v.children.filter(c=>large(c.v)),S=v.children.filter(c=>!large(c.v));if(!L.length){pick(v);S.forEach(c=>pick(c.v));return;}if(L.length>=2){S.forEach(c=>pick(c.v));L.forEach(c=>traverse(c.v));return;}
   let z=v,B=[],M=0;
   for(;;){let A=z.children.filter(c=>large(c.v)),C=z.children.filter(c=>!large(c.v));if(A.length!==1)break;assert(A[0]===z.heavy,'heaviest');
    for(let c of C){B.push(c);M+=c.v.mass;}if(M*10*b>=k){assert(M*10*b<b*k,'block mass');blocks.push(B);B=[];M=0;}z=A[0].v;
   }if(B.length)blocks.push(B);traverse(z);
  }traverse(root);
  let chosen=[];
  for(let B of blocks){out.blocks++;out.blockGroups+=B.length;assert(B.reduce((s,c)=>s+c.v.mass,0)*10*b<b*k);let C=[];
   if(mode==='moment'){let I=positiveTetra(B.map(z=>z.a));if(I){C=I.map(i=>B[i]);out.coneTetraBlocks++;}else{C=B;out.coneAllBlocks++;}}
   else{for(let plane of [0,1])for(let sign of [-1n,1n]){let Z=B.filter(z=>z.plane===plane&&z.sign===sign).sort((a,b)=>a.t-b.t);if(Z.length){C.push(Z[0]);if(Z.length>1)C.push(Z[Z.length-1]);}}for(let z of B){let Z=C.filter(c=>c.plane===z.plane&&c.sign===z.sign).map(c=>c.t);assert(Z.length&&Math.min(...Z)<=z.t&&Math.max(...Z)>=z.t,'plane convex generator');}out.planeBlocks++;}
   C.forEach(z=>pick(z.v));chosen.push({B,C});
  }
  for(const {n,O} of orders){for(const {B,C} of chosen)if(B.some(z=>dot(n,z.a)<0n)){assert(C.some(z=>dot(n,z.a)<0n),'cone hit');out.hemisphereBlockChecks++;}
   for(const v of nodes){if(v.mass<k)continue;let M=0,hit=false;for(let x of O[v.id]){if(net.has(x)){hit=true;break;}M+=leaves[x].mass;if(M>=k)break;}assert(hit,'heavy prefix missed');out.heavyPrefixChecks++;}
  }
  if(net.size<leaves.length)out.nontrivialNets++;out.trees.push({name,mode,N,leaves:leaves.length,k,net:net.size,directions:orders.length,blocks:blocks.length});
 }
}
function comb(n,weighted){let v=weighted?2:1;for(let i=1;i<n;i++)v=[weighted?1+i%5:1,v];return v;}
function branch(n,depth=0){if(n===1)return 1+ri(4);let k=n>=3?3:2,p=Math.max(1,Math.floor(n/(depth%2?4:2)));if(n-p<k-1)p=n-(k-1);return k===2?[branch(p,depth+1),branch(n-p,depth+1)]:[branch(p,depth+1),branch(1,depth+1),branch(n-p-1,depth+1)];}
run('unit comb',comb(320,false),'moment',[.25,.5,.75,.95]);run('two-plane weighted comb',comb(320,true),'plane2',[.25,.5,.75,.95]);run('weighted branching',branch(240),'moment',[.15,.35,.65,.9]);run('two-plane branching',branch(240),'plane2',[.15,.35,.65,.9]);
console.log(JSON.stringify(out,null,2));