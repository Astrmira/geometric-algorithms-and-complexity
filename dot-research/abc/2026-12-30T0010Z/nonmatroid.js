function nonmatroidControl(A,B){
const A12=A, X=[0,1,2,69].map(i=>B[i]),n=16,V=Array.from({length:n},(_,i)=>i),choose=(V,k)=>{let a=[];function f(i,S){if(S.length===k){a.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return a},bit=q=>q.reduce((m,i)=>m|1<<i,0),sub=(a,b)=>a.map((x,i)=>x-b[i]),d=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),o=(a,b,c,e)=>d(sub(b,a),sub(c,a),sub(e,a)),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},P=A.concat(X).map(p=>p.map(BigInt)),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),C=[];
let stats={circuit:0,degenerate:0,substations:0,negativeFiveChecks:0,baseMinimum:null};
for(let Q of choose(V,5)){let L=Q.map((_,i)=>(i%2?-1n:1n)*o(...Q.filter((_,j)=>i!==j).map(j=>P[j]))),g=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);stats.circuit++;if(!g||L.some(x=>!x)){stats.degenerate++;continue};let S=bit(Q.filter((_,i)=>L[i]*g>0n)),U=bit(Q),k=pc(S);if(k===3||k===2)C.push([U,S,k===3?[S]:V.filter(i=>!(U&1<<i)).map(i=>S|1<<i)])}
if(stats.degenerate)throw Error("nongp full 16");
const five=choose(V,5).map(q=>[bit(q),choose(q,3).map(bit)]),Neg=[(1<<13)|(1<<15),(1<<14)|(1<<15)],Pos=[(1<<12)|(1<<15),(1<<12)|(1<<13)|(1<<14)],M=new Uint8Array(1<<16);
function witness(U){M.fill(0);for(let [Q,S,T]of C)if((Q&U)===Q)for(let t of T)if((t&U)===t)M[t]=1;for(let [w,L]of five)if((w&U)===w){stats.negativeFiveChecks++;if(L.every(t=>M[t]))return w}return null}
let R=[];for(let k=3;k<=12;k++){let count=0;for(let a of choose(V.slice(0,12),k)){let u=bit(a),w=Neg.map(v=>witness(u|v));stats.substations++;if(w.every(x=>x!==null)){count++;R.push({a,w})}}if(count){stats.baseMinimum=k;break}}
return {stats,R,whole:{Pos:Pos.map(v=>witness(4095|v)),Neg:Neg.map(v=>witness(4095|v))},X,A:A12}
}