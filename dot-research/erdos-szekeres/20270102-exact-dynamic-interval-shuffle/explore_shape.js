let seed=202701022052;const R=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function word(n){let p=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=R(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
function shape(p){let T=[];for(let x of p){let a=false;for(let r of T){let j=r.findIndex(y=>y>x);if(j<0){r.push(x);a=true;break}[r[j],x]=[x,r[j]]}if(!a)T.push([x])}return T.map(r=>r.length)}
const sum=a=>a.reduce((x,y)=>x+y,0),pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function target(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>Math.max(a[i]||0,b[i]||0))}
function contains(a,b){return b.every((x,i)=>(a[i]||0)>=x)}
function cap(p,low){return p.map((_,t)=>{let s=shape(p.filter(x=>low?x>=t:x<=t));return[s[0]||0,s.length]})}
function tr(p,mask,low,K){let n=p.length,C=Array.from({length:n},()=>[]);for(let t=0;t<n;t++){let P=p.map((v,i)=>[v,i]).filter(([v,i])=>(mask>>i&1)&&(low?v>=t:v<=t));let f=P.map(r=>[r[1]]),e=f.map(a=>a.slice()),q=f.map(a=>a.slice()),r=f.map(a=>a.slice());for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){if(P[j][0]<P[i][0]&&f[j].length+1>f[i].length)f[i]=[...f[j],P[i][1]];else if(P[j][0]>P[i][0]&&e[j].length+1>e[i].length)e[i]=[...e[j],P[i][1]]}for(let i=P.length-1;i>=0;i--)for(let j=i+1;j<P.length;j++){if(P[j][0]>P[i][0]&&q[j].length+1>q[i].length)q[i]=[P[i][1],...q[j]];else if(P[j][0]<P[i][0]&&r[j].length+1>r[i].length)r[i]=[P[i][1],...r[j]]}let[H,W]=K[t];for(let i=0;i<P.length;i++)C[P[i][1]].push(low?[f[i],H,r[i],W]:[q[i],H,e[i],W])}return C}
function pair(L,U){let I=null,J=null;for(let[f,H,p,W]of L)for(let[q,K,e,V]of U){if(f.length+q.length>Math.max(H,K)&&(!I||f.length+q.length<I[0].length+I[1].length))I=[f,q];if(p.length+e.length>Math.max(W,V)&&(!J||p.length+e.length<J[0].length+J[1].length))J=[p,e]}return[I,J]}

function ins(T,x){let U=T.map(a=>a.slice());for(let z of U){let j=z.findIndex(y=>y>x);if(j<0){z.push(x);return U}[z[j],x]=[x,z[j]]}U.push([x]);return U}
function solve(A,B,lim=50000){let a=shape(A),b=shape(B),T=target(a,b),want=sum(T),n=A.length,m=B.length;if(want===n||want===m)return {status:"contained",nodes:0};const CA=cap(A,true),CB=cap(B,false),memo=new Set();let nodes=0,merges=0,subtrials=0;
function touch(){if(++nodes>lim)throw Error("LIMIT")}
function walk(u,v){touch();subtrials++;if(pop(u)+pop(v)<want)return null;let kk=u+","+v;if(memo.has(kk))return null;let X=tr(A,u,true,CA),Y=tr(B,v,false,CB),G=[],wit=null;
for(let i=0;i<n;i++)if(u>>i&1){G[i]=[];for(let j=0;j<m;j++)if(v>>j&1){let[I,J]=pair(X[i],Y[j]);G[i][j]=[!!I,!!J];if(I&&J){let E=[...new Set([...I[0],...J[0]])],F=[...new Set([...I[1],...J[1]])];if(!wit||E.length+F.length<wit[0].length+wit[1].length)wit=[E,F]}}}
if(!wit){let U=A.map((_,i)=>i).filter(i=>u>>i&1),V=B.map((_,i)=>i).filter(i=>v>>i&1);merges++;
let S=[];
function shuffle(i,j,P){touch();let s=P.map(r=>r.length),missing=sum(T.map((v,k)=>Math.max(0,v-(s[k]||0))));if(missing>U.length-i+V.length-j)return null;if(i===U.length&&j===V.length)return missing===0?[...S]:null;
if(i<U.length&&V.slice(j).every(k=>!G[U[i]][k][0])){let z=A[U[i]];S.push(z);let w=shuffle(i+1,j,ins(P,z));S.pop();if(w)return w}
if(j<V.length&&U.slice(i).every(k=>!G[k][V[j]][1])){let z=B[V[j]]+n;S.push(z);let w=shuffle(i,j+1,ins(P,z));S.pop();if(w)return w}
return null}
let z=shuffle(0,0,[]);if(z)return z;
// Shape containment under deletion is not monotone. Exhaustively try every possible extra deletion.
if(U.length+V.length>want){for(let i of U){let z=walk(u^(1<<i),v);if(z)return z}for(let j of V){let z=walk(u,v^(1<<j));if(z)return z}}
memo.add(kk);return null
}
const[E,F]=wit;for(let[i,s]of [...E.map(i=>[i,0]),...F.map(i=>[i,1])]){let z=walk(s?u:u^(1<<i),s?v^(1<<i):v);if(z)return z}memo.add(kk);return null}
try{let z=walk((1<<n)-1,(1<<m)-1);return{status:z?"yes":"NO",nodes,merges,subtrials,z,T}}catch(e){if(e.message==="LIMIT")return{status:"timeout",nodes,merges,subtrials};throw e}
}
let C={yes:0,contained:0,timeout:0,nodes:0,merges:0,subtrials:0};for(let i=0;i<3000;i++){let A=word(6+R(9)),B=word(6+R(9));let r=solve(A,B,50000);if(r.status==="NO"){nodeOutput=JSON.stringify({C,A,B,r});break}C[r.status]++;C.nodes+=r.nodes;C.merges+=r.merges||0;C.subtrials+=r.subtrials||0}if(!nodeOutput)nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
