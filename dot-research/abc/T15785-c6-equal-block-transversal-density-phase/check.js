const A=(x,m)=>{if(!x)throw Error(m)};
function subsets(V,m){let R=[];function go(a,S){if(S.length===m){R.push(S);return}for(let i=a;i<=V.length-m+S.length;i++)go(i+1,[...S,V[i]])}go(0,[]);return R}
function partitions(V,m){if(!V.length)return[[]];let[a,...R]=V,out=[];for(let B of subsets(R,m-1)){let rest=R.filter(x=>!B.includes(x));for(let Q of partitions(rest,m))out.push([[a,...B],...Q]);}return out}
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
function calc(m,k){let n=m*k,B=0n;for(let l=1;l*m<=k;l++)B+=(l%2?1n:-1n)*choose(k,l)*choose(n-l*m,k-l*m);let T=BigInt(m)**BigInt(k);return{m,k,B:String(B),T:String(T)}}
let stats=[];
for(let[m,k]of [[2,3],[3,2],[3,3],[3,4],[4,3],[4,4]]){let r=calc(m,k),V=Array.from({length:m*k},(_,i)=>i),P=Array.from({length:k},(_,i)=>Array.from({length:m},(_,j)=>i*m+j)),B=0,T=0;
 for(let S of subsets(V,k)){let b=P.some(Q=>Q.every(x=>S.includes(x))),t=P.every(Q=>Q.filter(x=>S.includes(x)).length===1);A(!(b&&t),"good and bad disjoint");B+=Number(b);T+=Number(t)}
 A(String(B)===r.B&&String(T)===r.T,"exact inclusion-exclusion and transversal count");stats.push(r)}
let V=Array.from({length:9},(_,i)=>i),P=partitions(V,3),C=[[0,2,3],[0,3,5],[0,3,8],[1,4,6],[1,4,7],[1,6,7]],R=[],L=[];
for(let Q of P){let bad=Q.some(B=>C.some(S=>B.every(x=>S.includes(x)))),S=C.find(S=>Q.every(B=>B.filter(x=>S.includes(x)).length===1));if(!bad&&S){R.push(Q);L.push(S);}}
A(P.length===280&&R.length===222,"literal retained count");
let O=Array.from({length:9},()=>[]);for(let i=0;i<R.length;i++)for(let a=0;a<9;a++)if(L[i].includes(a))O[a].unshift(i);else O[a].push(i);
let rank=O.map(Q=>{let r=[];Q.forEach((j,i)=>r[j]=i);return r}),checks=0;for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++)if(i!==j)for(let B of R[i]){A(B.some(a=>rank[a][i]<rank[a][j]),"actual order comparison");checks++;}
console.log(JSON.stringify({stats,diagonal3:{total:P.length,selected:C,retained:R.length,checks,vertices:9+3*R.length,marks:1+3*R.length}},null,2));