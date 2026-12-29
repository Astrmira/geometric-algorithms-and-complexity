function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(),tets=[], hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 if(neg===0)tets.push(M);for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,tets,hull:[...hull].sort((a,b)=>a-b)};
}
function exactMarginAudit(I){
 let choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},diff=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(diff(b,a),diff(c,a),diff(d,a)),norm=p=>p.reduce((s,x)=>s+x*x,0n),out=[];
 for(let item of I){let P=item.P.map(p=>p.map(BigInt)),V=Array.from({length:P.length},(_,i)=>i),N=P.map(norm),C=sphereCatalog(item.P),truth=new Set(C.triples),Tri=choose(V,3).map(bit),B=new Map(),stat={key:item.key,n:P.length,circuits:0,finite:0,unbounded:0,negative:0,positive:0,marginChecks:0,centerChecks:0,gradientChecks:0,safe5:0,minPositive:null,maxPositive:null,actualSafe:C.safe.length,actualPairs:C.pairs.length,actualTriples:C.triples.length};
 function relation(Q){return Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((p,j)=>i!==j)))}
 for(let Q of choose(V,5)){let L=relation(Q.map(i=>P[i]));if(L.some(x=>!x))throw Error("zero cofactor");let S=bit(Q.filter((_,i)=>L[i]>0n)),U=bit(Q.filter((_,i)=>L[i]<0n)),M=S|U,D=L.reduce((s,x,i)=>s+x*N[Q[i]],0n),mass=L.filter(x=>x>0n).reduce((a,b)=>a+b,0n);if(!D)throw Error("zero lift");stat.circuits++;
 for(let [T,sign] of [[S,1n],[U,-1n]]){let k=pc(T);if(k>3)continue;for(let W of choose(V.filter(i=>!(M&(1<<i))),3-k)){let t=T|bit(W),num=sign*D,b=B.get(t);if(!b||num*b.den>b.num*mass)B.set(t,{num,den:mass,Q,L:L.map(x=>sign*x),S:T});}}
 }
 for(let T of Tri){let rec=B.get(T),trueT=truth.has(T);if(!rec){if(!trueT)throw Error("unbounded but false");stat.unbounded++;continue}stat.finite++;let {num,den,Q,L,S}=rec;if((num<0n)!==trueT)throw Error("margin truth discrepancy");if(num>0n){stat.positive++;if(!stat.minPositive||num*BigInt(stat.minPositive[1])<BigInt(stat.minPositive[0])*den)stat.minPositive=[String(num),String(den)];if(!stat.maxPositive||num*BigInt(stat.maxPositive[1])>BigInt(stat.maxPositive[0])*den)stat.maxPositive=[String(num),String(den)];}else stat.negative++;
 let pos=Q.filter((_,i)=>L[i]>0n),neg=Q.filter((_,i)=>L[i]<0n),rows=[],rhs=[];for(let A of [pos,neg])for(let i of A.slice(1)){rows.push(diff(P[i],P[A[0]]));rhs.push(N[i]-N[A[0]])}let D=det(...rows),K=[0,1,2].map(k=>det(...rows.map((r,i)=>r.map((x,j)=>j===k?rhs[i]:x))));if(!D)throw Error("singular center");if(D<0n){D=-D;K=K.map(x=>-x)}
 let scores=V.map(i=>N[i]*D-K.reduce((s,x,j)=>s+x*P[i][j],0n)),max=null,min=null;for(let i of V){let s=scores[i];if(T&(1<<i)){if(max===null||s>max)max=s}else if(min===null||s<min)min=s;}
 if(pos.some(i=>scores[i]!==max)||neg.some(i=>scores[i]!==min)||(max-min)*den!==num*D)throw Error("primal center mismatch");stat.centerChecks++;stat.marginChecks++;
 if(item.gradient!==false){ // exact polynomial derivative per supported coordinate, not a finite-difference approximation
  let X=Q.map(i=>P[i]),raw=relation(X),sg=raw[0]*L[0]>0n?1n:-1n;
  for(let j=0;j<5;j++)for(let k=0;k<3;k++){
  let f=t=>{let Y=X.map((p,i)=>p.map((x,l)=>x+(i===j&&l===k?t:0n))),A=relation(Y).map(x=>sg*x),Delta=A.reduce((s,x,i)=>s+x*norm(Y[i]),0n),mass=A.reduce((s,x,i)=>s+(L[i]>0n?x:0n),0n);return [Delta,mass]};
  let f0=f(0n),a=f(1n),b=f(-1n),dn=a[0]-b[0],dm=a[1]-b[1];if(f0[0]!==num||f0[1]!==den||dn%2n||dm%2n)throw Error("derivative setup");let left=(dn/2n*den-num*dm/2n)*D,right=L[j]*den*(2n*P[Q[j]][k]*D-K[k]);if(left!==right)throw Error("exact derivative mismatch");stat.gradientChecks++;
  }
 }
 }
 for(let Q of choose(V,5)){let M=bit(Q),safe=true;for(let T of choose(Q,3).map(bit)){let rec=B.get(T);if(!rec||rec.num<0n){safe=false;break}}if(safe)stat.safe5++}if(stat.safe5!==C.safe.length)throw Error("safe objective mismatch");out.push(stat);
 }
 return out;
}
const fs=require("fs");console.log(JSON.stringify(exactMarginAudit(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2));
