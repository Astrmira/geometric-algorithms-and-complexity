function verifyH16Events(I){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},choose=(A,k)=>{let S=[];function r(i,T){if(T.length===k){S.push(T.slice());return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);r(j+1,T);T.pop()}}r(0,[]);return S},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),out=[];
 function catalog(P){P=P.map(p=>p.map(BigInt));let n=P.length,V=Array.from({length:n},(_,i)=>i),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),L=P.map((p,i)=>p.concat(N[i])),T=new Set(),families=new Map(),orientation=[],lift=[],power=0;
 for(let Q of choose(V,4)){let D=ori(...Q.map(i=>P[i]));if(!D)throw Error("zero orientation");orientation.push(D>0n?1:-1);let R=Q.slice(1).map(i=>sub(L[i],L[Q[0]])),M=bit(Q),inside=0;for(let i of V)if(!(M&(1<<i))){let rows=R.concat([sub(L[i],L[Q[0]])]),det4=rows.reduce((s,row,k)=>s+(k%2?1n:-1n)*row[3]*det(...rows.filter((_,j)=>j!==k).map(r=>r.slice(0,3))),0n);if(!det4)throw Error("zero lift power");power++;if(D*det4<0n)inside|=1<<i;}for(let m=M;;m=(m-1)&M){T.add(m|inside);if(!m)break}}
 for(let Q of choose(V,5)){let C=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j]))),h=C.reduce((s,c,i)=>s+c*N[Q[i]],0n);if(!h)throw Error("zero circuit");let A=0,B=0;for(let i=0;i<5;i++)if(C[i]*h>0n)A|=1<<Q[i];else B|=1<<Q[i];families.set(A,(families.get(A)||[]).concat([B]));lift.push({Q:bit(Q),forbid:A,block:B})}
 for(let t=0;t<(1<<n);t++){if(pc(t)>4)continue;let forbidden=false;for(let m=t;m;m=(m-1)&t)if((families.get(m)||[]).some(b=>!(b&t))){forbidden=true;break}if(forbidden===T.has(t))throw Error("trace mismatch")}
 return {T,orientation,lift,power};
 }

 for(let E of I.events){
 let P=I.base.map(p=>p.map(BigInt)),V=Array.from({length:P.length},(_,i)=>i),l=E.l,dr=E.dr.map(BigInt),den=BigInt(E.den),lo=BigInt(E.lo),hi=BigInt(E.hi),h=hi-lo,abs=x=>x<0n?-x:x,C=bit(E.Q),stat={Q:E.Q,l,lo:E.lo,hi:E.hi,den:E.den,orientation:0,lift:0,inside:[],added:[],removed:[]};
 function X(Q,t){return Q.map(i=>P[i].map((x,j)=>x+(i===l?BigInt(t)*dr[j]:0n)))}
 let f4=(Q,t)=>ori(...X(Q,t)),f5=(Q,t)=>{let A=X(Q,t),N=A.map(p=>p.reduce((s,x)=>s+x*x,0n)),co=A.map((_,i)=>(i%2?-1n:1n)*ori(...A.filter((_,j)=>i!==j)));return co.reduce((s,x,i)=>s+x*N[i],0n)};
 let F=(a,b,c,k)=>a*k*k+b*den*k+c*den*den,G=(a,b,k)=>2n*a*k+b*den;
 for(let Q of choose(V,4)){if(!Q.includes(l))continue;let c=f4(Q,0),b=f4(Q,1)-c;if(f4(Q,-1)!==c-b||abs(F(0n,b,c,lo))<=abs(G(0n,b,lo))*h)throw Error("orientation not isolated");stat.orientation++}
 for(let Q of choose(V,5)){if(!Q.includes(l))continue;let p=f5(Q,1),m=f5(Q,-1),c=f5(Q,0),a=(p+m)/2n-c,b=(p-m)/2n;if(2n*(a+c)!==p+m||2n*b!==p-m)throw Error("polynomial degree");let fa=F(a,b,c,lo),fb=F(a,b,c,hi),g=G(a,b,lo);if(bit(Q)===C){if(fa*fb>=0n||abs(g)<=2n*abs(a)*h)throw Error("target not uniquely crossing");stat.coeff=[a,b,c].map(String);stat.endpointValues=[fa,fb].map(String)}else if(abs(fa)<=abs(g)*h+abs(a)*h*h)throw Error("other event");stat.lift++}
 let Q=E.Q.filter(i=>i!==l),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),Z=P.map((p,i)=>p.concat([N[i]])),D=ori(...Q.map(i=>P[i])),R=Q.slice(1).map(i=>sub(Z[i],Z[Q[0]]));
 for(let i of V)if(!(C&(1<<i))){let rows=R.concat([sub(Z[i],Z[Q[0]])]),q=rows.reduce((s,row,k)=>s+(k%2?1n:-1n)*row[3]*det(...rows.filter((_,j)=>j!==k).map(r=>r.slice(0,3))),0n);if(!q)throw Error("extra contact");if(q*D<0n)stat.inside.push(i)}
 if(stat.inside.join()!==E.I.join())throw Error("I mismatch");
 let stock=k=>P.map((p,i)=>p.map((x,j)=>String(x*den+(i===l?k*dr[j]:0n)))),L=catalog(stock(lo)),Rr=catalog(stock(hi)),dif=L.lift.filter((l,i)=>l.forbid!==Rr.lift[i].forbid);
 if(dif.length!==1||dif[0].Q!==C||L.orientation.join()!==Rr.orientation.join())throw Error("not one circuit");
 let added=[...Rr.T].filter(m=>!L.T.has(m)),removed=[...L.T].filter(m=>!Rr.T.has(m));if(added.length!==1||removed.length!==1)throw Error("not a trace swap");let B=bit(stat.inside);if((added[0]&removed[0])!==B||((added[0]|removed[0])&~B)!==C)throw Error("trace sides mismatch");
 stat.added=added;stat.removed=removed;stat.traceTotalBefore=L.T.size;stat.traceTotalAfter=Rr.T.size;stat.pairBefore=[...L.T].filter(t=>pc(t)===2).length;stat.pairAfter=[...Rr.T].filter(t=>pc(t)===2).length;stat.power=L.power+Rr.power;
 let safe=X=>{let Ts=[...X.T].filter(t=>pc(t)===3);return choose(V,5).map(bit).filter(m=>!Ts.some(t=>(m&t)===t))},a=safe(L),b=safe(Rr);stat.safeBefore=a.length;stat.safeAfter=b.length;stat.newSafe=b.filter(m=>!a.includes(m));stat.removedSafe=a.filter(m=>!b.includes(m));
 let changed=pc(added[0])===3?added[0]:removed[0];
 if(stat.safeBefore!==E.oldSafe||stat.safeAfter!==E.newSafe||stat.pairBefore!==E.oldPairs||stat.pairAfter!==E.newPairs||!stat.newSafe.concat(stat.removedSafe).every(m=>(m&changed)===changed))throw Error("safe delta mismatch");
 out.push(stat);
 }return out;}
const fs=require("fs");console.log(JSON.stringify(verifyH16Events(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2));
