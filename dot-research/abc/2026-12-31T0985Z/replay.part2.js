  if(this.testCoverMasks?.length)Kmask=this.testCoverMasks[0];
  else if(this.n<=12){let best=this.n+1;for(let q=0;q<1<<this.n;q++){let k=indices(BigInt(q),this.n).length;if(k<best&&this.fullH.every(([a,b])=>q>>a&1||q>>b&1)){best=k;Kmask=BigInt(q);}}}
  assert(this.fullH.every(([a,b])=>Kmask>>BigInt(a)&1n||Kmask>>BigInt(b)&1n));
  const Klist=indices(Kmask,this.n),newOld=Array.from({length:this.n},(_,i)=>nt+i);
  const AA=A.map(x=>x.slice());for(let i=0;i<2*Klist.length;i++)AA.push([]);
  for(let j=0;j<Klist.length;j++){let i=Klist[j],p=nt+this.n+j;newOld[i]=p;AA[2*p].push(2*(nt+i));AA[2*(nt+i)+1].push(2*p+1);}
  let HH=[];for(let i=0;i<this.n;i++){let R=this.reach(AA,2*newOld[i]);assert(!R.has(2*newOld[i]+1));for(let j=i+1;j<this.n;j++)if(R.has(2*newOld[j]+1))HH.push([i,j]);}
  assert.deepEqual(HH,this.fullH);stats.fullCopyReachChecks++;stats.selectiveCopies+=Klist.length;stats.selectiveCoverChecks++;
  // Transfer each selected actual old fan onto a new positive copy pole.
  // The auxiliary boundary arcs stay at the actual old root.
  for(let [u,v] of oldMap){if(!(Kmask>>BigInt(this.V[u].old)&1n))continue;
   const fan=Vnew[v].rot.filter(e=>!auxNew.has(e)),boundary=Vnew[v].rot.filter(e=>auxNew.has(e));
   let orderFan=fan;
   if(boundary.length){assert.equal(boundary.length,2);let R=Vnew[v].rot,starter=R.findIndex((e,i)=>auxNew.has(e)&&!auxNew.has(R[(i+1)%R.length]));
    if(starter>=0){orderFan=[];for(let k=1;k<R.length;k++){let e=R[(starter+k)%R.length];if(auxNew.has(e))break;orderFan.push(e);}assert.equal(orderFan.length,fan.length);}
   }
   const neg=node(-1),pos=node(-1);
   for(let e of fan){let x=Enew[e];if(x.u===v)x.u=pos;else {assert.equal(x.v,v);x.v=pos;}}
   const contact=add(v,0,neg,1),match=add(neg,1,pos,0,true);
   Vnew[neg].rot=[contact,match];Vnew[pos].rot=[match,...orderFan];
   if(boundary.length){let R=Vnew[v].rot;let out=R.find(e=>auxNew.has(e)&&this.E[[...edgeMap.keys()].find(k=>edgeMap.get(k)===e)].u===u);
    if(out===undefined)out=boundary[0];let inc=boundary.find(e=>e!==out);Vnew[v].rot=[out,contact,inc];
   }else Vnew[v].rot=[contact];
  }
  // No non-aux direct old edge now remains, and every whole rotation is plane.
  for(let i=0;i<Enew.length;i++)if(!auxNew.has(i)){let e=Enew[i];assert(Vnew[e.u].old<0||Vnew[e.v].old<0);}
  const VV=new Set(),FD=new Set();for(let i=0;i<Vnew.length;i++)if(!VV.has(i)){
   let Q=[i];VV.add(i);function oth(u,e){return Enew[e].u===u?Enew[e].v:Enew[e].u;}
   for(let u of Q)for(let e of Vnew[u].rot){let v=oth(u,e);if(!VV.has(v)){VV.add(v);Q.push(v);}}
   let ec=Q.reduce((s,u)=>s+Vnew[u].rot.length,0)/2,fc=ec===0?1:0;
   for(let a of Q)for(let b of Vnew[a].rot){if(FD.has(a+'/'+b))continue;fc++;let u=a,e=b;do{assert(!FD.has(u+'/'+e));FD.add(u+'/'+e);let v=oth(u,e),R=Vnew[v].rot,j=R.indexOf(e);assert(j>=0);[u,e]=[v,R[(j+1)%R.length]];}while(u!==a||e!==b);}
   assert.equal(Q.length-ec+fc,2);stats.fullCopyRotationChecks++;
  }
  if(this.boundary){let u0=oldMap.get(this.boundStart[0]),e0=edgeMap.get(this.boundStart[1]),u=u0,e=e0,S=new Set();do{assert(auxNew.has(e));assert(!S.has(u+'/'+e));S.add(u+'/'+e);let v=Enew[e].u===u?Enew[e].v:Enew[e].u,R=Vnew[v].rot,j=R.indexOf(e);[u,e]=[v,R[(j+1)%R.length]];}while(u!==u0||e!==e0);assert.equal(S.size,2*this.n);stats.fullCopyBoundaryChecks++;}
  return {core:totalPaid,temporary:totalH};
 }
}
function run(t,n,P,E,boundary,label){
 plane(P,E);const N=new Net(t,n,P,E,boundary),I=N.info();if(I.bad.length)return null;
 stats.stocks++;stats.initialPairs+=t;stats.oldDemands+=I.H.length;if(I.H.length)stats.productiveStocks++;
 N.productive(I.H);N.reduce(I.H);const r=N.count();return {label,t,n,m:I.H.length,...r};
}
const rows=[];
function twoSidedPair(){
 const t=2,P=[[0,20],[0,40],[0,-20],[0,-40],[-100,0],[100,0],[-30,100],[30,100],[-30,-100],[30,-100]],E=[[0,1],[2,3],[0,4],[0,5],[2,4],[2,5],[1,6],[1,7],[3,8],[3,9]];
 return run(t,6,P,E,{order:[4-4,8-4,9-4,5-4,7-4,6-4],outward:i=>i===0?[-1,0]:i===1?[1,0]:i<4?[0,1]:[0,-1]},'two-sided-common-pair');
}
rows.push(twoSidedPair());

function triple(a,b,c){const t=3,P=[[0,20],[0,40],[-20,-10],[-40,-20],[20,-10],[40,-20]],E=[[0,1],[2,3],[4,5],[0,2],[2,4],[0,4]];
 for(let i=0;i<a;i++){P.push([i*2-a+1,100]);E.push([1,P.length-1]);}
 for(let i=0;i<b;i++){P.push([-100,-30-i*2]);E.push([3,P.length-1]);}
 for(let i=0;i<c;i++){P.push([100,-30-i*2]);E.push([5,P.length-1]);}
 const n=a+b+c,order=[...Array.from({length:a},(_,i)=>a-1-i),...Array.from({length:b},(_,i)=>a+i),...Array.from({length:c},(_,i)=>a+b+c-1-i)];
 return run(t,n,P,E,{order,outward:i=>i<a?[0,1]:i<a+b?[-1,0]:[1,0]},'selector-triangle');
}
for(let a=2;a<=5;a++)rows.push(triple(a,a+1,a+2));
function freeClique(t){
 const k=t-1,P=[],E=[];for(let i=0;i<2*k;i++)P.push([100*i,0]);for(let i=0;i<k;i++){E.push([2*i,2*i+1]);if(i+1<k)E.push([2*i+1,2*i+2]);}
 P.push([-200,200],[-200,-200]);E.push([2*k,2*k+1]);
 for(let side of [1,-1])for(let i=0;i<t;i++){
  let x=i===0?-50:i===t-1?200*k-50:200*i-50;P.push([x,side*100]);let p=P.length-1;
  if(i===0)E.push([0,p]);else if(i===t-1)E.push([2*k-1,p]);else E.push([2*i-1,p],[2*i,p]);E.push([2*k+(side===1?0:1),p]);
 }
 return run(t,2*t,P,E,null,'free-extremal-clique');
}
for(let t=2;t<=10;t++)rows.push(freeClique(t));

function equalityRing(t,n){
 const R=100000,P=[],E=[];for(let i=0;i<2*t;i++)P.push([Math.round(R*Math.cos(2*Math.PI*i/(2*t))),Math.round(R*Math.sin(2*Math.PI*i/(2*t)))]);
 for(let q=0;q<t;q++){E.push([2*q,2*q+1]);E.push([2*q+1,2*((q+1)%t)]);}
 for(let i=0;i<n;i++){let p=2*Math.floor(i*t/n)+(i%2);P.push([2*P[p][0],2*P[p][1]]);E.push([p,2*t+i]);}
 return run(t,n,P,E,{order:Array.from({length:n},(_,i)=>i),outward:i=>P[2*t+i]},'alternating-equality-ring');
}
for(let t of [6,12,30,80])rows.push(equalityRing(t,6));rows.push(equalityRing(8,4));
function redundantTriangle(){
 const t=3,P=[[-50,0],[-30,0],[-5,-30],[5,-30],[30,0],[50,0]],E=[[0,1],[2,3],[4,5],[1,2],[3,4],[1,4]];
 // CCW boundary sequence: left-top, left-bottom, bottom-left, bottom-right,
 // right-bottom, right-top, top-right, top-left.
 const O=[[-100,10],[-100,-10],[-10,-100],[10,-100],[100,-10],[100,10],[30,100],[-30,100]],W=[0,0,2,3,5,5,4,1];
 for(let i=0;i<O.length;i++){P.push(O[i]);E.push([W[i],2*t+i]);}
 const n=O.length,outs=[[-1,0],[-1,0],[0,-1],[0,-1],[1,0],[1,0],[0,1],[0,1]];
 return run(t,n,P,E,{order:Array.from({length:n},(_,i)=>i),outward:i=>outs[i]},'two-break-redundant-triangle');
}
rows.push(redundantTriangle());
function grid(k){
 const t=k*k,P=[],E=[];function q(x,y){return y*k+x;}
 for(let y=0;y<k;y++)for(let x=0;x<k;x++){P.push([100*x-10,100*y-10],[100*x+10,100*y+10]);E.push([2*q(x,y),2*q(x,y)+1]);}
 for(let y=0;y<k;y++)for(let x=0;x<k;x++){
  if(x+1<k)E.push([2*q(x,y)+1,2*q(x+1,y)]);
  if(y+1<k)E.push([2*q(x,y)+1,2*q(x,y+1)]);
 }
 const O=[],W=[],out=[];
 for(let y=k-1;y>=0;y--){O.push([-80,100*y]);W.push(2*q(0,y));out.push([-1,0]);}
 for(let x=0;x<k;x++){O.push([100*x,-80]);W.push(2*q(x,0));out.push([0,-1]);}
 for(let y=0;y<k;y++){O.push([100*(k-1)+80,100*y]);W.push(2*q(k-1,y)+1);out.push([1,0]);}
 for(let x=k-1;x>=0;x--){O.push([100*x,100*(k-1)+80]);W.push(2*q(x,k-1)+1);out.push([0,1]);}
 for(let i=0;i<O.length;i++){P.push(O[i]);E.push([W[i],2*t+i]);}
 return run(t,O.length,P,E,{order:Array.from({length:O.length},(_,i)=>i),outward:i=>out[i]},'planar-nonstar-grid');
}
for(let k=2;k<=8;k++)rows.push(grid(k));
function subdividedChain(t){
 const P=[],E=[];for(let j=0;j<2*t;j++)P.push([100*j,0]);for(let q=0;q<t;q++){E.push([2*q,2*q+1]);if(q+1<t)E.push([2*q+1,2*q+2]);}
 // Two old leaves at either endpoint make every chain coordinate nonstar,
 // with the same predecessor and successor sets until equal-A/B contraction.
 P.push([-100,100],[-100,-100],[200*t,100],[200*t,-100]);
 E.push([0,2*t],[0,2*t+1],[2*t-1,2*t+2],[2*t-1,2*t+3]);
 return run(t,4,P,E,{order:[0,1,3,2],outward:i=>i<2?[-1,0]:[1,0]},'long-equal-bank-chain');
}
for(let t of [2,5,20,60])rows.push(subdividedChain(t));

const oct=[[-1000,-500],[-500,-1000],[500,-1000],[1000,-500],[1000,500],[500,1000],[-500,1000],[-1000,500]];
for(let rep=0;rep<500;rep++){
 const t=1+rand(8),P0=[...oct],M=[];let good=true;
 for(let q=0;q<t;q++){let ok=false;for(let k=0;k<100;k++){let a=[rand(1199)-599,rand(1199)-599],b=[rand(1199)-599,rand(1199)-599];if(a[0]===b[0]&&a[1]===b[1]||P0.some(p=>p[0]===a[0]&&p[1]===a[1]||p[0]===b[0]&&p[1]===b[1]))continue;const e=[P0.length,P0.length+1],S=[...P0,a,b];if(!canAdd(S,M,e)||M.some(([u,v])=>on(S[u],S[v],a)||on(S[u],S[v],b)))continue;P0.push(a,b);M.push(e);ok=true;break;}if(!ok){good=false;break;}}
 if(!good)continue;const P=[...P0.slice(8),...oct],E=M.map(e=>e.map(x=>x-8)),cand=[];for(let p=0;p<2*t;p++){for(let q=p+1;q<2*t;q++)if((p>>1)!==(q>>1))cand.push([p,q]);for(let i=0;i<8;i++)cand.push([p,2*t+i]);}
 for(let e of shuffle(cand))if(rand(100)<70&&canAdd(P,E,e))E.push(e);
 // Keep only feasible individual words by direct Boolean evaluation.
 const states=[];for(let s=0;s<1<<t;s++)if(E.every(([u,v])=>u>=2*t||v>=2*t||(u>>1)===(v>>1)||((s>>(u>>1))&1)!==u%2||((s>>(v>>1))&1)!==v%2))states.push(s);
 const keep=Array.from({length:8},(_,i)=>i).filter(i=>states.some(s=>E.every(([u,v])=>v!==2*t+i&&u!==2*t+i||((s>>((u===2*t+i?v:u)>>1))&1)!==(u===2*t+i?v:u)%2)));
 if(keep.length<2)continue;const rename=x=>x<2*t?x:2*t+keep.indexOf(x-2*t),EE=E.filter(e=>e.every(x=>x<2*t||keep.includes(x-2*t))).map(e=>e.map(rename)),PP=[...P.slice(0,2*t),...keep.map(i=>P[2*t+i])];
 run(t,keep.length,PP,EE,{order:keep.map((_,i)=>i),outward:i=>PP[2*t+i]},'random');
}

function runRotation(n,t,W,rot,Knew,label){
 const N=Object.create(Net.prototype);N.n=n;N.t=t;N.V=rot.map((_,i)=>({old:i<n?i:-1,active:true,rot:[]}));N.P=[];N.E=[];
 const ph=l=>l<2*n?l>>1:l-n,key=(a,b)=>a<b?a+','+b:b+','+a,idx=new Map;
 for(let i=0;i<t;i++){let a=n+2*i,b=a+1;idx.set(key(a,b),N.E.length);N.E.push({u:a,v:b,su:0,sv:1,active:true,match:true,aux:false});}
 for(let[u,v] of W){let a=ph(u),b=ph(v);assert(!idx.has(key(a,b)));idx.set(key(a,b),N.E.length);N.E.push({u:a,v:b,su:u&1,sv:v&1,active:true,match:false,aux:false});}
 for(let i=0;i<rot.length;i++)N.V[i].rot=rot[i].map(j=>{assert(idx.has(key(i,j)));return idx.get(key(i,j));});
 const out=[],inc=[];for(let i=0;i<n;i++){let a=i,b=(i+1)%n,d=N.V.length;N.V.push({old:-2,active:true,rot:[]});let f=N.E.length;N.E.push({u:a,v:d,su:0,sv:0,active:true,aux:true},{u:d,v:b,su:0,sv:0,active:true,aux:true});out[a]=f;inc[b]=f+1;N.V[d].rot=[f,f+1];}
 for(let i=0;i<n;i++)N.V[i].rot=[out[i],...N.V[i].rot,inc[i]];
 N.boundary={order:Array.from({length:n},(_,i)=>i)};N.boundStart=[0,out[0]];
 N.testCoverMasks=[Knew.reduce((a,b)=>a|1n<<BigInt(b),0n)];
 for(let i=0;i<t;i++)N.contract(i,n+2*i,0,'matchedContractions');N.clean();
 let I=N.info();assert(!I.bad.length);stats.stocks++;stats.initialPairs+=t;stats.oldDemands+=I.H.length;if(I.H.length)stats.productiveStocks++;
 N.productive(I.H);N.reduce(I.H);const r=N.count();return{label,t,n,m:I.H.length,...r};
}

const outerRows=rows;
{
'use strict';
const assert=require('node:assert/strict');
let stats={stocks:0,paid:0,oldLabels:0,axisPairChecks:0,alternatingMeetings:0,oldNeighborhoodChecks:0,dataDemandEdges:0,reachabilityPairs:0,physicalStocks:0,physicalSegmentPairs:0,frameStocks:0,frameLabels:0,frameSegmentPairs:0,frameIndependentSwitchChecks:0,frameAxialSwitchChecks:0};
function ori(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function on(a,b,p){return ori(a,b,p)===0&&Math.min(a[0],b[0])<=p[0]&&p[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=p[1]&&p[1]<=Math.max(a[1],b[1]);}
function cross(P,e,f){let [a,b]=e,[c,d]=f;if(e.some(x=>f.includes(x))){let u=e.find(x=>f.includes(x)),v=e.find(x=>x!==u),w=f.find(x=>x!==u);return v===w||on(P[u],P[v],P[w])||on(P[u],P[w],P[v]);}let o=[ori(P[a],P[b],P[c]),ori(P[a],P[b],P[d]),ori(P[c],P[d],P[a]),ori(P[c],P[d],P[b])];return o[0]*o[1]<0&&o[2]*o[3]<0||on(P[a],P[b],P[c])||on(P[a],P[b],P[d])||on(P[c],P[d],P[a])||on(P[c],P[d],P[b]);}
function checkPlane(P,E,frame=false){for(let i=0;i<E.length;i++){for(let j=0;j<i;j++){if(frame)stats.frameSegmentPairs++;else stats.physicalSegmentPairs++;assert(!cross(P,E[i],E[j]));}for(let k=0;k<P.length;k++)if(!E[i].includes(k))assert(!on(P[E[i][0]],P[E[i][1]],P[k]));}}
function cycleOrder(P,C){function vcmp(a,b){const half=x=>x[1]>0||x[1]===0&&x[0]>=0?0:1;return (half(a)-half(b))||-Math.sign(a[0]*b[1]-a[1]*b[0]);}return Array.from({length:P.length},(_,i)=>i).sort((i,j)=>vcmp([P[i][0]-C[0],P[i][1]-C[1]],[P[j][0]-C[0],P[j][1]-C[1]]));}
function alt(a,b,c,d){if(a>b)[a,b]=[b,a];return new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b));}
function stock(m,s,t,physical,frame){
 const P=[],E=[],Q=new Map(),K=[],old=[],color=[],srcAttach=[],snkAttach=[];
 function cell(i,j){return Q.get(i+','+j);}
 for(let i=1;i<=m;i++)for(let j=1;j<=m;j++)if(i+j>=s+2&&i+j<=2*m-t){
  let k=K.length;Q.set(i+','+j,k);K.push([i,j]);P.push([10*j-1,10*i-1],[10*j+1,10*i+1]);E.push([2*k,2*k+1]);
 }
 const p=K.length,n=4*m-s-t;assert.equal(p,m*m-s*(s+1)/2-t*(t+1)/2);
 const A=K.map(()=>[]);for(let [i,j] of K){let q=cell(i,j);for(let [a,b] of [[i+1,j],[i,j+1]]){let z=cell(a,b);if(z!==undefined){A[q].push(z);E.push([2*q+1,2*z]);}}}
 function port(i,j,c){const k=old.length;old.push([10*j,10*i]);color.push(c);srcAttach.push([]);snkAttach.push([]);P.push(old[k]);return k;}
 function attach(k,i,j){let q=cell(i,j);assert(q!==undefined);if(color[k]===0){srcAttach[k].push(q);E.push([2*q,2*p+k]);}else{snkAttach[k].push(q);E.push([2*q+1,2*p+k]);}}
 const L=[],T=[],R=[],B=[];
 for(let i=1;i<=m;i++){
  if(i>s){L[i]=port(i,0,0);attach(L[i],i,1);}
  else {let j=s+1-i,x=port(i,j,0);L[i]=T[j]=x;attach(x,i,j+1);attach(x,i+1,j);}
 }
 for(let j=s+1;j<=m;j++){T[j]=port(0,j,0);attach(T[j],1,j);}
 for(let i=1;i<=m;i++){
  if(i<=m-t){R[i]=port(i,m+1,1);attach(R[i],i,m);}
  else{let j=2*m-t+1-i,x=port(i,j,1);R[i]=B[j]=x;attach(x,i,j-1);attach(x,i-1,j);}
 }
 for(let j=1;j<=m-t;j++){B[j]=port(m+1,j,1);attach(B[j],m,j);}
 assert.equal(old.length,n);assert.equal(new Set(old.map(e=>e.join())).size,n);
 // Exact source-sink reachability; also independently compute dominance edges
 // in the clipped integer band (all comparable old pairs should be reachable).
 const H=Array.from({length:n},()=>Array(n).fill(false));
 for(let a=0;a<n;a++)if(color[a]===0){
  let seen=new Set(srcAttach[a]),Q=[...seen];for(let u of Q)for(let v of A[u])if(!seen.has(v)){seen.add(v);Q.push(v);}
  for(let b=0;b<n;b++)if(color[b]===1){
   let hit=snkAttach[b].some(v=>seen.has(v));
   assert.equal(hit,old[a][0]<=old[b][0]&&old[a][1]<=old[b][1]);stats.reachabilityPairs++;
   if(hit){H[a][b]=H[b][a]=true;stats.dataDemandEdges++;}
  }
 }
 const neigh=H.map(r=>r.map(Number).join(''));assert(new Set(neigh).size<=n);stats.oldNeighborhoodChecks+=n;
 for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++){assert(H[L[i]][R[i]]&&H[L[j]][R[j]]&&!H[L[j]][R[i]]);assert(H[T[i]][B[i]]&&H[T[j]][B[j]]&&!H[T[j]][B[i]]);}
 const order=cycleOrder(old,[5*(m+1),5*(m+1)]),rank=[];order.forEach((v,i)=>rank[v]=i);
 for(let i=1;i<=m;i++)for(let j=1;j<=m;j++){const c=alt(rank[L[i]],rank[R[i]],rank[T[j]],rank[B[j]]);assert.equal(c,cell(i,j)!==undefined);stats.axisPairChecks++;if(c)stats.alternatingMeetings++;}
 stats.stocks++;stats.paid+=p;stats.oldLabels+=n;
 if(physical){stats.physicalStocks++;checkPlane(P,E);
  // Every data grid hidden pole lies strictly inside the convex polygon of
  // the actual old ports (including its uncut top-right/bottom-left sides).
  for(let q=0;q<2*p;q++)for(let i=0;i<n;i++){let a=old[order[i]],b=old[order[(i+1)%n]];assert(ori(a,b,P[q])>0);}
 }
 let fr=null;
 if(frame){
  assert(physical);stats.frameStocks++;
  // Inner rim plus radial outer prism, with old labels on every subdivision
  // vertex. The old polygon is convex and all grid poles were checked inside.
  const PP=P.map(([x,y])=>[30*x,30*y]),oldFrame=old.map((_,i)=>2*p+i),Fcol=color.slice(),Fedge=[];
  const center=[5*(m+1),5*(m+1)],out=[];
  for(let i=0;i<n;i++){let [x,y]=old[i];out[i]=Fcol.length;Fcol.push(0);PP.push([30*(2*x-center[0]),30*(2*y-center[1])]);}
  function subdiv(a,b){
   let len=Fcol[a]===Fcol[b]?6:5,pa=PP[2*p+a],pb=PP[2*p+b],last=a;
   for(let k=1;k<len;k++){let x=Fcol.length;Fcol.push(Fcol[a]^(k&1));PP.push([pa[0]+(pb[0]-pa[0])*k/len,pa[1]+(pb[1]-pa[1])*k/len]);assert(PP[PP.length-1].every(Number.isInteger));Fedge.push([last,x]);last=x;}
   assert.notEqual(Fcol[last],Fcol[b]);Fedge.push([last,b]);
  }
  for(let i=0;i<n;i++){let a=order[i],b=order[(i+1)%n];subdiv(a,b);subdiv(out[a],out[b]);subdiv(a,out[a]);}
  const FF=E.concat(Fedge.map(e=>e.map(u=>2*p+u)));checkPlane(PP,FF,true);
  const NN=Fcol.length,full=Array.from({length:NN},()=>Array(NN).fill(false));for(let a=0;a<n;a++)for(let b=0;b<n;b++)full[a][b]=H[a][b];
  for(let [a,b] of Fedge){assert.notEqual(Fcol[a],Fcol[b]);full[a][b]=full[b][a]=true;}
  function normal(e){return Fcol[e[0]]===0?e:[e[1],e[0]];}
  for(let i=0;i<Fedge.length;i++)for(let j=0;j<i;j++){
   let [a,b]=normal(Fedge[i]),[c,d]=normal(Fedge[j]);if(new Set([a,b,c,d]).size===4){assert(!(full[a][d]&&full[c][b]));stats.frameIndependentSwitchChecks++;}
  }
  const axis=L.slice(1).map((a,i)=>[a,R[i+1]]).concat(T.slice(1).map((a,j)=>[a,B[j+1]]));
  for(let [a,b] of axis)for(let f of Fedge){let [c,d]=normal(f);if(new Set([a,b,c,d]).size===4){assert(!(full[a][d]&&full[c][b]));stats.frameAxialSwitchChecks++;}}
  // Same count formula also works unequal cuts: source count 2m-s, sink count 2m-t.
  let expected=2*n+5*n+5*(2*m-s)+4*(2*m-t)+5*n-2;assert.equal(NN,expected);
  stats.frameLabels+=NN;fr={old:NN,frameEdges:Fedge.length,paidIfDirectAllowed:p};
 }
 return {m,s,t,n,p,k:n,frame:fr,L,T,R,B,H,old,order,rank,P,E,color};
}


// Standalone exact combinatorial controls; execute with node.
const ok=(x,m)=>{if(!x)throw Error(m)};
const key=(a,b)=>a<b?a+','+b:b+','+a;
const Eset=E=>new Set(E.map(e=>key(...e)));
const eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
const pc=x=>{x=x>>>0;x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
function phys(n,l){return l<2*n?l>>1:l-n}
function project(n,t,W){
 const N=2*(n+t),adj=Array.from({length:N},()=>[]),pred=Array.from({length:N},()=>new Set),E=new Set;
 for(const[a,b]of W){adj[a].push(b^1);adj[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(const b of adj[Q[i]])if(!S.has(b)){S.add(b);Q.push(b)}ok(!S.has(2*a+1),'self conflict');for(const l of S)pred[l].add(a);for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return{E,pred};
}
function sphere(n,t,W,rot){
 const N=n+2*t,R=rot.map(a=>[...a]),E=Eset(W.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));
 for(let i=0;i<n;i++){const next=N+i,prev=N+(i+n-1)%n;R[i]=[next,...R[i],prev];R.push([i,(i+1)%n]);E.add(key(i,next));E.add(key((i+1)%n,next))}
 let m=0;for(let a=0;a<R.length;a++){ok(new Set(R[a]).size===R[a].length,'repeated neighbor');m+=R[a].length;for(const b of R[a])ok(E.has(key(a,b))&&R[b].includes(a),'bad physical incidence')}m/=2;
 const Q=[0],vis=new Set(Q);for(let j=0;j<Q.length;j++)for(const v of R[Q[j]])if(!vis.has(v)){vis.add(v);Q.push(v)}
 ok(vis.size===R.length,'disconnected augmented graph');
 const seen=new Set;let F=0,outer=0;
 for(let a=0;a<R.length;a++)for(const b of R[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b,len=0,dummy=0,hidden=0;F++;
  do{const k=u+','+v;ok(!seen.has(k),'repeated face dart');seen.add(k);len++;if(v>=N)dummy++;if(v>=n&&v<N)hidden++;const L=R[v],j=L.indexOf(u),z=L[(j+L.length-1)%L.length];u=v;v=z}while(u!==a||v!==b);
  if(dummy===n&&hidden===0&&len===2*n)outer++;
 }
 ok(m===E.size&&seen.size===2*m&&R.length-m+F===2&&outer>=1,'nonplane augmented rotation '+JSON.stringify({n,t,V:R.length,m,F,rot,R}));
 return{physicalEdges:m-2*n,faces:F};
}

const rows=[];let checks={allPairs:0,anchorPairs:0,shortGapRoots:0,gridMeetings:0,privateLeaves:0,physicalEdges:0};
function cmp(a,b){ const h=x=>x[1]>0||x[1]===0&&x[0]>=0?0:1;return h(a)-h(b)||-Math.sign(a[0]*b[1]-a[1]*b[0]);}
for(let k=1;k<=8;k++){
 const G=stock(k,k-1,0,k<=11,false),m=k+1,p=G.p,nn=G.n;
 const r0=G.order.findIndex((a,i)=>G.color[a]===0&&G.color[G.order[(i+nn-1)%nn]]===1);
 const O=G.order.slice(r0).concat(G.order.slice(0,r0));assert(O.slice(0,m).every(a=>G.color[a]===0)&&O.slice(m).every(a=>G.color[a]===1));
 const K=O.slice(0,m),R=O.slice(m),n=nn+m+2*(m-1),t=p+2*m-1;
 const Old=[],Knew=[],Lnew=[],Jnew=[],id=Array(nn).fill(-1);
 for(let i=0;i<m;i++){Knew[i]=Old.length;id[K[i]]=Old.length;Old.push(K[i]);Lnew[i]=Old.length;Old.push('L'+i);if(i<m-1){Jnew[i]=[Old.length,Old.length+1];Old.push('J'+i+'a','J'+i+'b');}}
 for(const a of R){id[a]=Old.length;Old.push(a);}
 assert.equal(Old.length,n);
 const W=[],rot=Array.from({length:n+2*t},()=>[]),H=new Set;
 const ph=a=>a<2*p?n+a:id[a-2*p];
 const lit=a=>a<2*p?2*n+a:2*id[a-2*p];
 for(let [a,b] of G.E)if(!(a<2*p&&b===(a^1)))W.push([lit(a),lit(b)]);
 const rawR=G.P.map(()=>[]);for(let[a,b] of G.E){rawR[a].push(b);rawR[b].push(a);}
 for(let a=0;a<G.P.length;a++){let P=G.P[a],rel=b=>[G.P[b][0]-P[0],G.P[b][1]-P[1]],arr=rawR[a].slice().sort((u,v)=>cmp(rel(u),rel(v)));
  if(a>=2*p){let b=O[(O.indexOf(a-2*p)+1)%nn]+2*p,v=rel(b);let j=arr.findIndex(u=>cmp(rel(u),v)>=0);if(j<0)j=0;arr=arr.slice(j).concat(arr.slice(0,j));}
  rot[ph(a)]=arr.map(ph);
 }
 for(let a=0;a<nn;a++)for(let b=a+1;b<nn;b++)if(G.H[a][b])H.add(key(id[a],id[b]));
 function add(q,A,B){let pos=2*n+2*q+1,neg=pos^1;
  for(let a of A)W.push([pos,2*a]);for(let b of B)W.push([neg,2*b]);
  for(let a of A)for(let b of B)H.add(key(a,b));return [n+2*q+1,n+2*q];}
 for(let i=0;i<m;i++){const[a,b]=add(p+i,[Knew[i]],[Lnew[i]]);rot[a]=[Knew[i],b];rot[b]=[a,Lnew[i]];rot[Knew[i]].unshift(a);rot[Lnew[i]]=[b];checks.privateLeaves++;}
 for(let i=0;i<m-1;i++){const[a,b]=add(p+m+i,[Knew[i],Knew[i+1]],Jnew[i]);
  // Physical corridor is between consecutive old anchors.
  rot[a]=[Knew[i+1],Knew[i],b];rot[b]=[a,...Jnew[i]];
  rot[Knew[i]].splice(1,0,a);rot[Knew[i+1]].push(a);for(let v of Jnew[i])rot[v]=[b];checks.shortGapRoots+=2;
 }
 // Every retained grid cell is a distinct unordered source-anchor pair.
 const seen=new Set,origK=new Set(K);for(let i=1;i<=k;i++)for(let j=1;j<=k;j++)if(i+j>=k+1){
  assert(origK.has(G.L[i])&&origK.has(G.T[j])&&G.L[i]!==G.T[j]);const h=key(id[G.L[i]],id[G.T[j]]);assert(!seen.has(h));seen.add(h);}
 assert.equal(seen.size,m*(m-1)/2);checks.anchorPairs+=seen.size;
 const P=project(n,t,W);assert(eq(P.E,H));checks.allPairs+=n*(n-1)/2;
 assert.equal(n+2*t,rot.length);const X=sphere(n,t,W,rot);checks.physicalEdges+=X.physicalEdges;
 assert.equal(t,m*(m-1)/2+2*m-1);
 rows.push({m:n,n,paid:t,grid:p,demandEdges:H.size,physicalEdges:X.physicalEdges,faces:X.faces}); outerRows.push(runRotation(n,t,W,rot,Knew,'augmented-triangular-core'));
}


}
console.log(JSON.stringify({stats,pairStats,rows}));
