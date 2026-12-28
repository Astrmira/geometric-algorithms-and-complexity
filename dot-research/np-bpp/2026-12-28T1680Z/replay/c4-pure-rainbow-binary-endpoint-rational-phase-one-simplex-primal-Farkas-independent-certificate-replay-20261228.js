function run(){
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let r=a%b;a=b;b=r}return a}
const Z=[0n,1n],O=[1n,1n];
function rat(a,b=1n){if(!b)throw Error('zero denominator');if(!a)return Z;if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){if(!a[0]||!b[0])return Z;return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
let stats={calls:0,pivots:0,feasible:0,infeasible:0,farkasChecks:0,primalChecks:0,maxPivots:0};
function phase(A,b){let m=A.length,n=A[0]?.length||0;A=A.map((R,i)=>R.map(v=>b[i]<0?-v:v));b=b.map(v=>Math.abs(v));
let D=A.map((R,i)=>[...R.map(v=>rat(BigInt(v))),...Array.from({length:m},(_,j)=>i===j?O:Z),rat(BigInt(b[i]))]),B=Array.from({length:m},(_,i)=>n+i),q=n+m,piv=0;stats.calls++;
for(;;){let basis=new Set(B),art=B.map((v,i)=>v>=n?i:-1).filter(i=>i>=0),rc=null,j=-1;
for(let z=0;z<q;z++)if(!basis.has(z)){let c=z>=n?O:Z;for(let i of art)c=sub(c,D[i][z]);if(c[0]<0n){j=z;rc=c;break}}
if(j<0){let obj=Z;for(let i of art)obj=add(obj,D[i][q]);stats.maxPivots=Math.max(stats.maxPivots,piv);
if(obj[0]===0n){let x=Array(n).fill(Z);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][q];if(x.some(v=>v[0]<0n))throw Error('negative primal');for(let i=0;i<m;i++){let a=Z;for(let j=0;j<n;j++)if(A[i][j])a=add(a,mul(rat(BigInt(A[i][j])),x[j]));if(cmp(a,rat(BigInt(b[i]))))throw Error('primal certificate')}stats.feasible++;stats.primalChecks++;return{ok:true,x,piv}}
if(obj[0]<0n)throw Error('negative phase1');let y=Array.from({length:m},(_,j)=>art.reduce((s,i)=>add(s,D[i][n+j]),Z)),r=Z;for(let i=0;i<m;i++)r=add(r,mul(y[i],rat(BigInt(b[i]))));if(r[0]<=0n)throw Error('Farkas rhs');for(let j=0;j<n;j++){let v=Z;for(let i=0;i<m;i++)if(A[i][j])v=add(v,mul(y[i],rat(BigInt(A[i][j]))));if(v[0]>0n)throw Error('Farkas column')}stats.infeasible++;stats.farkasChecks++;return{ok:false,y,piv}}
let i=-1,best=null;for(let k=0;k<m;k++)if(D[k][j][0]>0n){let z=div(D[k][q],D[k][j]);if(i<0||cmp(z,best)<0||cmp(z,best)===0&&B[k]<B[i]){i=k;best=z}}if(i<0)throw Error('phase1 unbounded');let p=D[i][j];D[i]=D[i].map(a=>div(a,p));for(let k=0;k<m;k++)if(k!==i&&D[k][j][0]!==0n){let a=D[k][j];D[k]=D[k].map((z,l)=>sub(z,mul(a,D[i][l])))}B[i]=j;piv++;stats.pivots++;if(piv>10000)throw Error('Bland limit')}
}
function lp(n,E,C,force=[],forbid=[],S=Array.from({length:n},(_,i)=>i),lower=false){let F=new Set(force),X=new Set(forbid),ids=E.map((_,i)=>i).filter(i=>!F.has(i)&&!X.has(i)),m=2*n+S.length,A=Array.from({length:m},()=>Array(ids.length+(lower?S.length:0)).fill(0)),b=Array(m).fill(1),cs=new Map(S.map((c,i)=>[c,2*n+i]));
ids.forEach((e,i)=>{let [u,v]=E[e];A[u][i]=A[n+v][i]=1;if(cs.has(C[e]))A[cs.get(C[e])][i]=1});for(let e of F){let [u,v]=E[e];b[u]--;b[n+v]--;if(cs.has(C[e]))b[cs.get(C[e])]--}if(lower)for(let i=0;i<S.length;i++)A[2*n+i][ids.length+i]=-1;
return phase(A,b)}
function pms(n,E){let adj=Array.from({length:n},()=>[]);E.forEach(([u],i)=>adj[u].push(i));let M=[];function dfs(i,S,A){if(i===n){M.push(A.slice());return}for(let a of adj[i])if(!(S>>E[a][1]&1)){A.push(a);dfs(i+1,S|1<<E[a][1],A);A.pop()}}dfs(0,0,[]);return M}
function verify(n,E,C){if(E.length!==3*n||new Set(E.map(e=>e.join(','))).size!==3*n)throw Error('simple');for(let i=0;i<n;i++){if(E.filter(e=>e[0]===i).length!==3||E.filter(e=>e[1]===i).length!==3)throw Error('degree');let D=E.filter((_,j)=>C[j]===i);if(D.length!==3||new Set(D.map(e=>e[0])).size!==3||new Set(D.map(e=>e[1])).size!==3)throw Error('color')}}
let seed=0xff325acd;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function shuffle(a){for(let j=a.length-1;j;j--){let i=rnd()%(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function intCert(y){let D=y.reduce((s,a)=>s*a[1]/gcd(s,a[1]),1n),A=y.map(([a,b])=>a*(D/b)),g=A.reduce((s,x)=>gcd(s,x),0n);if(g===0n)throw Error('zero cert');return A.map(x=>String(x/g))}
let records=[],total={controls:0,rounds:0,forces:0,deletions:0,contradictions:0,unique:0};
function closure(n,E,C,name,S=Array.from({length:n},(_,i)=>i),lower=false){verify(n,E,C);let M=pms(n,E),good=M.filter(A=>S.every(j=>A.filter(i=>C[i]===j).length>=(lower?1:1))&& (lower||Array.from({length:n},(_,i)=>A.filter(j=>C[j]===i).length).every(x=>x===1))),F=[],X=[],pins=[],no=null,rounds=0;
while(!no){rounds++;let change=false;for(let e=0;e<E.length;e++)if(!F.includes(e)&&!X.includes(e)){let a=lp(n,E,C,[...F,e],X,S,lower),b=lp(n,E,C,F,[...X,e],S,lower);
if(!a.ok&&!b.ok){no={e,force1:intCert(a.y),force0:intCert(b.y)};if(good.length)throw Error('true target lost');break}
if(!a.ok){pins.push({e,val:0,cert:intCert(a.y)});X.push(e);total.deletions++;change=true;break}
if(!b.ok){pins.push({e,val:1,cert:intCert(b.y)});F.push(e);total.forces++;change=true;break}}
if(!change)break}
let retained=M.filter(A=>F.every(e=>A.includes(e))&&X.every(e=>!A.includes(e)));if(good.some(A=>!retained.includes(A)))throw Error('removed target');total.controls++;total.rounds+=rounds;if(no)total.contradictions++;if(good.length&&retained.length===1)total.unique++;
let R={name,n,S,lower,no,pins,rounds,retained:retained.length,trueGood:good.length};records.push(R);return R}
let E4=[];for(let s=0;s<3;s++)for(let i=0;i<4;i++)E4.push([i,(i+s)%4]);let C4=[0,0,0,1,1,2,2,3,3,3,1,2],CY=[0,0,0,1,1,2,2,2,3,3,1,3],E6=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C6=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1];
let out=[closure(4,E4,CY,'YES4'),closure(4,E4,C4,'NO4'),closure(6,E6,C6,'NO6')];
for(let j=0;j<6;j++){let R=closure(6,E6,C6,'NO6-S'+j,[0,1,2,3,4,5].filter(x=>x!==j),true);if(!R.no)throw Error('paid not certified');out.push(R)}
return{total,stats,out};}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
