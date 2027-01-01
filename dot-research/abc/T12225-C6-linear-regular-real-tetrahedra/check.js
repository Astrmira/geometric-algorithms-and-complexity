"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
const stats={matchingCounts:[],slotJensen:0,combinatorialBanks:[],edgePairs:0,globalCauchy:0,physicalBanks:[]};
let seed=88172645463325252n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}
function matchings(m){let out=[];function rec(a,p){if(!a.length){out.push(p.slice());return;}for(let i=1;i<a.length;i++){p.push([a[0],a[i]]);rec(a.slice(1,i).concat(a.slice(i+1)),p);p.pop();}}rec(Array.from({length:m},(_,i)=>i),[]);return out;}
for(let m of [2,4,6,8,10,12]){
 let all=matchings(m),rows=[];
 for(let s=0;s<=m;s++){
  let good=all.filter(E=>E.every(([a,b])=>a>=s||b>=s)).length,num=1n,den=1n;
  if(s>m/2)num=0n;else for(let i=0;i<s;i++){num*=BigInt(m-s-i);den*=BigInt(m-2*i-1);}
  A(BigInt(good)*den===BigInt(all.length)*num,"exact matching probability");rows.push(good);
 }stats.matchingCounts.push({m,total:all.length,activeGood:rows});
 // Test slot Cauchy without enumerating complete matching product.
 let L=4,q=m+1;for(let pattern=0;pattern<q**L;pattern++){
  let z=pattern,r=0,s2=0;for(let j=0;j<L;j++){let x=z%q;z=Math.floor(z/q);r+=x;s2+=x*x;}
  A(L*s2>=r*r,"slot Jensen");stats.slotJensen++;
 }
}
function pairs(k){let E=[];for(let h=k-1;h>=1;h--)for(let a=h-1;a>=0;a--)E.push([a,h]);return E;}
function build(k,m){
 let P=pairs(k),H=P.length,M=m**H,N=k*M,E=[],meta=[];
 for(let l=0;l<H;l++){let L=m**(H-l-1),step=m*L,[a,b]=P[l];for(let p=0;p<M;p+=step)for(let j=0;j<L;j++){
  let c=Array.from({length:m},(_,i)=>i);for(let z=m-1;z>0;z--){let y=rand(z+1);[c[z],c[y]]=[c[y],c[z]];}
  for(let z=0;z<m;z+=2){let i=p+c[z]*L+j,jj=p+c[z+1]*L+j;
   let v=[k*i+a,k*i+b,k*jj+a,k*jj+b];E.push(v);meta.push({l,i,j:jj});
   A(Math.floor(i/step)===Math.floor(jj/step)&&Math.floor(i/L)!==Math.floor(jj/L),"first divergence");
  }
 }}
 A(E.length===H*M/2,"edge count");let deg=new Int32Array(N),seen=new Set();
 for(let e of E){A(new Set(e).size===4,"uniform");for(let a of e)deg[a]++;
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let x=Math.min(e[a],e[b]),y=Math.max(e[a],e[b]),key=x+","+y;A(!seen.has(key),"linear");seen.add(key);stats.edgePairs++;}
 }A(deg.every(x=>x===k-1),"regular");
 // Exact accounting and global weighted Cauchy for many subsets.
 for(let z=0;z<6;z++){
  let S=Array.from({length:N},()=>rand(9)<z+1),R=0,T=0,den=BigInt(M)**2n;let weighted=0n;
  for(let i=0;i<M;i++){let s=0;for(let a=0;a<k;a++)if(S[i*k+a])s++;R+=s*(s-1)/2;}
  for(let l=0;l<H;l++){let L=m**(H-l-1),step=m*L,[a,b]=P[l];for(let p=0;p<M;p+=step){let r=0;for(let i=p;i<p+step;i++)if(S[i*k+a]&&S[i*k+b])r++;T+=r;weighted+=BigInt(r*r)*(den/BigInt(step));}}
  A(R===T,"local and ancestor pair counts");A(weighted*BigInt(H*M)>=BigInt(R*R)*den,"global weighted Cauchy");stats.globalCauchy++;
 }
 stats.combinatorialBanks.push({k,m,H,M,N,edges:E.length,degree:k-1});return {k,m,H,M,N,E,meta,P};
}
for(let [k,m] of [[2,4],[2,6],[3,2],[3,4],[3,6],[4,2],[4,4]])build(k,m);
// Exact physical replay of the main pair-at-first-divergence construction
// on small restricted digit subtrees. All arithmetic rational, then one dilation.
function R(a,b=1n){if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function mul(a,b){return R(a[0]*b[0],a[1]*b[1]);}
function pow(a,n){return R(a[0]**BigInt(n),a[1]**BigInt(n));}
function inv(a){return R(a[1],a[0]);}
function rat(a,b=1){return R(BigInt(a),BigInt(b));}
function det(M){let a=M.map(r=>r.slice()),n=a.length,p=1n,s=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];s=-s;}let v=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let z=a[j][k]*v-a[j][i]*a[i][k];A(!(z%p),"Bareiss");a[j][k]=z/p;}for(let j=i+1;j<n;j++)a[j][i]=0n;p=v;}return s*a[n-1][n-1];}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n);}
function physical(k,m){
 let H=build(k,m),full=k*k*Math.ceil(Math.log(2*k)),Base=BigInt(k+full),Q=Array.from({length:k},(_,i)=>Base**BigInt(12*(k-i-1))),B=Q.map(q=>[R(BigInt(16*k*k),q),R(1n,q*q)]),leaves=[];
 for(let i=0;i<H.M;i++){
  let x=rat(0),Y=[rat(0),rat(0)],V=[rat(0),rat(0)];
  let digit=i;for(let j=0;j<H.H;j++){
   let L=m**(H.H-j-1),d=Math.floor(digit/L);digit%=L;
   let [a,b]=H.P[j],T=R(Q[b]*BigInt((b-a)*(b-a)),BigInt(16*k*k)),s=R(1n,Base**BigInt(200*j)),u=add(rat(1),R(BigInt(d),BigInt(full)*Base**10n)),su=mul(s,u),
    F=[mul(rat(2,3),mul(pow(u,3),inv(T))),mul(rat(1,6),mul(pow(u,4),pow(inv(T),2)))],
    G=[mul(rat(2),mul(pow(u,2),inv(T))),mul(rat(2,3),mul(pow(u,3),pow(inv(T),2)))];
   x=add(x,su);Y=Y.map((y,l)=>add(add(y,mul(su,V[l])),mul(pow(s,2),F[l])));V=V.map((v,l)=>add(v,mul(s,G[l])));
  }leaves.push({x,Y,V});
 }
 let lam=R(1n,Base**BigInt(500*H.H)),P=[];
 for(let L of leaves)for(let b=0;b<k;b++){let t=mul(lam,rat(b+1)),X=add(L.x,t),Z=L.Y.map((y,l)=>add(add(y,mul(t,L.V[l])),mul(pow(lam,2),B[b][l])));P.push([X,...Z.map(z=>mul(pow(lam,2),z))]);}
 let D=1n;for(let p of P)for(let v of p)D=D*v[1]/gcd(D,v[1]);let I=P.map(p=>p.map(v=>v[0]*(D/v[1]))),U=I.map(p=>p.concat(dot(p,p),1n));
 A(new Set(I.map(p=>p.join(","))).size===I.length,"physical distinct");
 let checks=0;for(let e of H.E){let M=e.map(i=>U[i]),c=Array.from({length:5},(_,j)=>(j%2?-1n:1n)*det(M.map(r=>r.filter((_,a)=>a!==j))));A(c[3]!==0n,"strict tetra volume");let sign=c[3]>0n?1n:-1n;
  for(let i=0;i<U.length;i++){let a=dot(c,U[i])*sign;A(e.includes(i)?a===0n:a>0n,"actual strict empty sphere");checks++;}
 }stats.physicalBanks.push({k,m,fullBranch:full,vertices:I.length,edges:H.E.length,sphereChecks:checks,integerDenBits:D.toString(2).length,lambdaExponent:500*H.H});
}
physical(2,4);physical(3,2);
console.log(JSON.stringify(stats,null,2));
