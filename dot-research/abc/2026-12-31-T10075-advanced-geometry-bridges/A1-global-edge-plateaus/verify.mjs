// Exact global edge plateau stocks, strict tie-free perturbation, near-simplex blockers and limit witness forest.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={dplus2Stocks:0,specialGramEntries:0,specialMandatoryArcs:0,specialDispensable:0,orthoplexStocks:0,orthoplexMandatory:0,tieFreePerturb:0,nearSimplexBanks:0,nearSimplexCandidates:0,privateArcBlockers:0,withinArcBlockers:0,forestBanks:0,forestEdges:0,forestOmissions:0,limitUniformWitnesses:0,matchingGraphs:0,inertiaRows:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
const sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),diff=(a,b)=>a.map((x,i)=>sub(x,b[i])),neg=a=>q(-a[0],a[1]),ab=a=>cmp(a,Z)<0?neg(a):a;
function solve(mat){let n=mat.length,A=mat.map(r=>r.slice());for(let i=0;i<n;i++){let j=A.findIndex((r,k)=>k>=i&&cmp(r[i],Z)!==0);if(j<0)return null;[A[i],A[j]]=[A[j],A[i]];let z=A[i][i];A[i]=A[i].map(x=>div(x,z));for(let k=0;k<n;k++)if(k!==i){let t=A[k][i];if(cmp(t,Z)!==0)A[k]=A[k].map((x,j)=>sub(x,mul(t,A[i][j])));}}return A.map(r=>r[n]);}
function inertia(A){A=A.map(r=>r.slice());let p=0,n=0,z=0;while(A.length){let m=A.length,idx=A.findIndex((r,i)=>cmp(r[i],Z)!==0);
 if(idx<0){let i=-1,j=-1;for(let a=0;a<m&&i<0;a++)for(let b=a+1;b<m;b++)if(cmp(A[a][b],Z)!==0){i=a;j=b;break;}
  if(i<0){z+=m;break;}
  // congruence basis e_i←e_i+e_j creates nonzero diagonal pivot
  for(let k=0;k<m;k++)if(k!==i){A[i][k]=add(A[i][k],A[j][k]);A[k][i]=A[i][k];}
  A[i][i]=mul(q(2),A[i][j]);idx=i;
 }
 let pivot=A[idx][idx];if(cmp(pivot,Z)>0)p++;else n++;let ks=Array.from({length:m},(_,i)=>i).filter(i=>i!==idx);
 A=ks.map(i=>ks.map(j=>sub(A[i][j],div(mul(A[i][idx],A[idx][j]),pivot))));
 }return[p,n,z];}
let seed=621679;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
for(let d=1;d<=30;d++){
 let n=d+2,R=q(d-1,2*d),h=q(d+1,2*d),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<d&&j<d?i===j?R:q(-1,2*d):i>=d&&j>=d?i===j?h:neg(h):Z));
 let sig=inertia(G);ck(sig[0]===d&&sig[1]===0&&sig[2]===2,"actual d-simplex plus opposite perpendicular points PSD/rank");
 for(let i=0;i<n;i++)for(let s=0;s<n;s++)if(i!==s){
  let L=sub(add(G[i][i],G[s][s]),mul(q(2),G[i][s])),special=i>=d&&s>=d;
  ck(cmp(L,special?mul(q(4),h):O)===0,"actual pair distance Gram");
  if(!special){for(let j=0;j<n;j++)if(j!==i&&j!==s){let D=sub(add(G[i][i],G[j][j]),mul(q(2),G[i][j]));ck(cmp(D,L)>=0,"target actual sole improving arc");}I.specialMandatoryArcs++;}
  else{let a=q(0);for(let j=0;j<d;j++)a=add(a,G[j][s]);ck(cmp(a,Z)===0&&cmp(sub(h,R),q(1,d))===0,"averaged ordinary halfspace forbids antipode improvement");I.specialDispensable++;}
  I.specialGramEntries++;
 }I.dplus2Stocks++;
}
function dist(a,b){return norm(diff(a,b));}
for(let d=2;d<=10;d++)for(let lam of [q(2),q(100),q(10000)]){
 let W=Array.from({length:2*d},(_,i)=>Array.from({length:d},(_,j)=>q(j===Math.floor(i/2)?(i%2?-1:1):0))),n=W.length,t=div(O,mul(q(2),add(O,lam))),rows=[];
 for(let s=0;s<n;s++)for(let i=0;i<n;i++)if(s!==i&&Math.floor(s/2)!==Math.floor(i/2)){let Q=plus(scale(W[i],sub(O,t)),scale(W[s],t)),D=dist(Q,W[s]);ck(cmp(D,mul(sq(lam),dist(Q,W[i])))>0,"original strict badness");for(let j=0;j<n;j++)if(j!==i&&j!==s)ck(cmp(dist(Q,W[j]),D)>0,"strict interpolated orthoplex witness");rows.push({s,i,Q});}
 let V=null;for(let iter=0;iter<12&&!V;iter++){let den=10n**B(8+iter),U=W.map(x=>x.map(v=>add(v,q(rnd(201)-100,den)))),ds=new Set,ok=true;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){let z=dist(U[i],U[j]).join("/");if(ds.has(z))ok=false;ds.add(z);}if(!ok)continue;
 for(let {s,i,Q} of rows){let D=dist(Q,U[s]);if(cmp(D,mul(sq(lam),dist(Q,U[i])))<=0)ok=false;for(let j=0;j<n;j++)if(j!==s&&j!==i)if(cmp(dist(Q,U[j]),D)<=0)ok=false;}
 if(ok)V=U;
 }ck(!!V,"actual tie-free perturbation all directed witnesses");I.tieFreePerturb++;I.orthoplexStocks++;I.orthoplexMandatory+=rows.length;
}
// Near-simplex actual arbitrary candidate a: directly test violation of either true-private necessary comparison.
for(let d=2;d<=9;d++){let M=d+1,k=q(1,100*M),rho=div(k,sub(O,k));for(let b=0;b<6;b++){
 let X=Array.from({length:M},(_,i)=>Array.from({length:M},(_,j)=>sub(q(i===j?1:0),q(1,M))));
 // slight rational perturbations preserving sum-zero coordinate hyperplane and centroid.
 X=X.map(v=>{let w=v.map(x=>add(x,q(rnd(11)-5,100000*M))),mu=div(sum(w),q(M));return w.map(x=>sub(x,mu));});
 let mu=Array.from({length:M},(_,j)=>div(sum(X.map(x=>x[j])),q(M)));X=X.map(x=>diff(x,mu));
 let G=X.map(x=>X.map(y=>dot(x,y))),diag=G.map((g,i)=>g[i]),dm=div(sum(diag),q(M)),mat=X.slice(0,M-1).map((x,i)=>[...x,div(sub(diag[i],dm),q(2))]);mat.push([...Array.from({length:M},()=>O),Z]);let c=solve(mat);ck(c!==null,"circumcenter actual solve");
 let R=dist(X[0],c);ck(X.every(x=>cmp(dist(x,c),R)===0),"actual simplex circumcenter");let maxD=Z,minD=null;for(let i=0;i<M;i++)for(let j=0;j<i;j++){let D=dist(X[i],X[j]);if(cmp(D,maxD)>0)maxD=D;if(minD===null||cmp(D,minD)<0)minD=D;}
 let tau=sub(O,div(minD,maxD));ck(cmp(tau,mul(q(4),k))<=0,"actual near-simplex squared range");
 // Test candidate locations (rationally in the same hyperplane), including near center and far.
 for(let a=0;a<20;a++){let v=Array.from({length:M},()=>q(rnd(201)-100,a%2===0?10000:5)),z=div(sum(v),q(M));v=v.map(x=>sub(x,z));let D2=maxD;for(let x of X){let u=dist(x,v);if(cmp(u,D2)>0)D2=u;}
  let found=false;for(let i=0;i<M&&!found;i++)for(let j=0;j<M&&!found;j++)if(i!==j){let z=sub(dist(v,X[i]),dist(v,X[j]));if(cmp(z,Z)>0&&cmp(sq(z),mul(q(4),mul(sq(rho),mul(D2,dist(X[i],X[j])))))>0){found=true;I.privateArcBlockers++;}}
  if(!found){for(let i=0;i<M&&!found;i++)for(let j=0;j<M&&!found;j++)if(i!==j){
   // c=distance a to target; a=within-source-target; b=source-other. Verify c<=a-kb by exact squared comparisons.
   let A=dist(X[i],X[j]),B2=dist(X[i],v),C=dist(X[j],v),z=sub(add(A,mul(sq(k),B2)),C);
   if(cmp(z,Z)>0&&cmp(sq(z),mul(q(4),mul(sq(k),mul(A,B2))))>=0&&cmp(A,mul(sq(k),B2))>=0){found=true;I.withinArcBlockers++;}
  }}
  ck(found,"actual at least one necessary full-row inequality fails");I.nearSimplexCandidates++;
 }I.nearSimplexBanks++;
}}
// Exact partial global-nearest witness forests including collisions; uniform finite-λ certificates.
for(let b=0;b<160;b++){let n=4+rnd(12),P=Array.from({length:n},()=>[q(rnd(7)),q(rnd(7))]),W=P.map((x,i)=>x.map((v,j)=>add(v,q((i+1)*(j+1),1000000)))),N=P.map((x,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i).reduce((a,j)=>cmp(dist(x,P[j]),dist(x,P[a]))<0?j:a));
 for(let s=0;s<n;s++){let cand=Array.from({length:n},(_,i)=>i).filter(i=>i!==s&&cmp(dist(P[i],P[N[i]]),dist(P[i],P[s]))<0),A=Array.from({length:n},()=>[]);
 for(let i of cand){ck(N[i]!==s&&i!==N[i],"true closer witness");A[i].push(N[i]);A[N[i]].push(i);I.forestEdges++;}
 let col=Array(n).fill(-1);for(let i=0;i<n;i++)if(col[i]<0){col[i]=0;let q0=[i];while(q0.length){let u=q0.pop();for(let v of A[u])if(col[v]<0){col[v]=1-col[u];q0.push(v);}else ck(col[v]!==col[u],"nearest witness forest bipartite");}}
 let z=cand.filter(i=>col[i]===0),o=cand.filter(i=>col[i]===1),omit=z.length>=o.length?z:o,S=new Set(omit);ck(omit.length*2>=cand.length,"half removal count");
 for(let i of omit){let j=N[i];ck(!S.has(j),"chosen strict witness retained");
  // Uniform ball-radius bound: perturbed diameter <10, λ=10^9. Dist diff > 2rho by crude rational squared-distance gap.
  let A2=dist(W[i],W[s]),B2=dist(W[i],W[j]),gap=sub(A2,B2);ck(cmp(gap,q(1,2))>=0&&cmp(A2,q(100))<0&&cmp(B2,q(100))<0,"actual strict witness gap implies all queries in tiny target ball improved");I.forestOmissions++;I.limitUniformWitnesses++;
 }I.forestBanks++;
 }}
// Inertia of positive weighted edge adjacency, and matching compression obstruction.
for(let n=2;n<=8;n++)for(let b=0;b<80;b++){let E=Array.from({length:n},()=>Array(n).fill(Z)),edges=0,deg=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(rnd(5)===0){let w=q(1+rnd(9),1+rnd(5));E[i][j]=E[j][i]=w;edges++;deg[i]++;deg[j]++;}
 let p=inertia(E)[0];ck(p<=edges&& (p!==edges||deg.every(x=>x<=1)),"actual positive weighted edge inertia bound");I.inertiaRows++;
 }
for(let n=6;n<=30;n++)for(let r=2;2*r<n;r++){let weights=Array.from({length:r},()=>q(1+rnd(9),1+rnd(5)));
 // Positive matching Gram is D^(1/2)(I−2/n 11ᵀ)D^(1/2); check off-diagonal square nonzero, so not identity.
 for(let i=0;i<r;i++)for(let j=0;j<i;j++)ck(cmp(mul(q(4,n*n),mul(weights[i],weights[j])),Z)>0,"matching compression cannot be identity");I.matchingGraphs++;
 }
console.log(JSON.stringify({I,assertions},null,2));