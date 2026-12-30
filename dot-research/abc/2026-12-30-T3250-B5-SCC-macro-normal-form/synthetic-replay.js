
'use strict';const assert=require('node:assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;function cross(a,b,c,d){if(new Set([a,b,c,d]).size!==4)return false;return(a<c&&c<b)!==(a<d&&d<b);} 
let H={audited:0,groups:0,nontrivial:0,shrunk:0,pairsBefore:0,pairsAfter:0,oldRuns:0,portRuns:0,ports:0,cutChecks:0,cutTriggers:0,forceChecks:0,faceChecks:0,deletePoleChecks:0,rotationDarts:0,projection:0,dups:0,profileCovers:0,crossingCovers:0,example:null};
function SCCAudit(n,E0,Rot,U,N,has){
 const base=2*n,mat=x=>base+((x-base)^1),adj=Array.from({length:N},()=>[]),E=new Map;
 for(let [a,b,t]of E0){E.set(K(a,b),t);if(t==='C'){adj[a].push(b);adj[b].push(a);}}
 let reach=Array(N);for(let p=base;p<N;p++){let L=[p],S=new Set(L);for(let i=0;i<L.length;i++)for(let q of adj[mat(L[i])])if(q>=base&&!S.has(q)){S.add(q);L.push(q);}assert(!S.has(mat(p)));reach[p]=S;}
 let grp=Array(N).fill(-1),sign=Array(N).fill(-1),G=[];
 for(let p=base;p<N;p+=2)if(grp[p]<0){let L=[...reach[p]].filter(q=>reach[q].has(p)),S=new Set(L),id=G.length;assert(L.every(q=>!S.has(mat(q))));for(let q of L){assert.equal(grp[q],-1);assert.equal(grp[mat(q)],-1);grp[q]=grp[mat(q)]=id;sign[q]=0;sign[mat(q)]=1;}G.push({L,p,s:L.length});}
 assert(grp.slice(base).every(x=>x>=0));H.audited++;H.groups+=G.length;H.pairsBefore+=(N-base)/2;
 let next=base,mapping=new Map(),cycleE=[],newRot=Array.from({length:base},()=>[]),cut=(a,b,L)=>L.some(x=>a<x&&x<b)&&L.some(x=>x<a||b<x),EE=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(has(a,b))EE.push([a,b]);
 let runCount=L=>L.length?L.reduce((v,x,i)=>v+(x!==L[(i+1)%L.length]),0)/2:0;
 for(let [id,g]of G.entries()){
  let {p,L,s}=g,P=L.concat(L.map(mat)),S=new Set(P),R0=new Map(P.map(q=>[q,Rot[q].filter(v=>S.has(v))]));
  for(let q of P)for(let w of R0.get(q)){assert.notEqual(sign[q],sign[w]);assert(E.get(K(q,w))==='M'||E.get(K(q,w))==='C');}
  if(s>1){H.nontrivial++;for(let deleted of P){let q=P.find(x=>x!==deleted),Q=[q],Z=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of R0.get(Q[i]))if(v!==deleted&&!Z.has(v)){Z.add(v);Q.push(v);}assert.equal(Z.size,P.length-1);H.deletePoleChecks++;}}
  let A=[],B=[];for(let a=0;a<n;a++){if(U[a].has(p))A.push(a);if(U[a].has(mat(p)))B.push(a);for(let q of L){assert.equal(U[a].has(q),U[a].has(p));assert.equal(U[a].has(mat(q)),U[a].has(mat(p)));H.forceChecks+=2;}}assert(A.length&&B.length);assert(A.every(a=>B.every(b=>has(a,b))));g.A=A;g.B=B;
  let osc=runCount(Array.from({length:n},(_,a)=>A.includes(a)?0:B.includes(a)?1:-1).filter(x=>x>=0));assert(osc>=1&&osc<=s);H.oldRuns+=osc;
  for(let[a,b]of EE)for(let C of [A,B]){H.cutChecks++;if(cut(a,b,C)){assert(C.includes(a)||C.includes(b));H.cutTriggers++;}}
  let F=[],orbit=new Set;for(let a of P)for(let b of R0.get(a)){let start=a+','+b;if(orbit.has(start))continue;let i=a,j=b,ports=[],walk=[];do{let k=i+','+j;assert(!orbit.has(k));orbit.add(k);walk.push(j);let Z=R0.get(j),v=Z[(Z.indexOf(i)+1)%Z.length],R=Rot[j],h=R.indexOf(i);for(let step=1;step<=R.length;step++){let w=R[(h+step)%R.length];if(w===v)break;assert(!S.has(w));assert.equal(E.get(K(j,w)),'C');ports.push({p:j,w});}[i,j]=[j,v];}while(i+','+j!==start);F.push({ports,walk});}
  assert.equal(orbit.size,P.reduce((v,q)=>v+R0.get(q).length,0));assert.equal(P.length-orbit.size/2+F.length,2);let outside=F.filter(f=>f.ports.length);assert.equal(outside.length,1);H.faceChecks+=F.length;
  let {ports,walk}=outside[0];if(s>1)assert.equal(new Set(walk).size,walk.length);assert(ports.length>=2);let r=runCount(ports.map(e=>sign[e.p]));assert(r>=osc&&r<=s);H.portRuns+=r;H.ports+=ports.length;H.pairsAfter+=r;
  let k=ports.findIndex((e,i)=>sign[e.p]===0&&sign[ports[(i+ports.length-1)%ports.length].p]===1);assert(k>=0);ports=ports.slice(k).concat(ports.slice(0,k));let runs=[];for(let e of ports)if(!runs.length||sign[e.p]!==sign[runs.at(-1)[0].p])runs.push([e]);else runs.at(-1).push(e);assert.equal(runs.length,2*r);
  let off=next;next+=2*r;g.off=off;g.r=r;
  for(let j=0;j<runs.length;j++){let q=off+j;assert(runs[j].every(e=>sign[e.p]===j%2));for(let e of runs[j])mapping.set(e.p+','+e.w,q);}
  for(let j=0;j<runs.length;j++){let q=off+j,prev=off+(j+2*r-1)%(2*r),succ=off+(j+1)%(2*r);newRot[q]={prev,succ,ports:runs[j]};if(j%2===0)cycleE.push([q,q+1,'M']);else if(r>1)cycleE.push([q,succ,'C']);}
  if(r<s){H.shrunk++;if(!H.example)H.example={n,s,r,oldRuns:osc,A,B,ports:ports.map(e=>[sign[e.p],e.p,e.w]),edges:EE};}
 }
 for(let [a,b]of EE){assert(G.some(g=>g.A.includes(a)&&g.B.includes(b)||g.A.includes(b)&&g.B.includes(a)));H.profileCovers++;}
 for(let i=0;i<EE.length;i++)for(let j=0;j<i;j++)if(cross(...EE[i],...EE[j])){let covered=g=>[EE[i],EE[j]].every(([a,b])=>g.A.includes(a)&&g.B.includes(b)||g.A.includes(b)&&g.B.includes(a));assert(G.some(covered));H.crossingCovers++;}
 let newE=cycleE.slice(),oldKept=new Set,used=new Set(cycleE.map(e=>K(e[0],e[1]))),map=(a,b)=>a<base?a:mapping.get(a+','+b);
 for(let[a,b,t]of E0){if(a>=base&&b>=base&&grp[a]===grp[b])continue;assert(t!=='M');let x=map(a,b),y=map(b,a);assert(x!==undefined&&y!==undefined&&x!==y);let k=K(x,y);if(used.has(k)){H.dups++;continue;}used.add(k);oldKept.add(K(a,b));newE.push([x,y,t]);}
 for(let a=0;a<base;a++)newRot[a]=Rot[a].filter(b=>oldKept.has(K(a,b))).map(b=>map(b,a));for(let q=base;q<next;q++){let {prev,succ,ports}=newRot[q];newRot[q]=[prev,...ports.filter(e=>oldKept.has(K(e.p,e.w))).map(e=>map(e.w,e.p)),...(prev===succ?[]:[succ])];}
 let darts=new Set,NF=0,D=new Map(newE.map(e=>[K(e[0],e[1]),e[2]]));for(let a=0;a<next;a++){assert(newRot[a]);for(let b of newRot[a]){assert(newRot[b].includes(a)&&D.has(K(a,b)));let start=a+','+b;if(darts.has(start))continue;let i=a,j=b;NF++;do{let k=i+','+j;assert(!darts.has(k));darts.add(k);let L=newRot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}}assert.equal(darts.size,2*newE.length);assert.equal(next-newE.length+NF,2);H.rotationDarts+=darts.size;
 let adj1=Array.from({length:next},()=>[]);for(let[a,b,t]of newE)if(t==='C'){adj1[a].push(b);adj1[b].push(a);}let U1=[];for(let a=0;a<n;a++){let L=adj1[a].slice(),S=new Set(L);for(let i=0;i<L.length;i++)for(let q of adj1[mat(L[i])])if(q>=base&&!S.has(q)){S.add(q);L.push(q);}assert(!L.some(q=>S.has(mat(q))));U1.push(S);for(let g of G)for(let i=0;i<2*g.r;i++)assert.equal(S.has(g.off+i),(i%2?g.B:g.A).includes(a));}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal([...U1[a]].some(q=>U1[b].has(mat(q))),has(a,b));H.projection++;}
}

let seed=821054;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>5)%n;}
function force(n,E,N){let adj=Array.from({length:N},()=>[]),base=2*n,mat=x=>base+((x-base)^1);for(let[a,b,t]of E)if(t==='C'){adj[a].push(b);adj[b].push(a);}let U=[];for(let a=0;a<n;a++){let L=adj[a].slice(),S=new Set(L);for(let i=0;i<L.length;i++)for(let q of adj[mat(L[i])])if(q>=base&&!S.has(q)){S.add(q);L.push(q);}assert(!L.some(q=>S.has(mat(q))));U.push(S);}return{U,has:(a,b)=>a!==b&&[...U[a]].some(q=>U[b].has(mat(q)))};}
function inputAudit(n,E,Rot,N){let D=new Map(E.map(e=>[K(e[0],e[1]),e[2]]));assert.equal(D.size,E.length);let orbit=new Set,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));let start=a+','+b;if(orbit.has(start))continue;let i=a,j=b;F++;do{let k=i+','+j;assert(!orbit.has(k));orbit.add(k);let L=Rot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}assert.equal(orbit.size,2*E.length);assert.equal(N-E.length+F,2);}
function oneRing(s,L,fan){let n=L.length,base=2*n,N=base+2*s,E=[],Rot=Array.from({length:N},()=>[]),add=(a,b,t)=>E.push([a,b,t]);for(let a=0;a<n;a++){let p=base+L[a];add(a,p,'C');add(a,n+a,'F');add(n+a,(a+1)%n,'F');Rot[a]=[n+a,p,n+(a+n-1)%n];Rot[n+a]=[(a+1)%n,a];}
 let chord=Array.from({length:2*s},()=>[]);if(fan&&s>=3)for(let j=3;j<2*s-1;j+=2)if(rand(2)){chord[0].push(j);chord[j].push(0);add(base,base+j,'C');}
 for(let i=0;i<2*s;i++){let p=base+i,prev=base+(i+2*s-1)%(2*s),succ=base+(i+1)%(2*s),ports=L.flatMap((x,j)=>x===i?[j]:[]);if(i%2===0)add(p,p+1,'M');else if(s>1)add(p,succ,'C');Rot[p]=[prev,...ports,...(s>1?[succ,...chord[i].sort((a,b)=>(a-i+2*s)%(2*s)-(b-i+2*s)%(2*s)).map(x=>base+x)]:[])];}
 inputAudit(n,E,Rot,N);let{U,has}=force(n,E,N);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(has(a,b),(L[a]%2)!==(L[b]%2));SCCAudit(n,E,Rot,U,N,has);}
let C={ringMasks:0,ringRandom:0,interiorFan:0,multiCore:0};
for(let s=1;s<=6;s++)for(let m=1;m<1<<(2*s);m++){let L=[];for(let j=0;j<2*s;j++)if(m>>j&1)L.push(j);if(L.length<3||!L.some(j=>j%2===0)||!L.some(j=>j%2===1))continue;oneRing(s,L,true);C.ringMasks++;C.interiorFan+=+(s>=3);}
for(let s=2;s<=18;s++)for(let a=0;a<100;a++){let L=Array.from({length:3+rand(14)},()=>rand(2*s)).sort((a,b)=>a-b);if(!L.some(j=>j%2===0)||!L.some(j=>j%2===1))continue;oneRing(s,L,true);C.ringRandom++;}
function twoRings(){let n=4,base=2*n,N=base+16,Q=Array(N),P=[(0),0];let old=[[20,-10],[20,10],[-20,10],[-20,-10]],poly=[[3,0],[2,2],[0,3],[-2,2],[-3,0],[-2,-2],[0,-3],[2,-2]];for(let i=0;i<n;i++){Q[i]=old[i].map(x=>2*x);Q[n+i]=old[i].map((x,j)=>x+old[(i+1)%n][j]);}for(let j=0;j<8;j++){Q[base+j]=poly[j].map((x,k)=>2*(x-(k?0:5)));Q[base+8+j]=poly[(j+1)%8].map((x,k)=>2*(x+(k?0:5)));}
 let E=[],Rot=Array.from({length:N},()=>[]),add=(a,b,t)=>{E.push([a,b,t]);Rot[a].push(b);Rot[b].push(a);};for(let i=0;i<n;i++){add(i,n+i,'F');add(n+i,(i+1)%n,'F');}
 for(let a of [base,base+8])for(let i=0;i<8;i++)add(a+i,a+(i+1)%8,i%2?'C':'M');
 add(base+1,base+8+2,'C');add(base+7,base+8+4,'C');for(let [a,p]of [[0,base+8+7],[1,base+8],[2,base+3],[3,base+4]])add(a,p,'C');
 let sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],det=(a,b)=>a[0]*b[1]-a[1]*b[0],half=(a)=>(a[1]>0||a[1]===0&&a[0]>=0)?0:1,sign=(a,b,c)=>Math.sign(det(sub(b,a),sub(c,a)));
 for(let a=0;a<N;a++)Rot[a].sort((b,c)=>{let u=sub(Q[b],Q[a]),v=sub(Q[c],Q[a]);return half(u)-half(v)||-Math.sign(det(u,v));});
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let[a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size<4)continue;let v=sign(Q[a],Q[b],Q[c])*sign(Q[a],Q[b],Q[d]),w=sign(Q[c],Q[d],Q[a])*sign(Q[c],Q[d],Q[b]);let on=(a,b,c)=>sign(a,b,c)===0&&c.every((x,k)=>Math.min(a[k],b[k])<=x&&x<=Math.max(a[k],b[k]));assert(!(v<0&&w<0)&&!on(Q[a],Q[b],Q[c])&&!on(Q[a],Q[b],Q[d])&&!on(Q[c],Q[d],Q[a])&&!on(Q[c],Q[d],Q[b]));}
 inputAudit(n,E,Rot,N);let{U,has}=force(n,E,N);let before=H.dups;SCCAudit(n,E,Rot,U,N,has);assert(H.dups>before);C.multiCore++;}
twoRings();console.log(JSON.stringify({C,H}));
