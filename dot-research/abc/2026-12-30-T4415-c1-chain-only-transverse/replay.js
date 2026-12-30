'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')};
let seed=711231,ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),sm=(a,t)=>a.map(x=>x*t),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
const T=1n<<50n,K=20n,L=4n*K,lambdaNum=4n*K;
assert(100n*3n*L**3n*lambdaNum<=T,'singular lower bound');
const out={stocks:[],directionTriples:0,containers:0,separations:0,queries:0,powers:0,angleChecks:0,partialBranchQueries:0,twoPartialBranchPatchQueries:0,maxDepthWidth:0,maxPatchBranches:0,maxFullMassRatio:0,fullMassChecks:0,rootCosphericalQueries:0,physicalTransferQueries:0,goodCrossLeafComparisons:0,badNodes:0,maxBadNodes:0,maxRelevantBadNodes:0,maxBadChain:0,repeatedIncomparableChordPairs:0,prefixPieces:0,maxPrefixPieces:0,actualPrefixLabels:0,unbalancedWitnessCases:0};
function bank(b,h,co,forced=false){
 let dict=[],nodes=[],leaves=[],shared=[];
 function offsets(k,isRoot,path){
  const d=path.length;if(shared[d])return shared[d];
  for(let it=0;;it++){
   assert(it<200000,'direction rejection');
   let x=(isRoot&&co)?[[5n,0n,0n],[0n,5n,0n],[0n,0n,5n],[-3n,4n,0n],[0n,-3n,4n]]:Array.from({length:k},()=>Array.from({length:3},()=>BigInt(ri(41)-20)));
   if(forced){
     if(path===''){x[0]=[0n,0n,0n];if(new Set(x.map(a=>a[2].toString())).size!==k)continue;}
     if(path==='0'){x[0]=[1n,0n,0n];x[1]=[-1n,0n,0n];}
     if(path==='00'){x[0]=[0n,1n,0n];x[1]=[0n,-1n,0n];}
     if(path.length===3&&!(x.some(a=>a[2]<0n)&&x.some(a=>a[2]>0n)))continue;
   }
   let ch=[];for(let i=0;i<k;i++)for(let j=0;j<i;j++)ch.push(sub(x[i],x[j]));
   if(ch.some(y=>norm(y)===0n||norm(y)>L*L))continue;
   let good=true;
   for(let i=0;i<dict.length;i++)for(let j=0;j<i;j++)for(const a of dict[i])for(const b of dict[j])for(const c of ch)if(!det(a,b,c))good=false;
   if(forced&&path==='0')for(const a of dict[0])for(const b of ch)if(!det(a,b,[0n,1n,0n]))good=false;
   if(!good){if(isRoot&&co)throw Error('root rejection');continue;}
   dict.push(ch);shared[d]=x;return x;
  }
 }
 function build(c,d,par,path){
  let v={c,d,par,children:[],id:nodes.length,ls:[],mass:0,sigma:T**BigInt(h-d)};nodes.push(v);
  if(d===h){v.label=leaves.length;leaves.push(v);v.ls=[v.label];v.mass=1+ri(3);return v;}
  const k=d===0?b:3;
  const O=offsets(k,d===0,path);for(let i=0;i<O.length;i++){const a=O[i];let w=build(add(c,sm(a,v.sigma)),d+1,v,path+i);v.children.push(w);v.mass+=w.mass;v.ls.push(...w.ls);}
  return v;
 }
 const root=build([0n,0n,0n],0,null,'');
 for(let i=0;i<dict.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(const a of dict[i])for(const b of dict[j])for(const c of dict[k]){assert(det(a,b,c)!==0n);out.directionTriples++;}
 function audit(v){if(!v.children.length)return;
  for(let i=0;i<v.children.length;i++){
   let w=v.children[i],delta=lambdaNum*v.sigma/T;
   function descend(z){assert(norm(sub(z.c,w.c))<=delta*delta,'container');out.containers++;z.children.forEach(descend);}
   descend(w);
   for(let j=0;j<i;j++){assert(norm(sub(w.c,v.children[j].c))>=v.sigma*v.sigma,'separation');out.separations++;}
   assert(w.mass*3*v.children.length>=v.mass,'weight balance');
   audit(w);
  }
 }
 audit(root);
 for(let i=0;i<nodes.length;i++)for(let j=0;j<i;j++){let a=nodes[i],b=nodes[j];if(a.d!==b.d||!a.children.length||!b.children.length)continue;let u=sub(a.children[0].c,a.children[1].c),v=sub(b.children[0].c,b.children[1].c);assert(!norm(cross(u,v)),'shared direction across incomparable nodes');out.repeatedIncomparableChordPairs++;}
 if(co){for(const w of root.children)assert(norm(w.c)===25n*root.sigma**2n);}
 function query(c,R2,closed,kind){
  if(R2<0n)return;out.queries++;if(kind==='cosphere')out.rootCosphericalQueries++;
  let marks=leaves.map(w=>{out.powers++;let D=norm(sub(c,w.c));return closed?D<=R2:D<R2;});
  function count(v){if(!v.children.length){v.hits=marks[v.label]?1:0;v.hitMass=v.hits*v.mass;v.state=v.hits?'F':'E';return;}
   v.hits=0;v.hitMass=0;for(const w of v.children){count(w);v.hits+=w.hits;v.hitMass+=w.hitMass;}v.state=!v.hits?'E':v.hits===v.ls.length?'F':'P';
  }count(root);
  let width=Array(h+1).fill(0),maxFull=0,maxFullW=0;
  function scan(v){if(v.state==='F'){maxFull=Math.max(maxFull,v.ls.length);maxFullW=Math.max(maxFullW,v.mass);return;}
   if(v.state==='P'){width[v.d]++;v.children.forEach(scan);}
  }scan(root);
  const q=b*b*b;for(let w of width)assert(w<=q,'width');
  out.maxDepthWidth=Math.max(out.maxDepthWidth,...width);
  if(root.hits){assert(maxFull>0&&root.hits<=3*b*(q+1)*maxFull);assert(root.hitMass<=3*b*(q+1)*maxFullW);out.fullMassChecks++;out.maxFullMassRatio=Math.max(out.maxFullMassRatio,root.hitMass/maxFullW);}
  let v=root;while(v.state==='P'&&64n*R2<v.sigma*v.sigma){let ch=v.children.filter(w=>w.hits);assert(ch.length<=1,'unique small radius');v=ch[0];}
  const doTransfer=(out.queries%31===0||kind==='forced'||kind==='cosphere'||kind==='leaf');
  if(doTransfer){
   out.physicalTransferQueries++;
   let used=new Set(),pieces=0;
   const addPiece=(start,ord,count)=>{if(!count)return;pieces++;out.prefixPieces++;out.actualPrefixLabels+=count;assert(count<=ord.length);for(let i=0;i<count;i++){let x=ord[i];assert(marks[x]&&!used.has(x),'physical piece actual/disjoint');used.add(x);}};
   const full=(w)=>addPiece(w,w.ls,w.ls.length);
   if(v.state==='F')full(v);
   else if(v.state==='P'){
    for(const w of v.children){
     if(w.state==='F'){full(w);continue;}
     if(w.state!=='P')continue;
     const n0=sub(w.c,c), bad=new Set(),chords=[];
     function dictZ(z){for(let i=0;i<z.children.length;i++)for(let j=0;j<i;j++){let u=sub(z.children[i].c,z.children[j].c);chords.push(u);if(dot(n0,u)**2n*T*T<=(20n*lambdaNum)**2n*norm(n0)*norm(u))bad.add(z.id);}z.children.forEach(dictZ);}
     dictZ(w);let relevant=0;function auditBad(z,count){count+=bad.has(z.id)?1:0;assert(count<=2,'chain-only bad count');out.maxBadChain=Math.max(out.maxBadChain,count);if(z.state==='P'&&bad.has(z.id))relevant++;z.children.forEach(a=>auditBad(a,count));}auditBad(w,0);assert(relevant<=1+b,'relevant bad forest');out.maxRelevantBadNodes=Math.max(out.maxRelevantBadNodes,relevant);out.badNodes+=bad.size;out.maxBadNodes=Math.max(out.maxBadNodes,bad.size);
     let g;for(let it=0;;it++){assert(it<10000,'generic perturb');g=[BigInt(ri(201)-100),BigInt(ri(201)-100),BigInt(ri(201)-100)];if(chords.every(u=>dot(n0,u)!==0n||dot(g,u)!==0n))break;}
     let M=1n;for(let u of chords){let x=dot(g,u);if(x<0n)x=-x;if(x+1n>M)M=x+1n;}
     let n=add(sm(n0,M),g);
     assert(chords.every(u=>dot(n,u)!==0n&&(!dot(n0,u)||((dot(n,u)>0n)===(dot(n0,u)>0n)))),'perturb strict');
     const order=z=>!z.children.length?[z.label]:z.children.slice().sort((a,b)=>dot(n,sub(a.c,b.c))<0n?-1:1).flatMap(order);
     function verifyGood(z){
      if(z.state==='P'&&!bad.has(z.id)){
       for(let i=0;i<z.children.length;i++)for(let j=0;j<i;j++){
        const a=z.children[i],b=z.children[j],sgn=dot(n,sub(a.c,b.c))>0n;
        for(let p of a.ls)for(let q of b.ls){let diff=norm(sub(leaves[p].c,c))-norm(sub(leaves[q].c,c));assert(diff!==0n&&((diff>0n)===sgn),'good cross child power order');out.goodCrossLeafComparisons++;}
       }
      }
      z.children.forEach(verifyGood);
     }verifyGood(w);
     function splitPiece(start,z){
      const ord=order(start);
      if(bad.has(z.id)){
       const first=ord.findIndex(x=>z.ls.includes(x));assert(first>=0);addPiece(start,ord,first);
       for(let a of z.children){if(a.state==='F')addPiece(a,order(a),a.ls.length);else if(a.state==='P')splitPiece(a,a);}
       return;
      }
      const ch=z.children.filter(a=>a.state==='P');assert(ch.length<=1,'good unique partial');
      if(ch.length){splitPiece(start,ch[0]);return;}
      let count=ord.filter(x=>marks[x]).length;addPiece(start,ord,count);
     }
     splitPiece(w,w);
    }
   }
   assert(used.size===root.hits,'actual decomposition exhaustive');assert(pieces<=b*(1+b*(1+b)),'piece count');out.maxPrefixPieces=Math.max(out.maxPrefixPieces,pieces);
  }
  if(v.state==='P'){
   let any=false,two=false;
   for(let w of v.children.filter(x=>x.state==='P')){
    let n0=sub(w.c,c);assert(norm(n0)>0n,'normal');
    let br=0;
    function patch(z,dep=0){if(z.state!=='P')return;let ch=z.children.filter(x=>x.state==='P');if(ch.length>=2){br++;dep++;assert(dep<=2,'branch chain');let u=sub(ch[0].c,ch[1].c);assert(dot(n0,u)**2n*T*T <= (20n*lambdaNum)**2n*norm(n0)*norm(u),'normal angle');out.angleChecks++;}
     ch.forEach(a=>patch(a,dep));
    }
    patch(w);assert(br<=1+b,'patch branches');out.maxPatchBranches=Math.max(out.maxPatchBranches,br);if(br)any=true;if(br>=2)two=true;
   }
   if(any)out.partialBranchQueries++;if(two)out.twoPartialBranchPatchQueries++;
  }
 }
 if(forced){const r=1000000n*T**10n;const old=out.twoPartialBranchPatchQueries;query([0n,0n,-r],r*r,false,'forced');assert(out.twoPartialBranchPatchQueries===old+1&&out.maxPatchBranches>=3,'forced three branches along two-deep chains');}
 for(const v of nodes.filter(v=>v.children.length)){
  for(let i=0;i<v.children.length;i++)for(let j=0;j<i;j++){
   const a=v.children[i].c,bp=v.children[j].c,u=sub(a,bp),m=sm(add(a,bp),1n).map(x=>x/2n);
   assert(norm(sub(m,a))===norm(sub(m,bp)),'exact bisector');
   for(let axis=0;axis<3;axis++){
    let e=[0n,0n,0n];e[axis]=1n;let w=cross(u,e);if(!norm(w))continue;
    for(const f of [-17n,-1n,0n,1n,19n]){
     let c=add(m,sm(w,f)),R2=norm(sub(c,a));assert(norm(sub(c,bp))===R2);
     const step=v.sigma/T;let bump=step*(v.sigma+norm(w)/v.sigma+1n);
     for(const r of [R2-bump,R2,R2+bump]){query(c,r,false,'pair');query(c,r,true,'pair');}
    }
   }
  }
 }
 if(co){let R2=25n*root.sigma**2n;for(const d of [-1n,0n,1n])for(const closed of [false,true])query(root.c,R2+d,closed,'cosphere');}
 for(let i=0;i<100;i++){let p=leaves[ri(leaves.length)].c,q=leaves[ri(leaves.length)].c;query(p,norm(sub(p,q)),Boolean(i%2),'leaf');}
 out.stocks.push({b,h,co,forced,sites:leaves.length,internal:dict.length,nodes:nodes.length});
}
bank(3,4,false,true);bank(5,3,true);
console.log(JSON.stringify(out,null,2));
