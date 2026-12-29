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
let cur=make(P,n-1).now,best={holes:cur.holes,triples:cur.triples,P:P.map(p=>p.slice())},stale=0,seen=new Set(),limit=opt.steps||25;
for(let it=0;it<limit;it++){
 let bank=[];for(let j of V){let {now,candidates,E}=make(P,j);for(let x of candidates.slice(0,opt.perPoint||90)){let r=E(x.z);if(r.holes>=1e9)continue;let key=j+":"+x.z.map(x=>Math.round(1e6*x)).join(",");if(seen.has(key))continue;let e={...r,j,z:x.z,kind:x.kind,wt:x.wt,cost:x.cost,key};bank.push(e)}}
 bank.sort((a,b)=>a.holes-b.holes||b.triples-a.triples||a.cost-b.cost);if(!bank.length)break;
 let move=bank[0];if(move.holes>cur.holes&&stale<2){stale++;let cand=bank.filter(x=>x.holes<=cur.holes+3);if(!cand.length)break;move=cand[Math.floor(rand()*Math.min(cand.length,40))]}
 else if(stale>=2||it%7===6){let cand=bank.filter(x=>x.holes<=bank[0].holes+5);move=cand[Math.floor(rand()*Math.min(cand.length,35))]}
 else if(move.holes===cur.holes&&move.triples<=cur.triples){stale++;let cand=bank.filter(x=>x.holes<=move.holes+1);move=cand[Math.floor(rand()*Math.min(cand.length,20))]}else stale=0;
 P[move.j]=move.z;seen.add(move.key);cur={holes:move.holes,triples:move.triples};steps.push({it,...cur,j:move.j,kind:move.kind,wt:move.wt,cost:move.cost,calls});if(better(cur,best)){best={...cur,P:P.map(p=>p.slice())};notify({it,best:[best.holes,best.triples],calls,j:move.j,kind:move.kind})}if(!best.holes)break
}
return{best,steps,calls}
}