function localEventWalk(Praw,opt={}){
let P=Praw.map(p=>p.map(x=>Number(x)/1e10)),n=P.length,V=Array.from({length:n},(_,i)=>i),O=V.slice(0,-1),m=n-1,newBit=1<<m,ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),norm=p=>dot(p,p),T=ch(V,3).map(bit),F=ch(V,5).map(q=>[bit(q),ch(q,3).map(bit)]),old4=ch(O,4),old5=ch(O,5),old3=ch(O,3),Affect=(M,S)=>pc(S)===3?[S]:pc(S)===2?V.filter(i=>!(M&1<<i)).map(i=>S|1<<i):[],calls=0,steps=[],seed=11098,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296};
function make(P,j){
 let X=P.filter((_,i)=>i!==j),z0=P[j],N=X.map(norm),statB=new Uint8Array(1<<n);
 for(let Q of old5){let L=Q.map((_,i)=>(i%2?-1:1)*ori(...Q.filter((_,k)=>i!==k).map(i=>X[i]))),D=L.reduce((s,x,i)=>s+x*N[Q[i]],0),S=bit(Q.filter((_,i)=>L[i]*D>0));for(let t of Affect(bit(Q),S))statB[t]=1}
 let dyn=old4.map(Q=>{let A=Q.map(i=>X[i]),D=ori(...A),co=Q.map((_,i)=>{let f=z=>{let B=A.slice();B[i]=z;return ori(...B)/D},b=f([0,0,0]);return[f([1,0,0])-b,f([0,1,0])-b,f([0,0,1])-b,b]}),C=[0,1,2,3].map(i=>co.reduce((s,a,k)=>s+a[i]*N[Q[k]],0)),M=bit(Q)|newBit,map=new Map();for(let s=M;s;s=(s-1)&M)if(pc(s)===2||pc(s)===3)map.set(s,Affect(M,s));let inside=O.filter(k=>!Q.includes(k)&&norm(X[k])-C[3]-dot(C.slice(0,3),X[k])<-1e-8);return{Q,co,C,M,map,inside:bit(inside),ni:inside.length}})
 let B=new Uint8Array(1<<n),E=(z,detail=false)=>{calls++;B.set(statB);let r=norm(z);for(let c of dyn){let L=c.co.map(a=>a[0]*z[0]+a[1]*z[1]+a[2]*z[2]+a[3]),f=r-(c.C[0]*z[0]+c.C[1]*z[1]+c.C[2]*z[2]+c.C[3]);if(Math.abs(f)<1e-12||L.some(a=>Math.abs(a)<1e-11))return{holes:1e9,triples:0};let S=newBit;for(let k=0;k<4;k++)if(L[k]<0)S|=1<<c.Q[k];if(f<0)S=c.M^S;for(let t of c.map.get(S)||[])B[t]=1}let hs=[],h=0,t=0;for(let [W,L] of F)if(L.every(x=>B[x])){h++;if(detail)hs.push(W)}for(let q of T)if(!B[q])t++;return{holes:h,triples:t,...(detail?{hs,blocked:Array.from(B)}:{})}};
 let now=E(z0,true),weight=new Uint8Array(1<<n);for(let w of now.hs||[])for(let t of T)if((w&t)===t)weight[t]++;
 let candidates=[];
 function push(z,kind,cost,wt){if(z.every(Number.isFinite))candidates.push({z,kind,cost,wt})}
 for(let c of dyn)if(c.ni<=1){
   let L=c.co.map(a=>dot(a.slice(0,3),z0)+a[3]),f=norm(z0)-dot(c.C.slice(0,3),z0)-c.C[3],S=newBit;for(let k=0;k<4;k++)if(L[k]<0)S|=1<<c.Q[k];if(f<0)S=c.M^S;let t=c.inside|S,w=pc(t)===3?weight[t]:0;
   if(!w&&rand()>(opt.explore||.10))continue;
   let ctr=c.C.slice(0,3).map(x=>x/2),r=Math.sqrt(norm(ctr)+c.C[3]),v=sub(z0,ctr),d=Math.sqrt(norm(v));if(!d||!(r>0)||r>1e5)continue;
   let delta=r-d,proj=ctr.map((x,i)=>x+v[i]*r/d);for(let ratio of [1e-5,.002,.08]){let z=proj.map((x,i)=>x+v[i]/d*delta*ratio);push(z,"sphere",Math.abs(delta),w)}
 }
 for(let Q of old3){let a=X[Q[0]],b=X[Q[1]],c=X[Q[2]],v=cross(sub(b,a),sub(c,a)),d=norm(v),side=dot(v,sub(z0,a)),nplus=0,nminus=0;for(let i of O)if(!Q.includes(i)){if(dot(v,sub(X[i],a))>0)nplus++;else nminus++}if(Math.min(nplus,nminus)>1||!d)continue;for(let ratio of [.0001,.01,.10])push(z0.map((x,i)=>x-(1+ratio)*v[i]*side/d),"plane",Math.abs(side)/Math.sqrt(d),0)}
 candidates.sort((a,b)=>b.wt-a.wt||a.cost-b.cost);
 return{now,candidates,E}
}
function better(a,b){return a.holes<b.holes||a.holes===b.holes&&a.triples>b.triples}
let origin=make(P,n-1).now,cand=[],single=[];
for(let j of V){let {now,candidates,E}=make(P,j),A=[];for(let x of candidates.slice(0,opt.perPoint||100)){let r=E(x.z);if(r.holes<1e9)A.push({...r,j,z:x.z,kind:x.kind,wt:x.wt,cost:x.cost})}A.sort((a,b)=>a.holes-b.holes||b.triples-a.triples||a.cost-b.cost);let S=[];for(let a of A){if(S.every(q=>norm(sub(a.z,q.z))>1e-12)){S.push(a);if(S.length>=(opt.keep||8))break}}cand.push(S);single.push(S.map(a=>[a.holes,a.triples,a.wt,a.cost]));}
let Q5=ch(V,5),cnt=new Uint16Array(1<<n),parts=V.map(j=>Q5.map((q,i)=>q.includes(j)?i:-1).filter(i=>i>=0)),qmask=Q5.map(bit),N=P.map(norm),stats={singleCalls:calls,pairs:0,degenerate:0};
function sc(Q,X,NN){let L=Q.map((_,j)=>(j%2?-1:1)*ori(...Q.filter((_,i)=>i!==j).map(i=>X[i]))),g=L.reduce((s,x,i)=>s+x*NN[Q[i]],0);if(L.some(x=>!x)||!g)return -1;return bit(Q.filter((_,i)=>L[i]*g>0))}
function mark(A,i,S,delta){if(S<0)return;let k=pc(S);if(k===3)A[S]+=delta;else if(k===2)for(let v=0;v<n;v++)if(!(qmask[i]&(1<<v)))A[S|1<<v]+=delta}
const old=Q5.map((q,i)=>sc(q,P,N));for(let i=0;i<Q5.length;i++)mark(cnt,i,old[i],1);
function pre(a){let X=P.slice();X[a.j]=a.z;let NN=N.slice();NN[a.j]=norm(a.z);let d=new Map(),Z=new Int32Array(Q5.length).fill(-2);for(let i of parts[a.j]){let s=sc(Q5[i],X,NN);if(s<0)return null;Z[i]=s;if(s!==old[i]){let L=Affect(qmask[i],old[i]),R=Affect(qmask[i],s);for(let t of L)d.set(t,(d.get(t)||0)-1);for(let t of R)d.set(t,(d.get(t)||0)+1)}}return{...a,Z,d:[...d].filter(x=>x[1])}}
cand=cand.map(A=>A.map(pre).filter(Boolean));let best={holes:origin.holes,triples:origin.triples,P:P.map(p=>p.slice())},B=new Int16Array(1<<n),bestRecord=null;
for(let j=0;j<n;j++)for(let k=j+1;k<n;k++){let both=parts[j].filter(i=>Q5[i].includes(k));for(let a of cand[j])for(let b of cand[k]){
 stats.pairs++;B.set(cnt);for(let [t,d]of a.d)B[t]+=d;for(let [t,d]of b.d)B[t]+=d;let X=P.slice(),NN=N.slice();X[j]=a.z;X[k]=b.z;NN[j]=norm(a.z);NN[k]=norm(b.z);let ok=true;for(let i of both){let s=sc(Q5[i],X,NN);if(s<0){ok=false;break}if(a.Z[i]===old[i]&&b.Z[i]===old[i]&&s===old[i])continue;mark(B,i,a.Z[i],-1);mark(B,i,b.Z[i],-1);mark(B,i,old[i],1);mark(B,i,s,1)}if(!ok){stats.degenerate++;continue}
 let h=0,tt=0;for(let [W,L]of F)if(L.every(t=>B[t]>0))h++;for(let t of T)if(B[t]===0)tt++;if(h<best.holes||h===best.holes&&tt>best.triples){best={holes:h,triples:tt,P:X.map(p=>p.slice())};bestRecord={a:{j,z:a.z,kind:a.kind,holes:a.holes},b:{k,z:b.z,kind:b.kind,holes:b.holes}};notify({best:[h,tt],j,k,pairs:stats.pairs})}
}}
return{best,bestRecord,stats,single}
}