'use strict';
// Exact arithmetic; run Node on this file.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

function rank(A){let M=A.map(r=>r.slice()),n=M.length,m=M[0].length,r=0;for(let j=0;j<m&&r<n;j++){let k=r;while(k<n&&eq(M[k][j],Z))k++;if(k===n)continue;[M[k],M[r]]=[M[r],M[k]];let p=M[r][j];for(let c=j;c<m;c++)M[r][c]=div(M[r][c],p);for(let i=r+1;i<n;i++)if(!eq(M[i][j],Z)){let v=M[i][j];for(let c=j;c<m;c++)M[i][c]=sub(M[i][c],mul(v,M[r][c]));}r++;}return r;}
function caseSet(q,ss,id){
 const k=ss.length,L=q+ss.reduce((x,y)=>x+y,0),D=k===0?L:k===1?L-1:L-k+1;
 let groups=[],labels=[],red=[];
 for(let g=0;g<q;g++)groups.push({both:true,s:1+(g+id)%3});
 for(let s of ss)groups.push({both:false,s});
 for(let g=0;g<groups.length;g++){let x=groups[g];for(let a=0;a<x.s;a++){let p={g,a,both:x.both};labels.push(p);if(!x.both||a===0)red.push(p);}}
 let N=labels.length,c=k>=2?HALF:Q(q,2*(q+1));
 const dot=(a,b)=>a.g!==b.g?HALF:a.both||a.a===b.a?ONE:div(sub(mul(Q(groups[a.g].s),c),ONE),Q(groups[a.g].s-1));
 let G=labels.map(a=>labels.map(b=>dot(a,b)));assert(psdRank(G)===D,'upper rank');
 // Distinct radii in deliberately shuffled order, with exact actual ratio within the stated bound.
 const spread=Q(1,2000000n*BigInt(L+2)**3n);
 let perm=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){let j=(i*19+id*13+q*7)% (i+1);[perm[i],perm[j]]=[perm[j],perm[i]];}
 let rs=perm.map(a=>add(ONE,mul(spread,Q(a,Math.max(1,N-1)))));
 function verifySigns(A,ps,R){let cnt=0;for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
  let a=ps[i],b=ps[j],x=R[i],y=R[j],dd=sub(add(mul(x,x),mul(y,y)),mul(Q(2),mul(A[i][j],mul(x,y))));
  assert(cmp(dd,Z)>0,'collision');
  let u=cmp(dd,mul(y,y)),v=cmp(dd,mul(x,x));assert(u!==0&&v!==0,'tie');
  if(a.g===b.g){if(a.both)assert(u<0&&v<0,'both');else assert(u>0&&v>0,'neither');}
  else if(cmp(x,y)<0)assert(u<0&&v>0,'middle');else assert(u>0&&v<0,'middle reversed');
  cnt+=2;}return cnt;}
 let signs=verifySigns(G,labels,rs),H=red.map(a=>red.map(b=>dot(a,b)));
 let rrs=red.map(a=>rs[labels.indexOf(a)]),omega=div(spread,Q(20*Math.max(1,N)));
 // Full-rank alternate physical controls, with distinct representatives and tiny within/cross perturbations.
 let J=H.map((r,i)=>r.map((v,j)=>i===j?ONE:add(mul(sub(ONE,omega),v),mul(omega,Q(((i+j+id)%5)-2,20*Math.max(1,L))))));
 assert(psdRank(J)===L,'independent perturb rank');let signs2=verifySigns(J,red,rrs);
 let hat=J.map((r,i)=>r.map((v,j)=>red[i].g===red[j].g?v:HALF));
 let contrasts=[],reps=[],app=[];
 for(let g=0;g<groups.length;g++){let idx=red.map((a,i)=>a.g===g?i:-1).filter(x=>x>=0);if(groups[g].both)reps.push([[idx[0],1]]);
 else{app.push([[idx[0],1]]);for(let j=1;j<idx.length;j++)contrasts.push([[idx[j],1],[idx[0],-1]]);}}
 let rows=contrasts.concat(reps),cols=rows.slice();if(k>=2){rows=rows.concat([app[0]]);cols=cols.concat([app[1]]);}
 assert(rows.length===D&&cols.length===D,'mixed size');
 function bil(A,a,b){return a.reduce((s,[i,x])=>b.reduce((z,[j,y])=>add(z,mul(Q(x*y),A[i][j])),s),Z);}
 let build=A=>rows.map(a=>cols.map(b=>bil(A,a,b)));
 let T0=build(hat),T=build(J);
 assert(rank(T0)===D&&rank(T)===D,'both mixed certificates');
 let detChecks=0;
 for(let g=0;g<groups.length;g++)if(!groups[g].both){let cc=contrasts.filter(a=>red[a[0][0]].g===g),K=cc.map(a=>cc.map(b=>bil(J,a,b)));
  if(cc.length===1)assert(cmp(K[0][0],ONE)>=0,'length');
  else {assert(cmp(sub(mul(K[0][0],K[1][1]),mul(K[0][1],K[1][0])),Q(1,4))>=0,'triangle determinant');assert(cmp(add(K[0][0],K[1][1]),Q(8))<=0,'triangle trace');}
  detChecks++;}
 // Verify the exact stated sufficient perturbation product is less than one.
 assert(cmp(mul(Q(97*97*32*(L+1)*L*L),Q(1,1000000n*BigInt(L+2)**3n)),ONE)<0,'spread product');
 return {q,ss,id,L,N,D,signs,signs2,detChecks};
}
function run(){let cases=[];
 for(let q=0;q<=5;q++)for(let k=0;k<=5;k++)for(let triples=0;triples<=k;triples++){
  if(q+k===0)continue;
  const ss=[...Array(k-triples).fill(2),...Array(triples).fill(3)];
  for(let id of [0,1,2])cases.push(caseSet(q,ss,id));}
 let sum=k=>cases.reduce((s,x)=>s+x[k],0);
 return {cases,stats:{cases:cases.length,upperSigns:sum('signs'),perturbSigns:sum('signs2'),rankChecks:4*cases.length,mixedCertificates:2*cases.length,contrastChecks:sum('detChecks'),maxN:Math.max(...cases.map(c=>c.N)),maxL:Math.max(...cases.map(c=>c.L))}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

