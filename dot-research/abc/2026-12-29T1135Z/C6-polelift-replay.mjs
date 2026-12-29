
const ok=(x,s)=>{if(!x)throw Error(s)},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a;};
const D=101n,M=1000003n,mod=x=>Number((x%M+M)%M),P=Number(M),nmod=x=>(x%P+P)%P;
function pow(a,b){let r=1;while(b){if(b%2)r=nmod(r*a);a=nmod(a*a);b=Math.floor(b/2);}return r;}
function rank(A){A=A.map(t=>t.map(mod));let r=0;for(let j=0;j<5&&r<A.length;j++){let i=r;while(i<A.length&&A[i][j]===0)i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let v=pow(A[r][j],P-2);for(let z=j;z<5;z++)A[r][z]=nmod(A[r][z]*v);for(let i=r+1;i<A.length;i++){let a=A[i][j];for(let z=j;z<5;z++)A[i][z]=nmod(A[i][z]-a*A[r][z]);}r++;}return r;}
function lp(P,Q){let [x,y]=P,[u,v]=Q,A=y-v,Bb=u-x,C=x*v-u*y,g=gcd(gcd(A,Bb),C);A/=g;Bb/=g;C/=g;if(A<0n||A===0n&&Bb<0n){A=-A;Bb=-Bb;C=-C;}return[A,Bb,C];}
function polygon(V,count,used){let A=V.map(([x,y])=>[B(x)*D,B(y)*D]);for(let [x]of A){ok(!used.has(x),"unique corner abscissa");used.add(x);}for(let i=0;i<V.length;i++){let [x,y]=V[i],[u,v]=V[(i+1)%V.length],s=0;for(let h=1;h<101&&s<count;h++){let X=B((101-h)*x+h*u),Y=B((101-h)*y+h*v);if(!used.has(X)){used.add(X);A.push([X,Y]);s++;}}ok(s===count,"edge labels");}return A;}
function mix(n){let P=[];for(let i=-n;i<=n;i++)if(i!==0)P.push([B(i)*D,B(i*(i%2===0?1:-1))*D]);return P;}
const cases=[];cases.push({name:"two mixed tangents",P:mix(12)});
let L=[[-60,0],[-51,-15],[-34,-13],[-18,1],[-31,15],[-49,12]];
for(let k=3;k<=7;k++){let used=new Set();cases.push({name:"one polygon",P:polygon(L,k,used)});}
for(let j=0;j<4;j++){let used=new Set(),A=polygon(L,4,used),V=L.map(([x,y])=>[x+90,y+j*7]);cases.push({name:"two polygons",P:A.concat(polygon(V,4,used))});}
let used=new Set(),Q=[];for(let i=1;i<=10;i++)Q.push([-B(i)*D,-2n*B(i)*D]);Q.push([D,5n*D],[2n*D,6n*D],[3n*D,7n*D]);cases.push({name:"collinear sides",P:Q});
let lineChecks=0,signChecks=0,rankChecks=0,coverStates=0,mixed=0,records=[];
for(let {name,P}of cases){let n=P.length,all=new Map(),k=5;ok(new Set(P.map(t=>String(t[0]))).size===n&&P.every(t=>t[0]!==0n),"pole exclusions");for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let L=lp(P[i],P[j]);if(L[1]!==0n)all.set(L.join(","),L);}let F=[];
 let rows=P.map(([x,y])=>[D*D*x,D*x*x,x*x*x,D*(y*x+D*D),x*(y*x+D*D)]);
 for(let L of all.values()){lineChecks++;let[A,Bb,C]=L,hit=[],sgn=0,bad=false;for(let i=0;i<n;i++){let[x,y]=P[i],z=x*(A*x+Bb*y+C);signChecks++;if(z===0n){hit.push(i);continue;}let s=z>0n?1:-1;if(sgn&&s!==sgn){bad=true;break;}sgn=s;}if(bad||hit.length<k)continue;ok(rank(hit.map(i=>rows[i]))===4,"rich facet rank");rankChecks++;F.push(hit);}
 let m=F.filter(t=>t.some(i=>P[i][0]<0n)&&t.some(i=>P[i][0]>0n)).length;ok(m<=2,"mixed tangent bound");mixed+=m;if(F.some(t=>t.length<n))ok(rank(rows)===5,"full dimension");
 let l=F.length;ok(l<=20,"small replay");let S=Array(n).fill(0);F.forEach((t,i)=>t.forEach(v=>S[v]|=1<<i));let dp=Array(1<<l).fill(Infinity);dp[0]=0;for(let x of S){if(!x)continue;let next=dp.slice();for(let z=0;z<dp.length;z++){if(Number.isFinite(dp[z])){let w=z|x;next[w]=Math.min(next[w],dp[z]+1);coverStates++;}}dp=next;}let T=dp.at(-1);ok(T<=n/k+2,"transversal bound");records.push({name,n,lines:l,mixed:m,minCover:T});}
console.log(JSON.stringify({cases:cases.length,lineChecks,signChecks,rankChecks,coverStates,mixed,records},null,2));