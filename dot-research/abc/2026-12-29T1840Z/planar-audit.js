function audit2(I){
 const bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},choose=(A,k)=>{let res=[];function rec(i,T){if(T.length===k){res.push(T.slice());return}for(let j=i;j<=A.length-(k-T.length);j++){T.push(A[j]);rec(j+1,T);T.pop()}}rec(0,[]);return res},sub=(a,b)=>a.map((x,i)=>x-b[i]),det2=(a,b)=>a[0]*b[1]-a[1]*b[0],det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c)=>det2(sub(b,a),sub(c,a)),out=[];
 for(let item of I){let P=item.P.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),N=P.map(p=>p.reduce((a,x)=>a+x*x,0n)),L=P.map((p,i)=>p.concat(N[i])),all=(1<<n)-1,stat={key:item.key,orientation:0,power:0,circuits:0,traceChecks:0,deletionChecks:0,target:null};
 function cat(A){let S=Array.from({length:5},()=>new Set());for(let Q of choose(A,3)){let [a,b,c]=Q,M=bit(Q),u=sub(L[b],L[a]),v=sub(L[c],L[a]),D=ori(P[a],P[b],P[c]);stat.orientation++;if(!D)throw Error("zero orient "+item.key);let inside=0;for(let j of A)if(!(M&(1<<j))){let w=det3(u,v,sub(L[j],L[a]));stat.power++;if(!w)throw Error("zero circle "+item.key);if(w*D<0n)inside|=1<<j}
 for(let m=M;;m=(m-1)&M){let t=m|inside,k=pc(t);if(k>=2&&k<=4)S[k].add(t);if(!m)break}}
 return S}
 let full=cat(V),del=V.map(i=>cat(V.filter(j=>j!==i))),families=new Map();
 for(let Q of choose(V,4)){let C=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j])));if(C.some(x=>!x)||C.reduce((s,x)=>s+x,0n)||[0,1].some(k=>C.reduce((s,x,i)=>s+x*P[Q[i]][k],0n)))throw Error("bad circuit");let moment=C.reduce((s,x,i)=>s+x*N[Q[i]],0n);if(!moment)throw Error("zero moment");let A=0,B=0;for(let i=0;i<4;i++){if(C[i]*moment>0n)A|=1<<Q[i];else B|=1<<Q[i]}if(pc(A)<2)throw Error("Jensen");families.has(A)||families.set(A,[]);families.get(A).push(B);stat.circuits++}
 let block=t=>{let E=[];for(let x=t;x;x=(x-1)&t)for(let y of families.get(x)||[])if(!(y&t))E.push(y);return E};
 for(let k=2;k<=4;k++)for(let T of choose(V,k).map(bit)){let B=block(T);stat.traceChecks++;if((B.length===0)!==full[k].has(T))throw Error("trace check");if(k===3){let U=B.reduce((s,b)=>s&b,all^T),p=choose(V.filter(i=>T&(1<<i)),2).map(bit).filter(m=>full[2].has(m)).length;if(B.length&&pc(U)>(p===0||p===3?1:2))throw Error("2D profile");
 for(let i of V)if(!(T&(1<<i))){let z=!B.length||!!(U&(1<<i));stat.deletionChecks++;if(z!==del[i][3].has(T)||B.length&&z!==full[4].has(T|(1<<i)))throw Error("delete discrepancy")}
 if(T===bit(item.target)){stat.target={pairCount:p,missing:!full[3].has(T),unlock:U,count:pc(U),blockers:B};if(p!==item.expectP||!B.length||pc(U)!==item.expectU)throw Error("target failure")}}}
 out.push(stat);
 }return out;
}
const fs=require('fs');console.log(JSON.stringify(audit2(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
