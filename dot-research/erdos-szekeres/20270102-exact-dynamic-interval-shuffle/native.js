let seed=202701022052;const R=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function word(n){let p=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=R(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
function shape(p){let T=[];for(let x of p){let a=false;for(let r of T){let j=r.findIndex(y=>y>x);if(j<0){r.push(x);a=true;break}[r[j],x]=[x,r[j]]}if(!a)T.push([x])}return T.map(r=>r.length)}
const sum=a=>a.reduce((x,y)=>x+y,0),pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function target(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>Math.max(a[i]||0,b[i]||0))}
function contains(a,b){return b.every((x,i)=>(a[i]||0)>=x)}
function cap(p,low){return p.map((_,t)=>{let s=shape(p.filter(x=>low?x>=t:x<=t));return[s[0]||0,s.length]})}
function tr(p,mask,low,K){let n=p.length,C=Array.from({length:n},()=>[]);for(let t=0;t<n;t++){let P=p.map((v,i)=>[v,i]).filter(([v,i])=>(mask>>i&1)&&(low?v>=t:v<=t));let f=P.map(r=>[r[1]]),e=f.map(a=>a.slice()),q=f.map(a=>a.slice()),r=f.map(a=>a.slice());for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){if(P[j][0]<P[i][0]&&f[j].length+1>f[i].length)f[i]=[...f[j],P[i][1]];else if(P[j][0]>P[i][0]&&e[j].length+1>e[i].length)e[i]=[...e[j],P[i][1]]}for(let i=P.length-1;i>=0;i--)for(let j=i+1;j<P.length;j++){if(P[j][0]>P[i][0]&&q[j].length+1>q[i].length)q[i]=[P[i][1],...q[j]];else if(P[j][0]<P[i][0]&&r[j].length+1>r[i].length)r[i]=[P[i][1],...r[j]]}let[H,W]=K[t];for(let i=0;i<P.length;i++)C[P[i][1]].push(low?[f[i],H,r[i],W]:[q[i],H,e[i],W])}return C}
function pair(L,U){let I=null,J=null;for(let[f,H,p,W]of L)for(let[q,K,e,V]of U){if(f.length+q.length>Math.max(H,K)&&(!I||f.length+q.length<I[0].length+I[1].length))I=[f,q];if(p.length+e.length>Math.max(W,V)&&(!J||p.length+e.length<J[0].length+J[1].length))J=[p,e]}return[I,J]}

let C={};
const bump=(k,n=1)=>{C[k]=(C[k]||0)+n};const ok=(b,s)=>{if(!b)throw Error(s)};
function check(A,B,P){let n=A.length,m=B.length;for(let l=0;l<n+m;l++)for(let u=l;u<n+m;u++){let a=shape(A.filter(v=>l<=v&&v<=u));let b=shape(B.filter(v=>l<=v+n&&v+n<=u));let z=shape(P.filter(v=>l<=v&&v<=u));if(z.length>Math.max(a.length,b.length)||(z[0]||0)>Math.max(a[0]||0,b[0]||0))return false}return true}
for(let t=0;t<80;t++){let A=word(1+R(5)),B=word(1+R(5)),n=A.length,m=B.length,CA=cap(A,true),CB=cap(B,false);for(let u=0;u<1<<n;u++)for(let v=0;v<1<<m;v++){let X=tr(A,u,true,CA),Y=tr(B,v,false,CB),G=[],conf=false,U=A.map((_,i)=>i).filter(i=>u>>i&1),V=B.map((_,i)=>i).filter(i=>v>>i&1);
for(let i of U){G[i]=[];for(let j of V){let [I,J]=pair(X[i],Y[j]);G[i][j]=[!!I,!!J];if(I&&J)conf=true}}
let S=[],feas=false;
function go(i,j){if(feas)return;if(i===U.length&&j===V.length){bump("literal_shuffles");if(check(A,B,S))feas=true;return}
if(i<U.length){S.push(A[U[i]]);go(i+1,j);S.pop()}
if(j<V.length){S.push(B[V[j]]+n);go(i,j+1);S.pop()}}
go(0,0);ok(feas===!conf,"dynamic iff");if(!conf){let L=V.map(j=>Math.max(0,...U.map((i,k)=>G[i][j][1]?k+1:0))),H=V.map(j=>Math.min(U.length,...U.map((i,k)=>G[i][j][0]?k:U.length))),bins=Array.from({length:U.length+1},()=>[]),g=0;for(let i=0;i<V.length;i++){g=Math.max(g,L[i]);ok(g<=H[i],"gap");bins[g].push(B[V[i]]+n)}let q=[];for(let i=0;i<bins.length;i++){q.push(...bins[i]);if(i<U.length)q.push(A[U[i]])}ok(check(A,B,q),"greedy actual");bump("greedy_valid")}
bump("subset_pairs")}
bump("stock_pairs")}
nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
