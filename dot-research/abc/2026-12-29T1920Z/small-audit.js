function eventAudit(I){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},choose=(A,k)=>{let S=[];function r(i,T){if(T.length===k){S.push(T.slice());return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);r(j+1,T);T.pop()}}r(0,[]);return S},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),out=[];
 function catalog(P){P=P.map(p=>p.map(BigInt));let n=P.length,V=Array.from({length:n},(_,i)=>i),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),L=P.map((p,i)=>p.concat(N[i])),T=new Set(),families=new Map(),orientation=[],lift=[],power=0;
 for(let Q of choose(V,4)){let D=ori(...Q.map(i=>P[i]));if(!D)throw Error("zero orientation");orientation.push(D>0n?1:-1);let R=Q.slice(1).map(i=>sub(L[i],L[Q[0]])),M=bit(Q),inside=0;for(let i of V)if(!(M&(1<<i))){let rows=R.concat([sub(L[i],L[Q[0]])]),det4=rows.reduce((s,row,k)=>s+(k%2?1n:-1n)*row[3]*det(...rows.filter((_,j)=>j!==k).map(r=>r.slice(0,3))),0n);if(!det4)throw Error("zero lift power");power++;if(D*det4<0n)inside|=1<<i;}for(let m=M;;m=(m-1)&M){T.add(m|inside);if(!m)break}}
 for(let Q of choose(V,5)){let C=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j]))),h=C.reduce((s,c,i)=>s+c*N[Q[i]],0n);if(!h)throw Error("zero circuit");let A=0,B=0;for(let i=0;i<5;i++)if(C[i]*h>0n)A|=1<<Q[i];else B|=1<<Q[i];families.set(A,(families.get(A)||[]).concat([B]));lift.push({Q:bit(Q),forbid:A,block:B})}
 for(let t=0;t<(1<<n);t++){let forbidden=false;for(let m=t;m;m=(m-1)&t)if((families.get(m)||[]).some(b=>!(b&t))){forbidden=true;break}if(forbidden===T.has(t))throw Error("trace mismatch")}
 return {T,orientation,lift,power};
 }
 for(let item of I){let [B,A]=[item.B,item.A],I0=item.inside,maskC=bit(A.concat(B)),maskA=bit(A),maskB=bit(B),M=bit(I0),P=item.P;
 let plus=P.map(p=>p.slice()),minus=P.map(p=>p.slice());plus[0][2]++;minus[0][2]--;
 let L=catalog(plus),R=catalog(minus);if(L.orientation.join()!==R.orientation.join())throw Error("orientation changes");let dif=L.lift.filter((l,i)=>l.forbid!==R.lift[i].forbid);if(dif.length!==1||dif[0].Q!==maskC||dif[0].forbid!==maskA)throw Error("not isolated event");
 let added=[...R.T].filter(m=>!L.T.has(m)),removed=[...L.T].filter(m=>!R.T.has(m));if(added.join()!==(M|maskA).toString()||removed.join()!==(M|maskB).toString())throw Error("trace mutation failure");
 let safe=(X,n)=>choose(Array.from({length:n},(_,i)=>i),5).map(bit).filter(m=>![...X.T].some(t=>pc(t)===3&&(t&m)===t)),a=safe(L,P.length),b=safe(R,P.length);
 let before=L.T.size,after=R.T.size;
 out.push({key:item.key,n:P.length,inside:I0,circuitDiff:dif,added,removed,exactTracesBefore:before,exactTracesAfter:after,safe5Before:a.length,safe5After:b.length,newSafe5:b.filter(m=>!a.includes(m)),removedSafe5:a.filter(m=>!b.includes(m)),powers:L.power+R.power});
 }return out;
}
function isolate(I){
 let sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),choose=(A,k)=>{let S=[];function r(i,T){if(T.length===k){S.push(T.slice());return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);r(j+1,T);T.pop()}}r(0,[]);return S},abs=x=>x<0n?-x:x,out=[];
 for(let item of I){let P=item.P.map(p=>p.map(BigInt)),V=Array.from({length:P.length},(_,i)=>i),Cmask=31,bit=A=>A.reduce((m,i)=>m|(1<<i),0);let f=(Q,t)=>{let X=Q.map(i=>P[i].map((x,j)=>x+(i===0&&j===2?BigInt(t):0n))),N=X.map(p=>p.reduce((s,x)=>s+x*x,0n));let c=X.map((_,i)=>(i%2?-1n:1n)*ori(...X.filter((p,j)=>i!==j)));return c.reduce((s,x,i)=>s+x*N[i],0n)};
 let orient=0,lift=0,eventCoeff=null,minMargins=[];for(let Q of choose(V,4)){let fm=t=>ori(...Q.map(i=>P[i].map((x,j)=>x+(i===0&&j===2?BigInt(t):0n))));let c=fm(0),b=fm(1)-c;if(abs(c)<=abs(b)||fm(-1)!==c-b)throw Error("orientation not stable");orient++}
 for(let Q of choose(V,5)){let p=f(Q,1),m=f(Q,-1),c=f(Q,0),a=(p+m)/2n-c,b=(p-m)/2n;if(2n*(a+c)!==p+m||2n*b!==p-m)throw Error("noninteger coeff");if(bit(Q)===Cmask){if(c!==0n||abs(b)<=abs(a))throw Error("event not unique");eventCoeff=[a,b,c].map(String)}else if(abs(c)<=abs(a)+abs(b))throw Error("isolation margin failed");lift++}
 let R0=10000n**2n,inside=V.filter(i=>i>=5&&P[i].reduce((s,x)=>s+x*x,0n)<R0);if(inside.join()!==item.inside.join()||V.some(i=>i>=5&&P[i].reduce((s,x)=>s+x*x,0n)===R0))throw Error("event interior");
 out.push({key:item.key,orientPolynomials:orient,liftPolynomials:lift,eventCoeff,inside});
 }return out;
}
function coplanarAudit(I){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;for(;m;m&=m-1)r++;return r},choose=(A,k)=>{let S=[];function r(i,T){if(T.length===k){S.push(T.slice());return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);r(j+1,T);T.pop()}}r(0,[]);return S},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),out=[];
 function catalog(P){P=P.map(p=>p.map(BigInt));let n=P.length,V=Array.from({length:n},(_,i)=>i),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),L=P.map((p,i)=>p.concat(N[i])),T=new Set(),families=new Map(),orientation=[],lift=[],power=0;
 for(let Q of choose(V,4)){let D=ori(...Q.map(i=>P[i]));if(!D)throw Error("zero orientation");orientation.push(D>0n?1:-1);let R=Q.slice(1).map(i=>sub(L[i],L[Q[0]])),M=bit(Q),inside=0;for(let i of V)if(!(M&(1<<i))){let rows=R.concat([sub(L[i],L[Q[0]])]),det4=rows.reduce((s,row,k)=>s+(k%2?1n:-1n)*row[3]*det(...rows.filter((_,j)=>j!==k).map(r=>r.slice(0,3))),0n);if(!det4)throw Error("zero lift power");power++;if(D*det4<0n)inside|=1<<i;}for(let m=M;;m=(m-1)&M){T.add(m|inside);if(!m)break}}
 for(let Q of choose(V,5)){let C=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j]))),h=C.reduce((s,c,i)=>s+c*N[Q[i]],0n);if(!h)throw Error("zero circuit");let A=0,B=0;for(let i=0;i<5;i++)if(C[i]*h>0n)A|=1<<Q[i];else B|=1<<Q[i];families.set(A,(families.get(A)||[]).concat([B]));lift.push({Q:bit(Q),forbid:A,block:B})}
 for(let t=0;t<(1<<n);t++){let forbidden=false;for(let m=t;m;m=(m-1)&t)if((families.get(m)||[]).some(b=>!(b&t))){forbidden=true;break}if(forbidden===T.has(t))throw Error("trace mismatch")}
 return {T,orientation,lift,power};
 }

 for(let item of I){let P=item.P,n=P.length,V=Array.from({length:n},(_,i)=>i),C=15,S=bit(item.S),plus=P.map(p=>p.slice()),minus=P.map(p=>p.slice());plus[0][2]++;minus[0][2]--;
 let L=catalog(plus),R=catalog(minus),Q4=choose(V,4).map(bit),diffOrient=Q4.filter((q,j)=>L.orientation[j]!==R.orientation[j]);if(diffOrient.join()!=="15")throw Error("wrong orient changes");
 let dif=L.lift.filter((l,i)=>l.forbid!==R.lift[i].forbid);if(dif.length!==n-4||dif.some(l=>(l.Q&C)!==C||(l.forbid&C)!==S))throw Error("wrong circuit changes");
 let positive=bit(V.filter(i=>i>=4&&P[i][2]>0)),negative=bit(V.filter(i=>i>=4&&P[i][2]<0)),expected=[S|positive,S|negative].sort((a,b)=>a-b);
 let add=[...R.T].filter(m=>!L.T.has(m)),rem=[...L.T].filter(m=>!R.T.has(m));if(add.length!==1||rem.length!==1||[...add,...rem].sort((a,b)=>a-b).join()!==expected.join())throw Error("trace swap mismatch");
 let safe=(X)=>choose(V,5).map(bit).filter(m=>![...X.T].some(t=>pc(t)===3&&(t&m)===t)),a=safe(L),b=safe(R);
 out.push({key:item.key,n,S,positive,negative,changedCircuits:dif.length,added:add,removed:rem,traceCount:L.T.size,safe5Before:a.length,safe5After:b.length,newSafe5:b.filter(m=>!a.includes(m)),removedSafe5:a.filter(m=>!b.includes(m)),power:L.power+R.power});
 }return out;}
function isolateCop(I){
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),ori2=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),choose=(A,k)=>{let S=[];function r(i,T){if(T.length===k){S.push(T.slice());return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);r(j+1,T);T.pop()}}r(0,[]);return S},abs=x=>x<0n?-x:x,bit=A=>A.reduce((m,i)=>m|(1<<i),0),out=[];
 for(let item of I){let P=item.P.map(p=>p.map(BigInt)),V=Array.from({length:P.length},(_,i)=>i);let f=(Q,t)=>{let X=Q.map(i=>P[i].map((x,j)=>x+(i===0&&j===2?BigInt(t):0n))),N=X.map(p=>p.reduce((s,x)=>s+x*x,0n));let c=X.map((_,i)=>(i%2?-1n:1n)*ori(...X.filter((p,j)=>i!==j)));return c.reduce((s,x,i)=>s+x*N[i],0n)};
 let orient=0,lift=0,eventSlope=null;for(let Q of choose(V,4)){let fm=t=>ori(...Q.map(i=>P[i].map((x,j)=>x+(i===0&&j===2?BigInt(t):0n))));let c=fm(0),b=fm(1)-c;if(fm(-1)!==c-b)throw Error("not affine");if(bit(Q)===15){if(c||!b)throw Error("not isolated flat");eventSlope=String(b)}else if(abs(c)<=abs(b))throw Error("other flat");orient++}
 for(let Q of choose(V,5)){let p=f(Q,1),m=f(Q,-1),c=f(Q,0),a=(p+m)/2n-c,b=(p-m)/2n;if(2n*(a+c)!==p+m||2n*b!==p-m||abs(c)<=abs(a)+abs(b))throw Error("other sphere");lift++}
 let Q=P.slice(0,4),λ=Q.map((_,i)=>(i%2?-1n:1n)*ori2(...Q.filter((p,j)=>i!==j))),Δ=λ.reduce((s,x,i)=>s+x*Q[i].reduce((s,z)=>s+z*z,0n),0n);if(λ.some(x=>!x)||!Δ||bit(λ.map((x,i)=>x*Δ>0n?i:-1).filter(i=>i>=0))!==bit(item.S)||P.some((p,i)=>i>=4&&!p[2]))throw Error("event plane circuit");
 out.push({key:item.key,orientPolynomials:orient,liftPolynomials:lift,eventSlope,planeCircuit:λ.map(String),planeMoment:String(Δ)});
 }return out;
}
const fs=require("fs"); const I=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));const R={sphere:eventAudit(I.sphere),sphereIsolation:isolate(I.sphere),plane:coplanarAudit(I.plane),planeIsolation:isolateCop(I.plane)};console.log(JSON.stringify(R,null,2));
