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

function idot(a,b){let s=0n;for(let j=0;j<a.length;j++)s+=a[j]*b[j];return s;}
function vectors(d){let n=BigInt(d),b=n-1n,z=n*b,scale=8n*n;
 let v=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?n-1n:-1n));
 return [...v.map(a=>a.map(x=>scale*x+1n)),Array(d).fill(-scale),...v.map(a=>a.map(x=>scale*(-b*x-z)))];}
function checkBank(d){
 let P=vectors(d),N=P.length,norms=P.map(p=>idot(p,p)),seen=new Set(P.map(p=>p.join(',')));
 assert(seen.size===N&&norms.every(v=>v>0n),'labels nonzero distinct');
 const S=P.map((p,i)=>P.map((y,j)=>{let m=2n*idot(p,y)-norms[i];assert(m!==0n,'strict');return m>0n;}));
 for(let j=0;j<d;j++)assert(P[0].every((_,k)=>8n*P.slice(0,d).reduce((s,p)=>s+p[k],0n)+P[d][k]===0n),'barycenter');
 let pc=S.map(r=>r.slice(d+1).filter(Boolean).length),dc=P.map((_,j)=>S.slice(0,d).filter(r=>r[j]).length);
 assert(pc.every(x=>x>=d-1),'primal');assert(dc.every(x=>x<=d-1),'dual');
 assert(pc.slice(0,d).every(x=>x===d-1)&&pc.slice(d).every(x=>x===d),'covered counts');
 assert(S.every(r=>r[d+1]||r[d+2]),'two witnesses cover all');
 assert(P.every((_,j)=>S.some(r=>!r[j])),'no single covers all');
 if(d>=3)assert(dc.slice(0,d+1).every(x=>x<d-1),'dual slack nonwitness');
 return {d,N,signs:N*N,primalConstraints:N,dualConstraints:N,W:Q(d,d-1).join('/'),K:2,S};
}
function det(A){let M=A.map(r=>r.slice()),n=M.length,b=1n,sg=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&M[j][k]===0n)j++;if(j===n)return 0n;if(j!==k){[M[j],M[k]]=[M[k],M[j]];sg=-sg;}let p=M[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=M[i][j]*p-M[i][k]*M[k][j];assert(v%b===0n,'Bareiss divisibility');M[i][j]=v/b;}for(let i=k+1;i<n;i++)M[i][k]=0n;b=p;}return sg*M[n-1][n-1];}
function combos(n,k,visit){function rec(a,lo){if(a.length===k){visit(a);return;}for(let j=lo;j<=n-(k-a.length);j++)rec(a.concat(j),j+1);}rec([],0);}
function generic(d,S){
 const base=vectors(d),Ns=base.map(p=>idot(p,p)),lcm=Ns.reduce((a,b)=>a*b/gcd(a,b),1n),P0=base.map((p,i)=>p.map(x=>x*(lcm/Ns[i])));
 let seed=12345+d;
 for(let attempt=0;attempt<100;attempt++){
  const P=P0.map(p=>p.map(x=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return x*1000000000n+BigInt(seed%201)-100n;})),N=P.length;
  let A=[Array(d).fill(0n),...P],good=true,dist=new Set(),dc=0;
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let v=A[i].map((x,k)=>x-A[j][k]),s=idot(v,v).toString();if(dist.has(s)||s==='0')good=false;dist.add(s);dc++;}
  if(!good)continue;
  let ac=0,sc=0;
  combos(A.length,d+1,I=>{ac++;if(det(I.map(i=>[...A[i],1n]))===0n)good=false;});
  if(!good)continue;
  combos(A.length,d+2,I=>{sc++;if(det(I.map(i=>[...A[i],idot(A[i],A[i]),1n]))===0n)good=false;});
  if(!good)continue;
  for(let target=0;target<N;target++)for(let candidate=0;candidate<N;candidate++){
   let m=2n*idot(P[target],P[candidate])-idot(P[candidate],P[candidate]);assert(m!==0n&&(m>0n)===S[target][candidate],'original-coordinate strict sign');}
  // Recover the barycentric positivity in inverted coordinates, from these perturbed physical points.
  let inv=P.slice(0,d+1).map(p=>{let len=idot(p,p);return p.map(x=>Q(x,len));});
  let B=Array.from({length:d+1},(_,i)=>inv.map(p=>i===d?ONE:p[i])),rhs=Array.from({length:d+1},(_,i)=>[i===d?ONE:Z]),w=solve(B,rhs).map(r=>r[0]);
  assert(w.every(v=>cmp(v,Z)>0),'origin in actual inverted simplex');
  return {d,N,attempt,distanceChecks:dc,affineChecks:ac,sphereChecks:sc,originalSigns:N*N,P:P.map(a=>a.map(String)),barycentric:w.map(x=>x.join('/'))};
 }
 throw Error('no generic control');
}
function run(){let banks=[],genericCases=[];
 for(let d of [...Array.from({length:31},(_,i)=>i+2),40,48,64,80,96,128]){
  let a=checkBank(d);if(d<=5)genericCases.push(generic(d,a.S));delete a.S;banks.push(a);}
 return {banks,genericCases,stats:{dimensions:banks.length,maxD:Math.max(...banks.map(x=>x.d)),invertedSigns:banks.reduce((s,x)=>s+x.signs,0),primalConstraints:banks.reduce((s,x)=>s+x.primalConstraints,0),dualConstraints:banks.reduce((s,x)=>s+x.dualConstraints,0),genericOriginalSigns:genericCases.reduce((s,x)=>s+x.originalSigns,0),genericDistances:genericCases.reduce((s,x)=>s+x.distanceChecks,0),genericAffine:genericCases.reduce((s,x)=>s+x.affineChecks,0),genericSpheres:genericCases.reduce((s,x)=>s+x.sphereChecks,0)}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));

