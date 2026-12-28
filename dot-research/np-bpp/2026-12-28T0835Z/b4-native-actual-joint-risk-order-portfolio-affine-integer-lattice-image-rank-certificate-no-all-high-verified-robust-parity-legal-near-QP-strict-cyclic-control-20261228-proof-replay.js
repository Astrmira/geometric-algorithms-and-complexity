const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!n)return [0n,1n];let g=gcd(n,d);return [n/g,d/g]}
const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
function assert(q,m){if(!q)throw Error(m)}
function kern(rows,N){let A=rows.map(r=>Array.from({length:N},(_,j)=>F(+r.includes(j)))),piv=[],r=0;
 for(let j=0;j<N&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[k],A[r]]=[A[r],A[k]];let a=A[r][j];for(let q=j;q<N;q++)A[r][q]=div(A[r][q],a);for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0]){let a=A[i][j];for(let q=j;q<N;q++)A[i][q]=sub(A[i][q],mul(a,A[r][q]));}piv.push(j);r++}
 let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)),V=Array.from({length:N},()=>free.map(()=>F(0)));
 free.forEach((j,k)=>V[j][k]=F(1));piv.forEach((j,r)=>free.forEach((q,k)=>V[j][k]=F(-A[r][q][0],A[r][q][1])));
 let den=V.flat().reduce((s,a)=>s*a[1]/gcd(s,a[1]),1n),Z=V.map(row=>row.map(a=>a[0]*(den/a[1])));
 for(let row of rows)for(let j=0;j<free.length;j++)assert(row.reduce((s,i)=>s+Z[i][j],0n)===0n,'kernel');
 return {free,Z,den};
}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
let cube=[];for(let u=0;u<8;u++)for(let k=0;k<3;k++){let v=u^(1<<k);if(u<v)cube.push([u+4,v+4])}
function shuffle(a,seed){a=a.slice();let x=seed;for(let i=a.length-1;i;i--){x^=x<<13;x^=x>>>17;x^=x<<5;let j=(x>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function graphSat(n,eq){let adj=Array.from({length:n},()=>[]);for(let [a,b,t] of eq){adj[a].push([b,t]);if(a!==b)adj[b].push([a,t])}let s=Array(n).fill(-1);for(let i=0;i<n;i++)if(s[i]<0){s[i]=0;let q=[i];while(q.length){let a=q.pop();for(let [b,t] of adj[a]){let v=s[a]^t;if(s[b]<0){s[b]=v;q.push(b)}else if(s[b]!==v)return null}}}return s}

const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const ge=(a,b)=>a[0]*b[1]>=b[0]*a[1],st=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1];
function comb(a,k){if(!k)return [[]];if(a.length<k)return [];return [...comb(a.slice(1),k-1).map(t=>[a[0],...t]),...comb(a.slice(1),k)];}
function solve(A,b){let d=A.length,M=A.map((r,i)=>[...r.map(x=>F(x)),F(b[i])]);for(let j=0;j<d;j++){let k=j;while(k<d&&!M[k][j][0])k++;if(k===d)return null;[M[k],M[j]]=[M[j],M[k]];let a=M[j][j];for(let x=j;x<=d;x++)M[j][x]=div(M[j][x],a);for(let i=0;i<d;i++)if(i!==j&&M[i][j][0]){let a=M[i][j];for(let x=j;x<=d;x++)M[i][x]=sub(M[i][x],mul(a,M[j][x]))}}return M.map(r=>r[d]);}

function run(rows){let N=rows.length,K=kern(rows,N),d=K.free.length,Z=K.Z,den=K.den,words=[];
 for(let x=0;x<1<<N;x++)if(rows.every(r=>r.reduce((s,i)=>s+((x>>i)&1),0)===1))words.push(x);
 const orders=perms([...Array(d).keys()]),risks=[],menus=rows.map(row=>Array.from({length:d},(_,t)=>{let hi=row.filter(i=>Z[i][t]!==0n);if(!hi.length)return [];if(hi.length===2)return hi;let p=hi.filter(i=>Z[i][t]>0n);return p.length===1?p:[hi.find(i=>Z[i][t]<0n)];}));
 for(let o of orders){let coeff=Array(N).fill(0),ms=menus.map(a=>o.map(t=>a[t]).find(x=>x.length));for(let r=0;r<N;r++)for(let i of rows[r])if(!ms[r].includes(i))coeff[i]++;
 let target=words.map(x=>coeff.reduce((s,a,i)=>s+a*((x>>i)&1),0));risks.push({order:o.map(i=>K.free[i]),coeff,target,max:Math.max(...target)});}
 let minByTarget=words.map((_,i)=>Math.min(...risks.map(r=>r.target[i]))),covered=minByTarget.every(x=>x===0);
 // fixed smallest subset of orders covering all exact words, enumeration only tiny diagnostic.
 let minSubset=null;for(let k=1;k<=orders.length&&!minSubset;k++)for(let J of comb([...Array(orders.length).keys()],k))if(words.every((_,i)=>J.some(j=>risks[j].target[i]===0))){minSubset=J;break;}
 // Use entire predeclared portfolio; image rank exact, underlying integer affine lattice from free bit coordinates.
 let mat=risks.map(r=>Array.from({length:d},(_,t)=>r.coeff.reduce((s,a,i)=>s+BigInt(a)*Z[i][t],0n)));
 let images=mat.map(r=>r.map(x=>F(x,den)));assert(images.flat().every(x=>x[1]===1n),'integral free coord matrix on controls');
 let rank=0,A=images.map(r=>r.slice()),piv=[];for(let j=0;j<d&&rank<A.length;j++){let k=rank;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[k],A[rank]]=[A[rank],A[k]];let a=A[rank][j];for(let q=j;q<d;q++)A[rank][q]=div(A[rank][q],a);for(let i=rank+1;i<A.length;i++)if(A[i][j][0]){let a=A[i][j];for(let q=j;q<d;q++)A[i][q]=sub(A[i][q],mul(a,A[rank][q]));}piv.push(j);rank++}
 // if full rank, select risk-coordinate rows with invertible matrix. Affine intercept from true integer a0; analytic planted bitword15.
 let basisRisk=null;for(let J of comb([...Array(risks.length).keys()],d))if(solve(J.map(j=>images[j].map(x=>x[0])),J.map(()=>0n))){basisRisk=J;break;}
 let spectrumTest=null;
 let a0=Array.from({length:N},(_,i)=>BigInt((15>>i)&1)),free0=K.free.map(i=>a0[i]),r0=risks.map(r=>r.coeff.reduce((s,a,i)=>s+BigInt(a)*a0[i],0n));
 if(basisRisk){let checked=0,range=0,member=0,box=0,allHigh=0,actualWords=[];
  function scan(vals){if(vals.length<d){for(let t=0;t<=N;t++)scan([...vals,BigInt(t)]);return}
   checked++;let p=solve(basisRisk.map(j=>images[j].map(x=>x[0])),basisRisk.map((j,t)=>vals[t]-r0[j]));assert(p,'invertible');
   let rr=images.map((r,j)=>r.reduce((s,a,t)=>add(s,mul(a,p[t])),F(r0[j])));if(rr.some(x=>!ge(x,F(0))||!ge(F(N),x)))return;range++;
   if(p.some(x=>x[1]!==1n))return;member++;
   let xx=Z.map((r,i)=>r.reduce((s,a,t)=>add(s,mul(F(a,den),p[t])),F(a0[i])));if(xx.some(x=>!ge(x,F(0))||!ge(F(1),x)))return;box++;
   assert(xx.every(x=>x[1]===1n),'integer chart');let x=xx.reduce((s,a,i)=>s+(Number(a[0])<<i),0);assert(words.includes(x),'actual true word');actualWords.push(x);if(rr.every(x=>x[0]>0n))allHigh++;
  }
  scan([]);spectrumTest={basisRisk,checked,range,member,box,allHigh,actualWords};assert(allHigh===minByTarget.filter(x=>x>0).length,'portfolio all high check');
 }
 return {d,words,risks:risks.map(r=>({order:r.order,target:r.target,max:r.max})),minByTarget,covered,minSubset,rank,spectrumTest};
}
return [101,202,303,404,505,606].map(seed=>{let rows=shuffle(cube,seed).map((e,i)=>[Math.floor(i/3),...e]);return{seed,...run(rows)}});