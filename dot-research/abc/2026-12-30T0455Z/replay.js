'use strict';
// Exact arithmetic; run node on this file.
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

const pow=(a,n)=>{let z=ONE;for(let i=0;i<n;i++)z=mul(z,a);return z;};
function orth(m){return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?ONE:Math.floor(i/2)===Math.floor(j/2)?Q(-1):Z));}
function code(m,M){let d=Math.ceil(m/2),G=orth(m);
 if(M===1&&m===5){d=2;const us=[Q(0),Q(8,11),Q(40,13),Q(-40,13),Q(-8,11)];
 const xy=us.map(u=>{const z=mul(u,u),a=add(ONE,z);return [div(sub(ONE,z),a),div(mul(Q(2),u),a)];});
 G=xy.map(a=>xy.map(b=>add(mul(a[0],b[0]),mul(a[1],b[1]))));}
 else if(M===1&&m>=7&&m<=9){d=3;const bank=[[0,1],[2,1],[4,1],[0,-1],[2,-1],[4,-1],[1,0],[3,0],[5,0]].slice(0,m),cs=[ONE,HALF,Q(-1,2),Q(-1),Q(-1,2),HALF];
 G=bank.map(a=>bank.map(b=>add(mul(Q(a[1]?2:3,3),mul(Q(b[1]?2:3,3),cs[(a[0]-b[0]+6)%6])),Q(5*a[1]*b[1],9))));}
 else assert(m<=6,'unproved code dimension in control');
 const c=Q(1,M+2);for(let i=0;i<m;i++)for(let j=0;j<m;j++)assert(i===j?eq(G[i][j],ONE):cmp(G[i][j],c)<=0,'code bound');assert(psdRank(G)===d,'code rank');return {G,d};}
function caseSet(q,ms,eInv,repeat){
 let k=ms.length,labels=[],groups=[];
 for(let g=0;g<q;g++)groups.push({both:true,m:repeat?2+(g%2):1});
 for(let m of ms)groups.push({both:false,m});
 for(let g=0;g<groups.length;g++)for(let a=0;a<groups[g].m;a++)labels.push({g,a,both:groups[g].both});
 let eta=Q(1,eInv),t=sub(HALF,eta),N=labels.length;
 let D0=1+q+ms.reduce((s,m)=>s+Math.ceil(m/2),0),ranks=[],ideal=[];
 for(let exceptional=-1;exceptional<k;exceptional++){
  const E=exceptional<0?-1:q+exceptional,M=E<0?0:q+ms.reduce((s,m,i)=>s+(i===exceptional?0:m),0);
  const C=E<0?null:code(ms[exceptional],M);let T=E<0?t:div(mul(Q(M),mul(t,t)),add(ONE,mul(Q(M-1),t)));
  function gdot(a,b){
   if(a.g!==b.g)return t;
   if(a.both||a.a===b.a)return ONE;
   if(E===a.g)return add(T,mul(sub(ONE,T),C.G[a.a][b.a]));
   if(E>=0)return t;
   return Math.floor(a.a/2)===Math.floor(b.a/2)?sub(mul(Q(2),t),ONE):t;
  }
  const G=labels.map(a=>labels.map(b=>gdot(a,b))),D=E<0?D0:M+C.d;
  assert(psdRank(G)===D,'full rank');
  let margin=eta;
  for(let i=0;i<N;i++)for(let j=0;j<i;j++)if(labels[i].g===labels[j].g&&!labels[i].both)margin=minQ(margin,sub(HALF,G[i][j]));
  assert(cmp(margin,Z)>0,'neither margin');
  const omega=minQ(div(eta,Q(2)),margin),base=add(ONE,mul(Q(8),eta));
  const rs=labels.map(a=>mul(pow(base,a.g),add(ONE,mul(omega,Q(a.a,groups[a.g].m)))));
  let both=0,neither=0,middle=0;
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
   assert(cmp(rs[i],rs[j])<0,'distinct increasing physical radii');
   let dist=sub(add(mul(rs[i],rs[i]),mul(rs[j],rs[j])),mul(Q(2),mul(mul(rs[i],rs[j]),G[i][j])));
   assert(cmp(dist,Z)>0,'collision');let ij=cmp(dist,mul(rs[j],rs[j])),ji=cmp(dist,mul(rs[i],rs[i]));
   if(labels[i].g===labels[j].g){if(labels[i].both){assert(ij<0&&ji<0,'both');both+=2;}else{assert(ij>0&&ji>0,'neither');neither+=2;}}
   else {assert(ij<0&&ji>0,'middle');middle+=2;}
  }
  ranks.push({exceptional,rank:D,both,neither,middle,signs:N*(N-1),margin:margin.join('/')});
 }
 return {q,ms,eInv,repeat,N,answer:Math.min(...ranks.map(x=>x.rank)),ranks};
}
function run(){const cases=[];
 for(let q=0;q<=3;q++)for(let k=1;k<=3;k++){
  if(q+k<2)continue;
  function rec(ms,lo){if(ms.length===k){for(let eInv of [1000,1000000])cases.push(caseSet(q,ms,eInv,eInv===1000000));return;}for(let m=lo;m<=6;m++)rec(ms.concat(m),m);}
  rec([],2);
 }
 for(let m=7;m<=9;m++)for(let v of [1000,1000000000])cases.push(caseSet(1,[m],v,true));
 const ranks=cases.flatMap(x=>x.ranks),sum=k=>ranks.reduce((s,x)=>s+x[k],0);
 return {cases,stats:{cases:cases.length,constructions:ranks.length,maxN:Math.max(...cases.map(x=>x.N)),literalSigns:sum('signs'),both:sum('both'),neither:sum('neither'),middle:sum('middle'),maxRank:Math.max(...ranks.map(x=>x.rank))}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

