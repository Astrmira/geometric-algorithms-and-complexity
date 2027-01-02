
function perms(n){let A=[],a=Array.from({length:n},(_,i)=>i);function rec(j){if(j===n){A.push(a.slice());return}for(let i=j;i<n;i++){[a[i],a[j]]=[a[j],a[i]];rec(j+1);[a[i],a[j]]=[a[j],a[i]]}}rec(0);return A}
function lis(a){let T=[];for(let x of a){let j=T.findIndex(v=>v>x);if(j<0)T.push(x);else T[j]=x}return T.length}
function arc(P,r){let n=P.length,I=P.map((_,i)=>i).sort((a,b)=>P[a][r]-P[b][r]),a=I.map(i=>P[i][(r+1)%3]),H=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>lis(a.slice(i).filter(v=>v<j)))),F=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let m=H[i][j+1]-H[i+1][j+1]-H[i][j]+H[i+1][j];if(m){let u=P[I[i]][r],v=j,U=0,L=0;for(let k=0;k<n;k++){if(P[k][r]<=u)U|=1<<k;if(P[k][(r+1)%3]>=v)L|=1<<k}F.push({u,v,U,L,i:I[i],j:P.findIndex(z=>z[(r+1)%3]===j)})}}return F}
function score(c,d){let P=c.map((v,i)=>[i,v,d[i]]),F=[0,1,2].map(r=>arc(P,r));let J=0,V2=0;
for(let a of F[0])for(let b of F[1])for(let c of F[2])if(c.v<=a.u&&a.v<=b.u&&b.v<=c.u){V2++;if((a.U&b.U&c.U)&&(a.L&b.L&c.L))J++}
return {J,V2,allLoop:F.some(A=>A.every(z=>z.i===z.j)),F}}
function pc(c,d){for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)if(c[i]<c[j]&&d[i]<d[j])return false;return true}
const key=(c,d)=>c.join("")+";"+d.join("");
function neigh(c,d){let n=c.length,E=[];for(let i=0;i+1<n;i++)if((c[i]-c[i+1])*(d[i]-d[i+1])<0){let a=c.slice(),b=d.slice();[a[i],a[i+1]]=[a[i+1],a[i]];[b[i],b[i+1]]=[b[i+1],b[i]];E.push(key(a,b))}
 for(let [a,b,flip] of [[c,d,0],[d,c,1]]){let I=Array(n);for(let i=0;i<n;i++)I[a[i]]=i;for(let j=0;j+1<n;j++){let i=I[j],k=I[j+1];if((i-k)*(b[i]-b[k])<0){let x=a.slice();[x[i],x[k]]=[x[k],x[i]];E.push(flip?key(b,x):key(x,b))}}}
 return E}
function solve(n){let A=perms(n),M=new Map,O={n,states:0,minJ:Infinity,allLoop:0,edges:0,barriers:0,maxBarrier:0,F:null};for(let c of A)for(let d of A)if(pc(c,d)){let s=score(c,d);O.states++;O.minJ=Math.min(O.minJ,s.J);if(s.allLoop)O.allLoop++;M.set(key(c,d),{c,d,J:s.J,allLoop:s.allLoop,cost:Infinity})}
 let B=Array.from({length:Array.from(M.values()).reduce((v,z)=>Math.max(v,z.J),0)+1},()=>[]);for(let [k,z]of M)if(z.allLoop){z.cost=z.J;B[z.J].push(k)}
 for(let v=0;v<B.length;v++)for(let w=0;w<B[v].length;w++){let k=B[v][w],z=M.get(k);if(z.cost!==v)continue;for(let l of neigh(z.c,z.d)){let y=M.get(l);if(!y)throw Error("neighbor");O.edges++;let c=Math.max(v,y.J);if(c<y.cost){y.cost=c;B[c].push(l)}}}
 for(let z of M.values()){if(z.cost===Infinity)throw Error("disconnected");if(z.cost>z.J){O.barriers++;O.maxBarrier=Math.max(O.maxBarrier,z.cost-z.J);O.F??=z}}return O}

let seed=271828;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function sample(n){let a=0,c=0,A=Array.from({length:n},()=>a+=1+R(50)),C=Array.from({length:n},()=>c+=1+R(50));for(let i=n-1;i>0;i--){let j=R(i+1);[C[i],C[j]]=[C[j],C[i]]}let P=A.map((v,i)=>[v,C[i],-v-C[i]]);return new Set(P.map(x=>x[2])).size===n?P:null}
function chain(n,r){let a=0,c=0,P=[];for(let i=0;i<n;i++){a+=1+R(20);c+=1+R(20);let z=[];z[r]=a;z[(r+1)%3]=c;z[(r+2)%3]=-a-c;P.push(z)}return P}
function rank(P0){let n=P0.length,P=P0.map(z=>z.slice());for(let r=0;r<3;r++){let idx=P0.map((_,i)=>i).sort((i,j)=>P0[i][r]-P0[j][r]);for(let i=0;i<n;i++)P[idx[i]][r]=i}return P}
function F(P){let A=rank(P);return [0,1,2].map(r=>arc(A,r).map(z=>[z.i,z.j]))}
function combine(P,Q){let B=Math.max(1,...Q.flat().map(Math.abs)),M=6*B+1,W=[];for(let p of P)for(let q of Q)W.push(p.map((x,r)=>M*x+q[r]));if([0,1,2].some(r=>new Set(W.map(z=>z[r])).size!==W.length))throw Error("lex inject");return{W,M}}
function volume(P,A){let n=0,J=0;for(let f of A[0])for(let g of A[1])for(let h of A[2]){let E=[f,g,h],lo=[0,1,2].map(r=>P[E[(r+2)%3][1]][r]),up=[0,1,2].map(r=>P[E[r][0]][r]);if(lo.some((v,k)=>v>up[k])||lo.reduce((a,b)=>a+b,0)>0||up.reduce((a,b)=>a+b,0)<0)continue;n++;if(P.some(z=>z.every((v,r)=>v>=lo[r]))&&P.some(z=>z.every((v,r)=>v<=up[r])))J++}return{V:n,J}}
let O={arbitrary:0,chain:0,productRoots:0,roleChecks:0,loopCopies:0,nonloopCopies:0,nonloopInnerDiff:0,arcChecks:0,volumeChecks:0,volumeOuter:0,volumeLifts:0,JOuter:0,JLifts:0};
function test(P,Q,isChain){let A=F(P),B=F(Q),{W,M}=combine(P,Q),C=F(W),m=Q.length;O.productRoots+=W.length;O[isChain?"chain":"arbitrary"]++;
 for(let r=0;r<3;r++){let f=B[r],U=f.map(z=>z[0]).sort((a,b)=>Q[b][r]-Q[a][r]),V=f.map(z=>z[1]).sort((a,b)=>Q[a][(r+1)%3]-Q[b][(r+1)%3]),H=U.map((x,k)=>[x,V[U.length-1-k]]),E=[];for(let[i,j]of A[r]){let K=i===j?f:H;if(i===j)O.loopCopies++;else{O.nonloopCopies++;if(new Set(f.map(String)).size!==new Set(H.map(String)).size||H.some(v=>!new Set(f.map(String)).has(String(v))))O.nonloopInnerDiff++}for(let[p,q]of K)E.push([i*m+p,j*m+q])}let X=E.map(String).sort(),Y=C[r].map(String).sort();if(JSON.stringify(X)!==JSON.stringify(Y))throw Error(JSON.stringify({P,Q,r,A,B,C,E}));O.roleChecks++;O.arcChecks+=E.length}
 if(isChain){let p=volume(P,A),q=volume(W,C);if(q.V!==p.V*m||q.J!==p.J*m)throw Error("scaling");O.volumeChecks++;O.volumeOuter+=p.V;O.volumeLifts+=q.V;O.JOuter+=p.J;O.JLifts+=q.J;}}

let O2={trials:0,fullV:0,fullJ:0,nonloopV:0,nonloopJ:0,productRoots:0,arcProof:0};
for(let t=0;t<2500;t++){let Q=sample(2+R(8)),P=sample(2+R(7));if(!P||!Q)continue;O2.trials++;let B=F(Q),G=B.reduce((a,z)=>a*z.length,1),q=volume(Q,B),NL=B.some(A=>A.some(([i,j])=>i!==j));if(q.V!==G)continue;O2.fullV++;if(NL)O2.nonloopV++;if(q.J===G){O2.fullJ++;if(NL)O2.nonloopJ++;}let {W}=combine(P,Q),A=F(P),C=F(W),p=volume(P,A),w=volume(W,C);if(w.V!==p.V*G||q.J===G&&w.J!==p.J*G)throw Error("full-product scale");O2.productRoots+=W.length;test(P,Q,false)}
console.log(JSON.stringify({O2,O}))
