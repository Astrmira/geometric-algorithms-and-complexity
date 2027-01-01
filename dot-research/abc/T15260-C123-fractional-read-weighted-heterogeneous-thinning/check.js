let assertions=0,banks=0,heterogeneousBanks=0,inactiveLabels=0,randomOutcomes=0,exactIntensityChecks=0,conditionalDegreeChecks=0,weightedPairLoadChecks=0,finnerExactChecks=0,subsetProductChecks=0,secondMomentChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

const mask=a=>a.reduce((m,i)=>m|(1<<i),0),count=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function pow(x,n){let y=one;for(let i=0;i<n;i++)y=mul(x,y);return y;}
function prod(a){return a.reduce(mul,one);}
const fac=n=>{let x=1n;for(let i=1n;i<=BigInt(n);i++)x*=i;return R(x);};
function run(N,edges,p){
 let A=p.map((x,i)=>cmp(x,z)>0?i:-1).filter(i=>i>=0),P=sum(p),prob=Rmask=>prod(p.map((x,i)=>Rmask&(1<<i)?x:sub(one,x))),pi=m=>prod(p.filter((_,i)=>m&(1<<i)).map(x=>sub(one,x)));
 let E=edges.map((a,i)=>{let m=mask(a),s=R(1+i%4),w=mul(s,pi(m)),lambda=sum(p.filter((_,j)=>m&(1<<j)));return {m,s,w,lambda,a:mul(w,lambda)};}).filter(e=>cmp(e.lambda,z)>0);
 let mu=sum(E.map(e=>e.a)),L=Math.max(...E.map(e=>Number(e.s[0]))),d_w=p.map((_,i)=>sum(E.filter(e=>e.m&(1<<i)).map(e=>e.w)));
 for(let [u,v] of choose(A.length,2)){let a=A[u],b=A[v],load=sum(E.filter(e=>(e.m&(1<<a))&&(e.m&(1<<b))).map(e=>e.s));L=Math.max(L,Number(load[0]));}
 let M=R(L),d=sum(A.map(i=>mul(p[i],d_w[i])));ok(cmp(mu,d)===0,"exact sampling-weighted degree intensity identity");
 let total=z,EY=z,EY2=z,Edeg=zero(N),cond=zero(N);
 for(let Rm=0;Rm<(1<<N);Rm++){
   let Pr=prob(Rm),sur=E.filter(e=>(e.m&Rm)===0),deg=p.map((_,i)=>sum(sur.filter(e=>e.m&(1<<i)).map(e=>e.s))),Y=sum(sur.map(e=>mul(e.lambda,e.s))),Y2=sum(A.map(i=>mul(p[i],deg[i])));
   ok(cmp(Y,Y2)===0,"actual surviving weighted sampling intensity identity");exactIntensityChecks++;
   total=add(total,Pr);EY=add(EY,mul(Pr,Y));EY2=add(EY2,mul(Pr,sq(Y)));Edeg=plus(Edeg,scale(deg,Pr));
   for(let v of A)if(!(Rm&(1<<v)))cond[v]=add(cond[v],mul(Pr,deg[v]));
   randomOutcomes++;
 }
 ok(cmp(total,one)===0&&cmp(EY,mu)===0,"exact heterogeneous expectation");
 let E2=z;for(let e of E)for(let f of E)E2=add(E2,div(mul(e.a,f.a),pi(e.m&f.m)));
 ok(cmp(EY2,E2)===0&&cmp(EY2,sq(mu))>=0,"exact heterogeneous Xi pair overlap moment");secondMomentChecks++;
 for(let v of A){
   ok(cmp(Edeg[v],d_w[v])===0&&cmp(div(cond[v],sub(one,p[v])),div(d_w[v],sub(one,p[v])))===0,"exact conditional active adjusted degree");conditionalDegreeChecks++;
   let star=E.filter(e=>e.m&(1<<v));for(let u of A)if(u!==v){
      let load=sum(star.filter(e=>e.m&(1<<u)).map(e=>e.s));ok(cmp(load,M)<=0,"fractional-read weighted pair constraint");weightedPairLoadChecks++;
   }
   // Check the exact Finner product inequality for two rational bases B and integer adjusted weights.
   for(let base of [2,3]){
      let lhs=z;for(let Rm=0;Rm<(1<<N);Rm++)if(!(Rm&(1<<v))){
         let Z=sum(star.filter(e=>(e.m&Rm)===0).map(e=>e.s)),Pr=div(prob(Rm),sub(one,p[v]));
         lhs=add(lhs,mul(Pr,pow(R(base),Number(Z[0]))));
      }
      let rhs=one;
      for(let e of star){
        let pr=div(pi(e.m),sub(one,p[v])),mgf=add(one,mul(pr,sub(pow(R(base),L),one)));rhs=mul(rhs,pow(mgf,Number(e.s[0])));
      }
      ok(cmp(pow(lhs,L),rhs)<=0,"exact fractional-read Holder inequality at weighted rational survival bank");finnerExactChecks++;
   }
 }
 for(let t=0;t<=N;t++){
   let sumProd=z;for(let ids of choose(N,t))sumProd=add(sumProd,prod(ids.map(i=>p[i])));
   ok(cmp(sumProd,div(pow(P,t),fac(t)))<=0,"actual heterogeneous small-set inclusion product sum <= P^s/s!");subsetProductChecks++;
 }
 banks++;if(p.some(x=>cmp(x,z)===0))inactiveLabels+=N-A.length;
 if(p.some(x=>cmp(x,p[0])!==0))heterogeneousBanks++;
}
let E1=[[0,1],[0,1,2],[0,2,3],[1,4,5],[2,3,6],[0,4,6],[4,5]],
 E2=[[0,1,2,3],[0,1],[1,2,4],[2,5,6],[0,3,7],[1,6,7],[4,5,7],[2,4]],
 E3=[[0,1,2,3,4],[0,4,5],[1,2,6],[2,3,7],[4,5,8],[6,7,8],[1,5],[0,7,8],[3,6]];
for(let [N,E] of [[7,E1],[8,E2],[9,E3]])for(let caseId=0;caseId<4;caseId++){
 let p=Array.from({length:N},(_,i)=>caseId===0?R(1,3):caseId===1?R(1+i%4,6):caseId===2?i%3===0?z:R(1+i%4,7):i%4===1?z:R(2+i%3,7));
 run(N,E,p);
}
const result={banks,heterogeneousBanks,inactiveLabels,randomOutcomes,exactIntensityChecks,conditionalDegreeChecks,weightedPairLoadChecks,finnerExactChecks,subsetProductChecks,secondMomentChecks,assertions};
console.log(JSON.stringify(result));
