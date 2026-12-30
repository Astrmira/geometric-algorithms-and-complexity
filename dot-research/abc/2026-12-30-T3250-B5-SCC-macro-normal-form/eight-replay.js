'use strict';
const assert=require('node:assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;
let seed=306251;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>5)%n;}
function cross(a,b,c,d){if(new Set([a,b,c,d]).size!==4)return false;let x=Math.min(a,b),y=Math.max(a,b);return (x<c&&c<y)!==(x<d&&d<y);}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],det=(a,b)=>a[0]*b[1]-a[1]*b[0],cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;};
function rat(n,d){assert(d!==0n);return d>0n?[n,d]:[-n,-d];}
function it(P,a,b,c,d){let v=sub(P[b],P[a]),w=sub(P[d],P[c]),z=sub(P[c],P[a]);return [rat(det(z,w),det(v,w)),rat(det(z,v),det(v,w))];}
let A={stocks:0,exhaustive:0,random:0,seeds:0,closed:0,closureAdds:0,closureChecks:0,closureMax:0,crosses:0,isolatedChords:0,paid:0,rotations:0,darts:0,faces:0,projection:0,sourceReach:0,geomAttempts:0,geomCrossings:0,geomNoTriple:0,badInput:0,strictAdds:0,maxN:0,maxPairs:0,geom:[],perN:{},example:null};
let data=new Map;
function geometry(n){if(data.has(n))return data.get(n);let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let ix=new Map(E.map((e,i)=>[K(...e),i]));
 for(let attempt=0;;attempt++){A.geomAttempts++;let x=0n,P=Array.from({length:n},()=>{x+=BigInt(1+rand(1000000));return[x,x*x];}),T=Array.from({length:E.length},()=>[]),I=Array.from({length:E.length},()=>new Map);
  for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=it(P,...E[i],...E[j]);assert(a[0]>0n&&a[0]<a[1]&&b[0]>0n&&b[0]<b[1]);T[i].push(a);T[j].push(b);I[i].set(j,a);I[j].set(i,b);}
  let ok=true,total=0;for(let L of T){L.sort(cmp);total+=L.length;for(let i=1;i<L.length;i++)if(cmp(L[i-1],L[i])===0){ok=false;break;}if(!ok)break;}if(!ok)continue;
  assert.equal(total/2,n<4?0:n*(n-1)*(n-2)*(n-3)/24);A.geomCrossings+=total/2;A.geomNoTriple++;let q={P,E,ix,I};data.set(n,q);A.geom.push({n,attempts:attempt+1,x:P.map(p=>p[0].toString())});return q;
 }
}
function closure(n,E){let L=E.slice(),R=new Set(E.map(e=>e.join(',')));for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let [a,b]=L[i],[c,d]=L[j];A.closureChecks++;if(cross(a,b,c,d))for(let e of [[a,d],[c,b]]){let k=e.join(',');if(!R.has(k)){R.add(k);L.push(e);}}}return{L,R};}
function half(v){return v[1]>0n||(v[1]===0n&&v[0]>=0n)?0:1;}
function angle(a,b){let h=half(a.v)-half(b.v);if(h)return h;let z=det(a.v,b.v);return z>0n?-1:z<0n?1:0;}
function check(n,E){let R=new Set(E.map(e=>K(...e))),has=(a,b)=>a!==b&&R.has(K(a,b)),fixed=Array.from({length:E.length},()=>[]);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],same=has(a,d)&&has(b,c),opposite=has(a,c)&&has(b,d);if(!same&&!opposite)return{status:'local-no'};if(same!==opposite){fixed[i].push({id:j,L:same?c:d,R:same?d:c});fixed[j].push({id:i,L:same?a:b,R:same?b:a});}}
 for(let q=0;q<E.length;q++){let F=fixed[q],adj=Array.from({length:F.length},()=>[]);for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++)if(i!==j&&!has(F[i].L,F[j].R))adj[j].push(i);let state=Array(F.length).fill(0),Q=[];function dfs(i){state[i]=1;Q.push(i);for(let j of adj[i]){if(state[j]===1)return Q.slice(Q.indexOf(j)).concat(j);if(!state[j]){let L=dfs(j);if(L)return L;}}Q.pop();state[i]=2;return null;}for(let i=0;i<F.length;i++)if(!state[i]){let c=dfs(i);if(c)return{status:'order-no',q,Q:E[q],F,adj,cycle:c.map(i=>F[i])};}let reach=Array.from({length:F.length},(_,i)=>{let U=[i],S=new Set(U);for(let k=0;k<U.length;k++)for(let j of adj[U[k]])if(!S.has(j)){S.add(j);U.push(j);}return S;});let[q0,q1]=E[q],inSide=(v,s)=>((q0<v&&v<q1)?0:1)===s;for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++)if(i!==j&&reach[i].has(j))for(let s=0;s<2;s++){let P=F[i],V=F[j],po=inSide(P.L,s)?P.L:P.R,pi=po===P.L?P.R:P.L,vo=inSide(V.L,s)?V.L:V.R,vi=vo===V.L?V.R:V.L,qp=po===P.L?q1:q0,qv=vo===V.L?q1:q0,rank=x=>s===0?(x-q0+n)%n:(q0-x+n)%n;if(!has(pi,vi)&&(!has(qp,vo)||!has(qv,po))&&rank(po)>rank(vo))return{status:'suffix-no',q,Q:E[q],F,adj,i,j,s,po,pi,vo,vi,qp,qv};}}

 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))for(let k=j+1;k<E.length;k++)if(cross(...E[i],...E[k])&&cross(...E[j],...E[k])){let Z=[E[i],E[j],E[k]];for(let mask=0;mask<8;mask++){let A=Z.map((e,i)=>e[mask>>i&1]),B=Z.map((e,i)=>e[1-(mask>>i&1)]);if(has(A[0],A[1])||has(A[0],A[2])||has(A[1],A[2]))continue;for(let p=0;p<3;p++)for(let q=p+1;q<3;q++)if(has(B[p],B[q]))for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(cross(Math.min(A[a],A[b]),Math.max(A[a],A[b]),B[p],B[q]))return{status:'fan-no',A,B,conflict:[B[p],B[q]],cut:[A[a],A[b]]};}}
 return{status:'surv'};}
function multipartite(n,E){let R=new Set(E.map(e=>K(...e))),non=(a,b)=>a===b||!R.has(K(a,b));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(non(i,j))for(let k=0;k<n;k++)if(non(j,k)&&!non(i,k))return false;return true;}

let T={n:{},graphs:0,localNo:0,orderNo:0,suffixNo:0,fanNo:0,pass:0,straightFail:0,assignments:0,physical:0,rotationDarts:0,pairChecks:0,unaryReject:0,extraReject:0,maxPairs:0,failures:[],examples:[]};
function makeGeom(n,desired){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let ix=new Map(E.map((e,i)=>[K(...e),i]));
 for(let attempt=0;;attempt++){let x=0n,P=Array.from({length:n},()=>{x+=BigInt(1+rand(1000));return[x,x*x];}),I=Array.from({length:E.length},()=>new Map),T0=Array.from({length:E.length},()=>[]);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=it(P,...E[i],...E[j]);I[i].set(j,a);I[j].set(i,b);T0[i].push(a);T0[j].push(b);}if(T0.some(L=>{L.sort(cmp);return L.some((t,i)=>i>0&&cmp(t,L[i-1])===0);}))continue;
  if(n===6&&desired!==undefined){let i=ix.get('0,3'),j=ix.get('1,4'),k=ix.get('2,5'),ord=cmp(I[i].get(j),I[i].get(k))>0?1:0;if(ord!==desired)continue;}return{P,ix,I};}
}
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
function plan(n,E,geo){let R0=new Set(E.map(e=>K(...e))),has=(a,b)=>a!==b&&R0.has(K(a,b)),{P,ix,I}=geo,base=2*n,Q=E.map(([a,b])=>({a,b,id:ix.get(K(a,b)),L:[]})),X=[];
 for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){let U=Q[i],V=Q[j];if(!cross(U.a,U.b,V.a,V.b))continue;let same=has(U.a,V.b)&&has(U.b,V.a),opp=has(U.a,V.a)&&has(U.b,V.b),opt=[];if(same)opt.push(0);if(opp)opt.push(1);assert(opt.length);let id=X.length;X.push({i,j,opt});U.L.push({id,t:I[U.id].get(V.id),second:false});V.L.push({id,t:I[V.id].get(U.id),second:true});}
 for(let i=0;i<Q.length;i++){let U=Q[i];if(!U.L.length){U.L.push({id:X.length,t:[1n,2n],second:false});X.push({i,j:-1,opt:[0]});}U.L.sort((x,y)=>cmp(x.t,y.t));}
 let N=base+2*X.length,choices=X.map(x=>x.opt.length===1?x.opt[0]:-1);function build(verify){let E0=[],D=new Set,adj=Array.from({length:N},()=>[]),ports=Array.from({length:X.length},()=>[]),T0=Array.from({length:n},()=>[]),Rot=Array(N).fill(null);function edge(a,b,t){let k=K(a,b);assert(!D.has(k));D.add(k);E0.push([a,b,t]);if(t==='C'){adj[a].push(b);adj[b].push(a);}}
  for(let i=0;i<X.length;i++)edge(base+2*i,base+2*i+1,'M');const ent=({id,second})=>base+2*id+(second?choices[id]:0),mate=x=>base+((x-base)^1);
  for(let U of Q){let{a,b,L}=U,v=sub(P[b],P[a]),w=[-v[0],-v[1]];let prev=a;for(let k=0;k<L.length;k++){let z=L[k],t=ent(z),q=mate(t),next=k+1<L.length?ent(L[k+1]):b;edge(prev,t,'C');if(verify)ports[z.id].push({p:t,other:prev,v:w},{p:q,other:next,v});if(k+1===L.length)edge(q,b,'C');prev=q;}if(verify){T0[a].push({neighbor:ent(L[0]),target:b});T0[b].push({neighbor:mate(ent(L.at(-1))),target:a});}}
  let U=[];for(let a=0;a<n;a++){let L=adj[a].slice(),S=new Set(L);for(let i=0;i<L.length;i++)for(let v of adj[mate(L[i])])if(v>=base&&!S.has(v)){S.add(v);L.push(v);}if([...S].some(x=>S.has(mate(x)))){if(!verify)T.unaryReject++;return false;}U.push(S);}
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let actual=[...U[a]].some(x=>U[b].has(mate(x)));if(actual!==has(a,b)){if(!verify)T.extraReject++;return false;}if(verify)T.pairChecks++;}
  if(!verify)return true;
  for(let i=0;i<n;i++){edge(i,n+i,'F');edge(n+i,(i+1)%n,'F');Rot[n+i]=[(i+1)%n,i];let L=T0[i];L.sort((x,y)=>(x.target-i+n)%n-(y.target-i+n)%n);Rot[i]=[n+i,...L.map(x=>x.neighbor),n+(i+n-1)%n];}
  for(let i=0;i<X.length;i++){let p=base+2*i,q=p+1,L=ports[i];if(X[i].j<0){Rot[p]=[q,L.find(x=>x.p===p).other];Rot[q]=[p,L.find(x=>x.p===q).other];}else{L.sort(angle);let start=L.findIndex((x,j)=>x.p===p&&L[(j+3)%4].p===q);assert(start>=0);L=L.slice(start).concat(L.slice(0,start));assert.deepEqual(L.map(x=>x.p),[p,p,q,q]);Rot[p]=[q,L[0].other,L[1].other];Rot[q]=[p,L[2].other,L[3].other];}}
  let seen=new Set,count=0,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));count++;let start=a+','+b;if(seen.has(start))continue;let i=a,j=b;F++;do{let k=i+','+j;assert(!seen.has(k));seen.add(k);let L=Rot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}assert.equal(count,2*E0.length);assert.equal(seen.size,count);assert.equal(N-E0.length+F,2);SCCAudit(n,E0,Rot,U,N,has);T.physical++;T.rotationDarts+=count;T.maxPairs=Math.max(T.maxPairs,X.length);return{choices:choices.slice(),paid:X.length};
 }

 function partial(){T.partialCalls=(T.partialCalls||0)+1;let adj=Array.from({length:N},()=>[]),mat=x=>base+((x-base)^1),en=z=>z.second&&choices[z.id]<0?null:base+2*z.id+(z.second?choices[z.id]:0),add=(a,b)=>{if(a!==null&&b!==null){adj[a].push(b);adj[b].push(a);}};
  for(let {a,b,L}of Q){let prev=a;for(let k=0;k<L.length;k++){let p=en(L[k]),q=p===null?null:mat(p);add(prev,p);if(k+1===L.length)add(q,b);prev=q;}}
  let S=[];for(let a=0;a<n;a++){let L=adj[a].slice(),U=new Set(L);for(let k=0;k<L.length;k++)for(let v of adj[mat(L[k])])if(v>=base&&!U.has(v)){U.add(v);L.push(v);}if([...U].some(v=>U.has(mat(v))))return false;S.push(U);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!has(a,b)&&[...S[a]].some(v=>S[b].has(mat(v))))return false;return true;}
 let dep=Array.from({length:X.length},()=>[]);for(let {L}of Q)for(let k=0;k<L.length;k++)if(L[k].second){let p=k?L[k-1]:null,q=k+1<L.length?L[k+1]:null;dep[L[k].id]=[p&&p.second?p.id:-1,q&&q.second?q.id:-1];}
 let nodes=0;function dfs(){if(++nodes>100000){T.capSmart=(T.capSmart||0)+1;return false;}let U=choices.flatMap((c,i)=>c<0?[i]:[]);if(!U.length){T.assignments++;return build(false);}let id=U.reduce((a,b)=>dep[a].filter(x=>x<0||choices[x]>=0).length>=dep[b].filter(x=>x<0||choices[x]>=0).length?a:b);
  // Unit consistency propagation: if a crossing currently allows only one choice, fix it first.
  let best=null;for(let j of U){let viable=[];for(let c of X[j].opt){choices[j]=c;if(partial())viable.push(c);choices[j]=-1;}if(!viable.length){T.partialPrune=(T.partialPrune||0)+1;return false;}if(viable.length===1){best=[j,viable];break;}if(j===id)best=[j,viable];}
  if(!best)throw Error('no variable picked');let [j,L]=best;for(let c of L){choices[j]=c;if(dfs())return true;choices[j]=-1;}return false;} if(partial()&&dfs())return build(true);return null;
}


function geoX(x){let n=x.length,P=x.map(t=>[BigInt(t),BigInt(t)*BigInt(t)]),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let ix=new Map(E.map((e,i)=>[K(...e),i])),I=Array.from({length:E.length},()=>new Map),T0=Array.from({length:E.length},()=>[]);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=it(P,...E[i],...E[j]);assert(a[0]>0n&&a[0]<a[1]&&b[0]>0n&&b[0]<b[1]);I[i].set(j,a);I[j].set(i,b);T0[i].push(a);T0[j].push(b);}if(T0.some(L=>{L.sort(cmp);return L.some((v,i)=>i&&cmp(v,L[i-1])===0);}))return null;return{P,ix,I};}

function clustered(n,E){let R=new Set(E.map(e=>K(...e))),nei=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>b).filter(b=>R.has(K(a,b))).join(','));for(let rot=0;rot<n;rot++)for(let mode=0;mode<2;mode++)for(let t=0;t<2;t++){let X=Array(n),s=0;for(let i=0;i<n;i++){let a=(rot+i)%n,b=(rot+i+n-1)%n,big=i&&(mode===0?R.has(K(a,b)):nei[a]!==nei[b]);s+=big?1000+rand(200):1+rand(13);X[a]=s;}let G=geoX(X);if(G){let q=plan(n,E,G);if(q)return{...q,X,rot,mode};}}return null;}
let gapLayouts=null;function allGaps(n,E){if(!gapLayouts){gapLayouts=[];for(let rot=0;rot<n;rot++)for(let m=0;m<1<<(n-1);m++){let X=Array(n),s=0;for(let i=0;i<n;i++){let a=(rot+i)%n;s+=i&&(m>>(i-1)&1)?1000+rand(200):1+rand(13);X[a]=s;}let q=geoX(X);if(q)gapLayouts.push(q);}}for(let G of gapLayouts){let q=plan(n,E,G);if(q)return q;}return null;}
let n=8,D=Array.from({length:4},(_,i)=>[i,i+4]),P=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)P.push([i,j]);let options=[];for(let m=0;m<16;m++)if((m&3)===3||(m&12)===12)options.push(m);assert.equal(options.length,7);
let G=Array.from({length:24},()=>makeGeom(n)),Z={graphs:0,localNo:0,orderNo:0,suffixNo:0,fanNo:0,yes:0,clusterYes:0,gapYes:0,unresolved:0,cap:0,first:null,byEdge:{}};
for(let stock=0;stock<7**6;stock++){let q=stock,E=D.slice();for(let[i,j]of P){let m=options[q%7];q=Math.floor(q/7);let L=[[i,j+4],[j,i+4],[i,j],[i+4,j+4]];for(let k=0;k<4;k++)if(m>>k&1)E.push(L[k]);}E=E.map(([a,b])=>a<b?[a,b]:[b,a]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);Z.graphs++;let k=E.length,z=Z.byEdge[k]||(Z.byEdge[k]={all:0,localNo:0,orderNo:0,suffixNo:0,fanNo:0,yes:0,unresolved:0});z.all++;let r=check(n,E);if(r.status!=='surv'){let p=r.status.replace('-n','N');Z[p]++;z[p]++;continue;}let old=T.capSmart||0,ans=null;for(let gg of G){ans=plan(n,E,gg);if(ans)break;}if(!ans){ans=clustered(n,E);if(ans)Z.clusterYes++;}if(!ans){ans=allGaps(n,E);if(ans)Z.gapYes++;}if(ans){Z.yes++;z.yes++;}else{Z.unresolved++;z.unresolved++;Z.cap+=+(T.capSmart>old);if(!Z.first){Z.first={E,stock,k,cap:T.capSmart>old};console.log(JSON.stringify({first:Z.first,Z:{...Z,byEdge:undefined},T:{assignments:T.assignments,partial:T.partialCalls}}));process.exit(0);}}}
console.log(JSON.stringify({Z,T,H}));