// Exact minors, brute forest-coloring, and modular rank certificates (Node >=18; no packages).
const Z=BigInt,sg=x=>x<0n?-1:x>0n?1:0,abs=x=>x<0n?-x:x;
let checks=0;function ok(b,s){checks++;if(!b)throw Error(s)}
function* comb(n,k,start=0,p=[]){if(!k){yield p;return}for(let i=start;i<=n-k;i++)yield*comb(n,k-1,i+1,[...p,i])}
function bareiss(L){let M=L.map(r=>r.slice()),n=M.length;if(!n)return 1n;let p=1n,s=1n;
 for(let i=0;i<n-1;i++){let j=i;while(j<n&&!M[j][i])j++;if(j===n)return 0n;if(j!==i){[M[i],M[j]]=[M[j],M[i]];s=-s}let h=M[i][i];
 for(let a=i+1;a<n;a++){for(let b=i+1;b<n;b++)M[a][b]=(M[a][b]*h-M[a][i]*M[i][b])/p;M[a][i]=0n}p=h}
 return s*M[n-1][n-1]}
function incid(n,E){return E.map(([a,b])=>Array.from({length:n-1},(_,j)=>Z((a===j+1?1:0)-(b===j+1?1:0))))}
function forest(n,E){let p=Array.from({length:n},(_,i)=>i);
 function f(a){while(p[a]!==a)a=p[a];return a}for(let [a,b] of E){a=f(a);b=f(b);if(a===b)return false;p[a]=b}return true}
function assign(n,E,k){let F=Array.from({length:k},()=>[]);function go(i){if(i===E.length)return true;
 for(let j=0;j<k;j++){const empty=!F[j].length;F[j].push(E[i]);if(forest(n,F[j])&&go(i+1))return true;F[j].pop();if(empty)break}return false}
 return go(0)}
function rankForest(n,E,k){for(let r=Math.min(E.length,k*(n-1));r>=0;r--)for(let T of comb(E.length,r))if(assign(n,T.map(i=>E[i]),k))return r}
const prime=1000003n,md=x=>(x%prime+prime)%prime;
function pw(a,e){let r=1n;a=md(a);while(e){if(e&1n)r=md(r*a);a=md(a*a);e>>=1n}return r}
function mrank(A){if(!A.length)return 0;let M=A.map(r=>r.map(md)),q=0;
 for(let j=0;j<M[0].length&&q<M.length;j++){let l=q;while(l<M.length&&!M[l][j])l++;if(l===M.length)continue;[M[q],M[l]]=[M[l],M[q]];let iv=pw(M[q][j],prime-2n);
 for(let a=q+1;a<M.length;a++){let v=md(M[a][j]*iv);if(v)for(let b=j;b<M[0].length;b++)M[a][b]=md(M[a][b]-v*M[q][b])}q++}return q}
function strictSparsity(n,E,k){for(let m=0;m<2**n;m++){let v=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(v.length<2)continue;
 if(E.filter(([a,b])=>v.includes(a)&&v.includes(b)).length>=k*(v.length-1))return false;}return true}
function clockRow(b,k,i){let t=pw(4n,Z(k)**Z(i));return Array.from({length:k},(_,j)=>b.map(v=>md(v*pw(t,Z(j))))).flat()}
let banks=0,collapsed=0,sparse=0,pairs=0;
function test(n,E,k){let B=incid(n,E),A=B.map((r,i)=>clockRow(r,k,i));let R=rankForest(n,E,k),r=mrank(A);ok(r===R,"generic rank mismatch modulo control prime");
 let free=true;for(let i=0;i<E.length;i++){let fresh=Array.from({length:k},(_,j)=>Array.from({length:k},(_,z)=>z===j?B[i]:B[i].map(()=>0n)).flat());
 let isfree=mrank([...A,...fresh])>r;
 const newrank=rankForest(n,[...E,E[i]],k);
 ok(isfree===(newrank>R),"coefficient collapse");if(!isfree){collapsed++;free=false}pairs++}
 let pred=strictSparsity(n,E,k);ok(pred===free,"strict subset count characterization");if(pred)sparse++;banks++;
}
for(let k=2;k<=4;k++)for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++){
 let E=[...Array.from({length:a},()=>[0,1]),...Array.from({length:b},()=>[1,2]),...Array.from({length:c},()=>[2,0])];if(!E.length||E.length>7)continue;test(3,E,k);
}
let seed=6121325;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let j=0;j<45;j++){let E=[],n=4,k=2+j%3;for(let i=0;i<5+j%4;i++){let a=(rnd()>>>12)%n,b=(a+1+(rnd()>>>13)%(n-1))%n;E.push([a,b])}test(n,E,k)}
console.log(JSON.stringify({multigraph_banks:banks,strictly_sparse_banks:sparse,marked_pair_tests:pairs,forced_pair_records:collapsed}));
// Independently enumerate minors, their signed incidence expansions, and all box corners.
function minorLeading(B,rr,cc,k){
 const t=rr.length,n1=B[0].length,by=Array.from({length:k},()=>[]);
 cc.forEach(col=>by[Math.floor(col/n1)].push(col%n1));
 let term=new Map,g=Array.from({length:k},()=>[]);
 function add(s){if(s===t){let coeff=1n,flat=g.flat();
 for(let i=0;i<flat.length;i++)for(let j=i+1;j<flat.length;j++)if(flat[i]>flat[j])coeff=-coeff;
 let exp=0n;for(let j=0;j<k;j++){coeff*=bareiss(g[j].map(id=>by[j].map(c=>B[rr[id]][c])));for(let id of g[j])exp+=Z(j)*Z(k)**Z(rr[id]);}
 if(coeff){ok(abs(coeff)===1n&&!term.has(exp),"nonunimodular or monomial collision");term.set(exp,coeff)}return}
 for(let j=0;j<k;j++)if(g[j].length<by[j].length){g[j].push(s);add(s+1);g[j].pop()}}
 add(0);let ex=-1n,sign=0;for(let [p,c] of term)if(p>ex){ex=p;sign=sg(c)}return [sign,term.size]}
let mins=0,corners=0,nz=0,terms=0;
for(let [n,k,E] of [[3,2,[[0,1],[0,2],[1,2],[2,0],[0,1]]],[3,3,[[0,1],[0,2],[1,2],[0,1]]],
 [3,4,[[0,1],[1,2],[2,0],[0,1]]]]){
 const d=k-1,m=E.length,B=incid(n,E),H=Z(8*d*m),all=[];
 for(let s=1;s<=Math.min(k*(n-1),m);s++)for(let rr of comb(m,s))for(let cc of comb(k*(n-1),s)){
  let [sig,len]=minorLeading(B,rr,cc,k);all.push([rr,cc,sig]);mins++;terms+=len;if(sig)nz++}
 for(let mask=0;mask<1<<m;mask++){let M=B.map((row,i)=>{let T=4n**(Z(k)**Z(i)),v=T*(H+(mask>>i&1?1n:-1n));return Array.from({length:k},(_,j)=>row.map(co=>co*v**Z(j)*H**Z(d-j))).flat()});
  for(let [rr,cc,sig] of all){let actual=bareiss(rr.map(i=>cc.map(j=>M[i][j])));ok(sg(actual)===sig,"box corner minor sign");corners++}}
}
console.log(JSON.stringify({structural_minors:mins,nonzero_minors:nz,nonzero_distinct_monomials:terms,exact_corner_determinant_checks:corners,total_assertions:checks}));
