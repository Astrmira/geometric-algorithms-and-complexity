// Pure redundant frame relation-shadow bank checks; no physical inventory.
'use strict';const assert=require('node:assert/strict');
function rank(rows,p){let a=rows.map(r=>r.map(x=>((x%p)+p)%p));if(!a.length)return 0;let k=0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let v=1;while(a[k][j]*v%p!==1)v++;a[k]=a[k].map(x=>x*v%p);for(let i=k+1;i<a.length;i++)if(a[i][j]){let x=a[i][j];a[i]=a[i].map((v,j)=>(v-x*a[k][j]+p*p)%p)}k++;}return k}
const r2=vs=>{let B=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break}}return B.filter(Boolean).length};
const ix=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
const sup=r=>r.reduce((m,x,i)=>m|(x?1<<i:0),0);
function proj(A,r,S){let out=Array(A[0].length).fill(0);for(let i=0;i<A.length;i++)if(S>>i&1)A[i].forEach((x,j)=>out[j]=(out[j]+r[i]*x+9)%3);return out}
const fixtures=[
 {A:[[1,0,0],[0,1,0],[0,0,1],[1,1,1]],c:[1,2,4,8],D:[[2,2,2,1]],free:[],owners:[3,12]},
 {A:[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[0,1,1],[1,1,1]],c:[1,2,4,3,6,8],D:[[2,2,0,1,0,0],[0,2,2,0,1,0],[0,0,2,2,0,1]],free:[0,1],owners:[1|8,4|32,2|16]}
];
const out=[];
for(let F of fixtures){let {A,c,D,free,owners}=F,n=A.length,M=(1<<n)-1,rd=rank(A,3),dc=r2(c),fullD=rank(D,3),Q=D.filter((_,i)=>!free.includes(i)).map(sup);assert.equal(fullD,n-rd);
 D.forEach(r=>assert(proj(A,r,M).every(x=>!x)));
 for(let i of free){let s=sup(D[i]);assert(ix(s,n).length<=3);assert.equal(ix(s,n).reduce((a,j)=>a^c[j],0),0);}
 let checks=0,w0Checks=0,maxShadow=0,maxBank=0,ghostGap=0;
 for(let S=1;S<M;S++){let R=M^S,W0=D.map(r=>proj(A,r,S)),w0=rank(W0,3);assert.equal(w0,rank(ix(S,n).map(i=>A[i]),3)+rank(ix(R,n).map(i=>A[i]),3)-rd);w0Checks++;
 if(w0>r2(ix(S,n).map(i=>c[i]))+r2(ix(R,n).map(i=>c[i]))-dc)ghostGap++;
 let bank0=0;
 for(let i of free){let s=sup(D[i]),l=s&S,r=s&R;if(l&&r){assert(ix(l,n).length===1||ix(r,n).length===1);bank0|=ix(l,n).length===1?l:r;}}
 for(let t=0;t<1<<(Q.length+owners.length);t++){
  let L=S,T=R,H=bank0,X_L=[],X_R=[];
  for(let j=0;j<Q.length+owners.length;j++){let s=j<Q.length?Q[j]:owners[j-Q.length],left=(t>>j&1)===1;
    if(left){L|=s;H|=s&R;}else{T|=s;H|=s&S;}
    if(j>=Q.length){if(left)X_L.push(...ix(s&R,n).map(k=>A[k]));else X_R.push(...ix(s&S,n).map(k=>A[k]));}
  }
  let w=r2(ix(L,n).map(i=>c[i]))+r2(ix(T,n).map(i=>c[i]))-dc,h=r2(ix(H,n).map(i=>c[i])),EH=ix(H,n).map(i=>A[i]);assert(h<=w);assert.equal(rank([...EH,...W0,...X_L,...X_R],3),rank(EH,3));checks+=2;maxShadow=Math.max(maxShadow,w);maxBank=Math.max(maxBank,h);
 }
 }
 // Exact restricted-kernel basis bank support-rank acquisition. Enumerate all relation coefficients for pure small frame; group by cheap support rank.
 let allR=[];for(let k=1;k<3**n;k++){let u=k,r=[];for(let i=0;i<n;i++){r.push(u%3);u=Math.floor(u/3);}if(proj(A,r,M).every(x=>!x))allR.push(r);}
 let profile=[];for(let k=0;k<=dc;k++){let bank=allR.filter(r=>r2(ix(sup(r),n).map(i=>c[i]))<=k),Rk=rank([...free.map(i=>D[i]),...bank],3);profile.push(Rk);}
 // Independent spans closure restricted-kernel union yields same rank.
 let profile2=[];for(let k=0;k<=dc;k++){let union=[...free.map(i=>D[i])];for(let S=0;S<=M;S++){let v=ix(S,n).map(i=>c[i]);if(r2(v)>k)continue;let H=0;for(let i=0;i<n;i++)if(r2([...v,c[i]])===r2(v))H|=1<<i;union.push(...allR.filter(r=>(sup(r)&H)===sup(r)))}profile2.push(rank(union,3));}assert.deepEqual(profile,profile2);
 out.push({n,rd,dc,fullD,free:free.length,virtual:Q.length,w0Checks,checks,ghostGap,maxShadow,maxBank,rankProfile:profile});
}
console.log(JSON.stringify(out));
