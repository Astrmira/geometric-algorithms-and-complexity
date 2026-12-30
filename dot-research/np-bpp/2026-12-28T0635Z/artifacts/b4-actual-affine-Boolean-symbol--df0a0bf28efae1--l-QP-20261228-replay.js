
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,eq=(a,b)=>sg(su(a,b))===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const zero=n=>Array.from({length:n},()=>q(0)),dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),q(0)),va=(a,b)=>a.map((x,i)=>ad(x,b[i])),vs=(a,b)=>a.map((x,i)=>su(x,b[i])),sc=(a,t)=>a.map(x=>mu(x,t)),mm=(A,B)=>A.map(r=>B[0].map((_,j)=>dot(r,B.map(b=>b[j])))),mv=(A,x)=>A.map(r=>dot(r,x)),same=(a,b)=>a.every((x,i)=>eq(x,b[i])),matSame=(a,b)=>a.every((r,i)=>same(r,b[i]));
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let k=j;while(k<n&&!sg(M[k][j]))k++;if(k===n)throw Error('singular');[M[j],M[k]]=[M[k],M[j]];let p=M[j][j];M[j]=M[j].map(x=>di(x,p));for(let i=0;i<n;i++)if(i!==j&&sg(M[i][j])){let f=M[i][j];M[i]=M[i].map((x,l)=>su(x,mu(f,M[j][l])));}}return M.map(r=>r[n]);}
function psdRank(A){let M=A.map(r=>r.slice()),rank=0;
 while(M.length){if(M.some((r,i)=>sg(r[i])<0))return{psd:false,rank};let j=M.findIndex((r,i)=>sg(r[i])>0);if(j<0){if(M.some(r=>r.some(sg)))return{psd:false,rank};return{psd:true,rank}}
 [M[0],M[j]]=[M[j],M[0]];for(let r of M)[r[0],r[j]]=[r[j],r[0]];let p=M[0][0];M=M.slice(1).map((r,i)=>r.slice(1).map((x,k)=>su(x,di(mu(r[0],M[0][k+1]),p))));rank++;}
 return{psd:true,rank};}
function monomials(n,k){let a=[[]];for(let i=0;i<n;i++){let old=a.slice();for(let x of old)if(x.length<k)a.push([...x,i]);}return a.sort((a,b)=>a.length-b.length||a.join(',').localeCompare(b.join(',')))}

const tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),mi=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>q(Number(i===j)))),mz=(m,n)=>Array.from({length:m},()=>zero(n)),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),mzero=A=>A.every(r=>!r.some(sg)),solvem=(A,B)=>tr(tr(B).map(b=>solve(A,b))),cat=(A,B)=>A.map((r,i)=>[...r,...B[i]]);
function rank(A){let M=A.map(r=>r.slice()),r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!sg(M[i][j]))i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let p=M[r][j];M[r]=M[r].map(x=>di(x,p));for(let k=r+1;k<M.length;k++)if(sg(M[k][j])){let f=M[k][j];M[k]=M[k].map((x,l)=>su(x,mu(f,M[r][l])));}r++;if(r===M.length)break;}return r}


function greedy(M){let s=M[0][0].length,d=M.length,ell=Array(d).fill(0),A=mz(M[0].length,s),r=0,updates=[];
 while(true){let gain=null;for(let i=0;i<d&&!gain;i++)for(let t=1;t<=s+2;t++){let B=ma(A,M[i].map(row=>sc(row,q(t)))),rr=rank(B);if(rr>r){gain={i,t,rr,B};break}}
  if(!gain)break;ell[gain.i]+=gain.t;A=gain.B;r=gain.rr;updates.push([gain.i,gain.t,r]);}
 return{ell,r,updates};}
let abstract=[[[1,0],[0,0]],[[0,1],[0,0]],[[0,0],[1,0]]].map(A=>A.map(row=>row.map(x=>q(x))));
let t=greedy(abstract),maxWitness=rank(ma(abstract[1],abstract[2])),out=[{name:'abstract sharp half rank',...t,maxWitness}];
for(let m of [2,5]){let d=3*m,pairs=[];for(let j=0;j<m;j++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)pairs.push([3*j+a,3*j+b]);let M=Array.from({length:d},(_,i)=>pairs.map(([a,b])=>Array.from({length:m},(_,j)=>q(Number(Math.floor(a/3)===j&&Math.floor(b/3)===j&&Math.floor(i/3)===j&&i!==a&&i!==b)))));out.push({name:'disjoint triangle symbol',m,...greedy(M),maxWitness:m})}
return out;
