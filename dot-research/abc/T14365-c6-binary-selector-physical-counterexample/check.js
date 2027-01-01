
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function cons(F,t){let n=t.length,P=t.map(x=>{let a=BigInt(x);return [1n,a,a*a,a*a*a]}),A=[];for(let I of F)for(let j=0;j<n;j++)if(!I.includes(j)){let K=[...I,j],r=Array(n).fill(0n);for(let k=0;k<5;k++)r[K[k]]=(k%2?-1n:1n)*det(K.filter((_,i)=>i!==k).map(i=>P[i]));A.push(r)}return A}

function inter(a,b){return a[0]<b[0]&&b[0]<a[1]&&a[1]<b[1]||b[0]<a[0]&&a[0]<b[1]&&b[1]<a[1]}
function compat(A,B){let all=[...new Set(A.concat(B))].sort((a,b)=>a-b);for(let p of [0,1]){let j=0;for(let x of all){let C=(j+p)%2?B:A;if(C.includes(x))j++;if(j>=5)return false}}return true}
function sat(F){let N=F.length,G=Array.from({length:2*N},()=>[]),R=Array.from({length:2*N},()=>[]),ct=0;function add(a,b){G[a].push(b);R[b].push(a)}for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let a=F[i],b=F[j];for(let p=0;p<2;p++)for(let q=0;q<2;q++)if(inter(a.slice(2*p,2*p+2),b.slice(2*q,2*q+2))){ct++;let x=2*i+p,y=2*j+q;add(x,y^1);add(y,x^1)}}
let seen=new Int8Array(2*N),o=[];function dfs(i){seen[i]=1;for(let j of G[i])if(!seen[j])dfs(j);o.push(i)}for(let i=0;i<2*N;i++)if(!seen[i])dfs(i);let scc=new Int32Array(2*N);scc.fill(-1);function rev(i,k){scc[i]=k;for(let j of R[i])if(scc[j]<0)rev(j,k)}let k=0;for(let i of o.reverse())if(scc[i]<0)rev(i,k++);let bad=-1;for(let i=0;i<N;i++)if(scc[2*i]===scc[2*i+1]){bad=i;break}return {bad,ct}}
function xi(G){let n=G.length,F=[];for(let v=1;v<n-1;v++)for(let w=v+1;w<n-1;w++)if(G[v][w]){let a=v-1;while(!G[a][w])a--;let d=w+1;while(!G[v][d])d++;F.push([a,v,w,d])}return F}
function enumPers(maxn){let prev=[[0]],R=[];for(let k=2;k<=maxn;k++){let rows=[],bad=null,ct=0,totalConf=0;for(let G of prev){for(let s=0;s<1<<(k-2);s++){let S=s|(1<<(k-2)),ok=true;for(let b=0;b<k-1&&ok;b++)if(S&(1<<b)){for(let a=0;a<b;a++)if(!(S&(1<<a))&&(G[a]&~((1<<(b+1))-1))){ok=false;break}
if(b<k-2&&!(G[b]&S&~((1<<(b+1))-1)))ok=false}
if(!ok)continue;let H=G.map((g,i)=>g|((S>>i&1)<<(k-1)));H.push(S);rows.push(H);
let A=Array.from({length:k+2},(_,i)=>Array.from({length:k+2},(_,j)=>i!==j&&(i===0||j===0||i===k+1||j===k+1||((H[i-1]>>(j-1))&1)>0)));let F=xi(A),r=sat(F);totalConf+=r.ct;ct++;if(r.bad>=0){bad={H,F,r};break}}
if(bad)break}R.push({k,ct,totalConf,bad});if(bad)break;prev=rows}return R}

function comb(n,k){let a=[],r=[];function f(i){if(a.length===k){r.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1);a.pop()}}f(0);return r}
const F=[[1,8,9,16],[0,2,3,5],[4,6,7,17],[12,14,15,17],[0,10,11,13]],h=["209727","-502088","-423158","135470","788430","848383","324091","-580074","-752116","-813676","-768975","405790","1000000","808613","86748","-572188","-399389","204413"].map(BigInt);
let conflicts=[],proper=0;
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){if(!compat(F[i],F[j]))throw Error("not proper");proper++;for(let p=0;p<2;p++)for(let q=0;q<2;q++)if(inter(F[i].slice(2*p,2*p+2),F[j].slice(2*q,2*q+2)))conflicts.push([i,p,j,q]);}
if(sat(F).bad<0)throw Error("selector actually exists");
let exact=cons(F,Array.from({length:18},(_,i)=>i)).map(a=>a.reduce((s,x,i)=>s+x*h[i],0n));let allLift=comb(18,5).map(I=>det(I.map(i=>{let x=BigInt(i);return [1n,x,x*x,x*x*x,h[i]]})));
if(!exact.every(x=>x>0n)||!allLift.every(x=>x!==0n))throw Error("coherent wrong");
const B=1000000n,D=18n*B**4n,uv=h.map((z,i)=>{let u=BigInt(i);return [18n*B**3n*(B+u),18n*B*(B+u)**3n-z+15n*u**4n]});uv.push([3n*D,27n*D]);let P=uv.map(([x,y])=>[D*D,x*D,x*x,y*D,y*y]);let signs=comb(P.length,4).map(I=>det(I.map(i=>P[i].slice(0,4))));let margins=F.flatMap(I=>P.map((p,i)=>I.includes(i)?null:det([...I.map(i=>P[i]),p])).filter(x=>x!==null));let Is=comb(19,5), sign=x=>x>0n?1:x<0n?-1:0,old=Is.map(I=>sign(det(I.map(i=>P[i]))));
if(!signs.every(x=>x>0n)||!margins.every(x=>x>0n)||old.includes(0))throw Error("physical wrong");
function circ(x,L){return [L*L-x*x-2n*x*L,L*L-x*x+2n*x*L,2n*(L*L+x*x)]}
let T=10000000000n,L=D*T,Q=uv.map(([x,y])=>{let [a,b,d]=circ(x,L),[c,e,g]=circ(y,L);return [d*g,a*g,b*g,c*d,e*d]});let sphere=Q.every(([d,...q])=>q.reduce((s,x)=>s+x*x,0n)===d*d),side=Is.map(I=>sign(det(I.map(i=>Q[i])))),ok=side.every((v,i)=>v===old[i]*side[0]*old[0]);if(!sphere||!ok)throw Error("sphere wrong");
const summary={proper,conflicts,coherentMargins:exact.length,coherentMin:exact.reduce((a,b)=>a<b?a:b).toString(),coherentGP:allLift.length,physicalProjection:signs.length,physicalMargins:margins.length,physicalGP:old.length,spherePoints:Q.length,sphereSigns:side.length,sphereOrientation:side[0]*old[0],enumeration:enumPers(9)};
console.log(JSON.stringify(summary,null,2));
