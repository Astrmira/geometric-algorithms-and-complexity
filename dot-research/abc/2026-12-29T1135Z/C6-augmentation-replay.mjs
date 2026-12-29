
const ok=(x,s)=>{if(!x)throw Error(s)},P=1000003,mod=x=>(x%P+P)%P;let state=0x85c973;
function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state;}
function pow(a,b){let r=1;a=mod(a);while(b>0){if(b%2)r=mod(r*a);a=mod(a*a);b=Math.floor(b/2);}return r;}
function rank(A){A=A.map(x=>x.map(mod));let m=A.length,n=A[0].length,r=0;for(let j=0;j<n&&r<m;j++){let i=r;while(i<m&&A[i][j]===0)i++;if(i===m)continue;[A[i],A[r]]=[A[r],A[i]];let inv=pow(A[r][j],P-2);for(let k=j;k<n;k++)A[r][k]=mod(A[r][k]*inv);for(let i=r+1;i<m;i++){let a=A[i][j];if(a)for(let k=j;k<n;k++)A[i][k]=mod(A[i][k]-a*A[r][k]);}r++;}return r;}
function poly(F,u){let c=[1];for(let j of F){let d=Array(c.length+1).fill(0);for(let i=0;i<c.length;i++){d[i]=mod(d[i]-u[j]*c[i]);d[i+1]=mod(d[i+1]+c[i]);}c=d;}return c;}
function inter(F){return F[0].filter(x=>F.every(S=>S.includes(x))).length;}
function cond(F){for(let m=1;m<(1<<F.length);m++){let I=F.filter((_,i)=>m&(1<<i));if(I.length+inter(I)>5)return false;}return true;}
function comb(n,k){let A=[];function g(a,s){if(a.length===k){A.push(a);return;}for(let i=s;i<=n-(k-a.length);i++)g([...a,i],i+1);}g([],0);return A;}
function roots(n){let S=new Set();while(S.size<n)S.add(next()%(P-1)+1);return [...S].sort((a,b)=>a-b);}
let basis=[[1,0,2,0,1],[1,0,0,0,-1],[0,2,0,2,0],[1,0,-6,0,1],[0,4,0,-4,0]];ok(rank(basis)===5,"quartic basis");
let sphereChecks=0;for(let i=-100;i<=100;i++){let u=BigInt(i),D=(1n+u*u)**2n,F=[(1n-u*u)*(1n+u*u),2n*u*(1n+u*u),1n-6n*u*u+u**4n,4n*u*(1n-u*u)];ok(F.reduce((s,x)=>s+x*x,0n)===2n*D*D,"sphere");sphereChecks++;}
let patterns=0,positive=0,negative=0,rankTrials=0;for(let n=5;n<=15;n++){let C=comb(n,4);for(let s=2;s<=5;s++)for(let k=0;k<700;k++){let ids=new Set();while(ids.size<s)ids.add(next()%C.length);let F=[...ids].map(x=>C[x]),good=cond(F),okrank=false;for(let attempt=0;attempt<4;attempt++){let u=roots(n),r=rank(F.map(t=>poly(t,u)));rankTrials++;if(!good){ok(r<s,"forced dependence");break;}if(r===s){okrank=true;break;}}if(good)ok(okrank,"nonzero example");patterns++;if(good)positive++;else negative++;}}
let fiveChecks=0,edgeCases=0,vertexCases=0,emptyCases=0,facetCounts=[];
for(let n of[7,8,9]){let u=roots(n),F=comb(n,4).filter(S=>{let signs=u.map((x,i)=>S.includes(i)?0:S.reduce((r,j)=>r*Math.sign(x-u[j]),1)).filter(x=>x);return signs.every(x=>x===signs[0]);});ok(F.length===n*(n-3)/2,"actual facet count");facetCounts.push(F.length);let polyF=F.map(S=>poly(S,u)),tr=comb(5,3),qu=comb(5,4);
 for(let I of comb(F.length,5)){let S=I.map(i=>F[i]),Q=I.map(i=>polyF[i]),four=qu.find(J=>inter(J.map(j=>S[j]))>=2);
 if(four){ok(rank(four.slice(0,3).map(j=>Q[j]))===3,"edge common kernel rank");edgeCases++;}
 else if(inter(S)>0){ok(rank(Q.slice(0,4))===4&&rank(Q)===4,"vertex common kernel rank");vertexCases++;}
 else{ok(cond(S)&&rank(Q)===5,"empty common kernel rank");emptyCases++;}fiveChecks++;}}
console.log(JSON.stringify({sphereChecks,patterns,positive,negative,rankTrials,facetCounts,fiveChecks,edgeCases,vertexCases,emptyCases},null,2));