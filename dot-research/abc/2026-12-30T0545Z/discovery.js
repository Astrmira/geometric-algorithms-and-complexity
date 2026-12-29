function generalSatPathSearch(Praw,cores,opt={}){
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
 return{now,candidates,E,dyn,X}
}
function better(a,b){return a.holes<b.holes||a.holes===b.holes&&a.triples>b.triples}
let U=P.map(p=>{let r=norm(p);return p.map(x=>2*x/(1+r)).concat([(r-1)/(1+r)])}),dot4=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm4=a=>dot4(a,a),sub4=(a,b)=>a.map((x,i)=>x-b[i]),sphereAt=(b,y)=>{let v=sub4(y,b),L=-2*dot4(b,v)/norm4(v);return b.map((x,i)=>x+L*v[i])},stereo=u=>u.slice(0,3).map(x=>x/(1-u[3])),old=make(P,n-1).now,best={holes:old.holes,triples:old.triples,P:P.map(p=>p.slice())},stats={paths:0,roots:0,eval:0,invalid:0,improvements:0},record=[],weights=[[1,1,1],[6,1,1],[1,6,1],[1,1,6],[3,2,1],[3,1,2],[2,3,1],[1,3,2],[2,1,3],[1,2,3],[20,1,1],[1,20,1],[1,1,20]];
function roots(c,b,a){
 let s=Math.max(Math.abs(c),Math.abs(b),Math.abs(a));if(!s)return [];a/=s;b/=s;c/=s;if(Math.abs(a)<1e-12)return Math.abs(b)<1e-12?[]:[-c/b];let D=b*b-4*a*c;if(D< -1e-12)return [];let r=Math.sqrt(Math.max(0,D)),q=-.5*(b+(b>=0?r:-r));return q===0?[-b/(2*a)]:[q/a,c/q];
}
function forms(M){let R=[];for(let c of M.dyn)if(c.ni<=1)R.push([1-c.C[3],-c.C[0],-c.C[1],-c.C[2],1+c.C[3]]);let X=M.X;for(let Q of old3){let a=X[Q[0]],b=X[Q[1]],c=X[Q[2]],v=cross(sub(b,a),sub(c,a)),B=-dot(v,a),p=0,m=0;for(let i of O)if(!Q.includes(i)){if(dot(v,X[i])+B>0)p++;else m++}if(Math.min(p,m)<=1)R.push([B,v[0],v[1],v[2],-B])}R.push([1,0,0,0,-1]);return R}
for(let c of cores){let A=V.filter(i=>c.A&1<<i),E=V.filter(i=>c.E&1<<i);for(let j of A){let M=make(P,j),form=forms(M),a=U[j];for(let k of A.filter(i=>i!==j)){let b=U[k],other=A.filter(i=>i!==j&&i!==k),Ws=E.length===3?[[1,1,1],[20,1,1],[1,20,1],[1,1,20],[3,2,1]]:[[1,1],[6,1],[1,6],[20,1],[1,20]],T=other.length?[.002,.01,.05,.15]:[0];for(let W of Ws)for(let t of T){let w=E.reduce((s,i,k)=>s.map((x,l)=>x+W[k]*U[i][l]),[0,0,0,0]).map(x=>x/W.reduce((s,x)=>s+x,0));if(other.length){let c=other.reduce((s,i)=>s.map((x,l)=>x+U[i][l]),[0,0,0,0]).map(x=>x/other.length);w=w.map((x,l)=>(1+t)*x-t*c[l]);if(norm4(w)>=1-1e-12)continue}stats.paths++;let x=sphereAt(b,w),F=sub4(a,b),G=sub4(x,a),A0=norm4(F),A1=2*dot4(F,G),A2=norm4(G),B0=dot4(b,F),B1=dot4(b,G),R=[0,1,1.5,2];
 for(let q of form){let v=q.slice(1),d=q[0]+dot4(v,b),u0=dot4(v,F),u1=dot4(v,G),z0=d*A0-2*B0*u0,z1=d*A1-2*(B0*u1+B1*u0),z2=d*A2-2*B1*u1;for(let s of roots(z0,z1,z2))if(s>1e-10&&s<2-1e-10)R.push(s)}
 R.sort((a,b)=>a-b);R=R.filter((x,i)=>i===0||x-R[i-1]>1e-9);stats.roots+=R.length-2;for(let i=0;i<R.length-1;i++){let s=(R[i]+R[i+1])/2,y=a.map((x,k)=>x+s*G[k]),p=stereo(sphereAt(b,y));if(p.some(x=>!Number.isFinite(x)||Math.abs(x)>1e8)){stats.invalid++;continue}let r=M.E(p);stats.eval++;if(r.holes>=1e9){stats.invalid++;continue}if(r.holes<best.holes||r.holes===best.holes&&r.triples>best.triples){let Z=P.map(p=>p.slice());Z[j]=p;best={...r,P:Z,j,k,A,E,W,t,s,interval:[R[i],R[i+1]]};record.push(best);stats.improvements++;notify({holes:r.holes,triples:r.triples,j,k,A,E,W,t,s,paths:stats.paths,eval:stats.eval})}}
 if(!best.holes)return{best,record,stats}
}}}}
return{best,record,stats,calls}
}
