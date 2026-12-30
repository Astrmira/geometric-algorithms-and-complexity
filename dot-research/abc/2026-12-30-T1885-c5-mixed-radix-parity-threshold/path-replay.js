
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0;
function model(m,k){let M=[1];for(let i=0;i<k;i++)M.push(M.at(-1)*m);let digit=(a,p)=>Math.floor(a/M[p])%m,first=(a,b)=>{for(let p=0;p<k;p++)if(digit(a,p)!==digit(b,p))return p;throw Error('equal');},pair=(a,b)=>M[first(a,b)],vs=(a,b)=>sg(digit(b,first(a,b))-digit(a,first(a,b))),order=(a,b)=>a===b?0:vs(b,a);return {m,k,M,digit,first,pair,vs,order};}
function checkColor(C,par,A){let {m,k,M,digit,first,pair,vs,order}=C;assert(A.length===k+2&&new Set(A).size===A.length,'size');A=A.slice().sort((x,y)=>x-y);for(let a of A)for(let p=0;p<k;p++)assert(digit(a,p)>=1&&digit(a,p)<=m-3&&digit(a,p)%2===par[p],'color');let a=A[0],u=a+1,b=null,c=null,p=null,levels=[];for(let v of A.slice(1)){let g=-1;for(let j=0;j<k;j++)if(v-a>M[j])g=j;assert(g>=0,'first gap');levels.push(g);}
for(let i=1;i<A.length-1;i++){let pp=first(A[i],A[i+1]);if(A[i]-a>M[pp]){b=A[i];c=A[i+1];p=pp;break;}}assert(b!==null,'gap chain');let q=0;if(p===0&&Math.min(digit(b,0),digit(c,0))<digit(u,0)&&digit(u,0)<Math.max(digit(b,0),digit(c,0))){for(let j=1;j<k;j++)q+=(m-1)*M[j];}else{for(let j=0;j<p;j++)q+=digit(b,j)*M[j];q+=(Math.min(digit(b,p),digit(c,p))+1)*M[p];for(let j=p+1;j<k;j++)q+=(m-1)*M[j];}
let F=[a,u,b,c,q].sort((x,y)=>x-y);assert(F[0]===a&&F[1]===u&&new Set(F).size===5,'first pair');assert(F.every(x=>x===u||digit(x,0)!==digit(u,0)),'u singleton');for(let z of F.slice(2)){let K=1;for(let w of F)if(w!==z)K=Math.max(K,pair(w,z));assert(z-u>K-1,'tail far');}
let O=[u,b,c,q].sort(order),colors=O.map(z=>z===u||z===q?0:1);assert(colors[0]===colors[2]&&colors[1]===colors[3]&&colors[0]!==colors[1],'angular');assert([u,q].every(z=>Array.from({length:k},(_,j)=>digit(z,j)).some((d,j)=>d<1||d>m-3||d%2!==par[j])),'outside color');
function V(G){let cost=0,sign=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){cost+=pair(G[i],G[j]);sign*=vs(G[i],G[j]);}return {cost,sign};}
let signs=[],checks=0;for(let i=0;i<5;i++){let G=F.filter((_,z)=>z!==i),costs=G.map((v,j)=>{let d=V(G.filter((_,h)=>h!==j));return {cost:2*v+d.cost,sign:(j%2?1:-1)*d.sign};});assert(costs.every((x,j)=>!j||x.cost>costs[0].cost),'affine');signs.push(costs[0].sign);checks+=3;}
let L=null;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let d=V(F.filter((_,h)=>h!==i&&h!==j)),z={cost:4*F[i]+2*F[j]+d.cost,sign:((i+j)%2?-1:1)*d.sign};if(!i&&j===1)L=z;else{assert(z.cost>L.cost,'lift');checks++;}}
let pos=F.filter((_,i)=>signs[i]*L.sign*(i%2?-1:1)>0);assert(pos.join(',')===[a,b,c].join(','),'positive circuit');return {A,p,par,F,pos,u,q,levels,signs,lift:L.sign,checks};}
function randomControls(m,k,N){let C=model(m,k),seed=782947+91*k+m,stats={},examples={},sum=0;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
for(let t=0;t<N;t++){let par=Array.from({length:k},()=>rand(2)),D=par.map(p=>Array.from({length:m-3},(_,j)=>j+1).filter(x=>x%2===p)),A=[];let base=D.map(d=>d[rand(d.length)]),attempts=0;while(A.length<k+2){let ds;attempts++;assert(attempts<10000,'sample pool');if(t%3===0||attempts>100)ds=D.map(d=>d[rand(d.length)]);else if(t%3===1){let p=rand(k),d=base.slice();for(let j=p;j<k;j++)d[j]=D[j][rand(D[j].length)];ds=d;}else {let d=base.slice(),j=rand(k);d[j]=D[j][rand(D[j].length)];ds=d;}let a=ds.reduce((s,v,j)=>s+v*C.M[j],0);if(!A.includes(a))A.push(a);}
let r=checkColor(C,par,A);stats[r.p]=(stats[r.p]||0)+1;sum+=r.checks;if(!(r.p in examples))examples[r.p]=r;}
return {m,k,N,checks:sum,stats,examples};}

const bsg=z=>z>0n?1:z<0n?-1:0,abs=z=>z<0n?-z:z;
function det(M){M=M.map(a=>a.slice());let n=M.length,prev=1n,sgn=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn;}let p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=M[i][j]*p-M[i][k]*M[k][j];assert(num%prev===0n,'Bareiss');M[i][j]=num/prev;}M[i][k]=0n;}prev=p;}return sgn*M[n-1][n-1];}
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return abs(a)},lcm=(a,b)=>a/gcd(a,b)*b;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function literal(m,k,w){let C=model(m,k),D=10000n*BigInt(m)**3n,P=C.M[k-1],td=D**BigInt(2*P-1),A=[],L=[],xd=[];
for(let i of w.F){let tn=0n;for(let p=0;p<k;p++)tn+=BigInt(C.digit(i,p))*D**BigInt(2*(P-C.M[p]));let W=D**BigInt(4*(i+1)),xN=2n*W,xD=W*W+1n,c=td*td+tn*tn,y=td*td-tn*tn,z=2n*td*tn;xd.push(xD);A.push([xD*c,xN*c,xD*y,xD*z]);L.push([xD*xD*c,xD*xN*c,xD*xD*y,xD*xD*z,(xD*xD+xN*xN)*c]);}
let cof=A.map((_,i)=>det(A.filter((_,j)=>j!==i))*BigInt(i%2?-1:1)),lift=det(L);assert(bsg(lift)===w.lift,'literal lift');for(let i=0;i<5;i++)assert(bsg(cof[i])*(i%2?-1:1)===w.signs[i],'literal affine');for(let j=0;j<4;j++)assert(cof.reduce((s,x,i)=>s+x*A[i][j],0n)===0n,'literal residual');let prod=xd.reduce((s,x)=>s*x,1n),v=cof.reduce((s,x,i)=>s+x*L[i][4]*(prod/xd[i]),0n);assert(v===lift,'quadratic identity');assert(w.F.filter((_,i)=>bsg(cof[i])*bsg(lift)>0).join(',')===w.pos.join(','),'positive');return {m,k,D:String(D),w,liftDigits:abs(lift).toString().length,residuals:4,identity:true};}
function tightChain(m,k){let C=model(m,k),a=C.M.slice(0,k).reduce((s,x)=>s+x,0),A=[a],b=a;for(let p=0;p<k;p++){b+=2*C.M[p];A.push(b);}let path=A.slice();A.push(b+2*C.M[k-1]);let w=checkColor(C,Array(k).fill(1),A);assert(w.p===k-1,'not highest');return {path,w};}

function physicalPath(m,k){let C=model(m,k),r=tightChain(m,k),a=r.path[0],b=r.path.at(-1),D=10000n*BigInt(m)**3n,P=C.M[k-1],td=D**BigInt(2*P-1),td2=td*td,pow=C.M.slice(0,k).map(M=>D**BigInt(2*(P-M))),tn=i=>pow.reduce((s,x,j)=>s+x*BigInt(C.digit(i,j)),0n),xn=i=>{let W=D**BigInt(4*(i+1));return [2n*W,W*W+1n]},tb=tn(b),X=xn(a);let hit=[],pos=0,neg=0;
for(let i=0;i<C.M[k];i++){let t=tn(i),x=xn(i),zN=x[0]*X[1],zD=x[1]*X[0],uN=4n*(t-tb)**2n*td2,uD=(td2+t*t)*(td2+tb*tb),score=(2n*zN*zD-zN*zN)*uD-uN*zD*zD;assert(score!==0n,'boundary');if(score>0n){hit.push(i);pos++;}else neg++;}
assert(hit.join(',')===r.path.join(','),'path literal');return {m,k,D:String(D),path:hit,positive:pos,negative:neg,checks:pos+neg};}

console.log(JSON.stringify([1,2,3].map(k=>physicalPath(8,k))));
