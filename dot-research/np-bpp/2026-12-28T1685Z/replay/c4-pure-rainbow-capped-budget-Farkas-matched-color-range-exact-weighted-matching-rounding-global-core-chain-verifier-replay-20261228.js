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
function lpBudget(n,E,C,F,X,S,w,B){let f=new Set(F),xx=new Set(X),ids=E.map((_,i)=>i).filter(i=>!f.has(i)&&!xx.has(i)),m=2*n+S.length+1,A=Array.from({length:m},()=>Array(ids.length+2*S.length+1).fill(0)),b=Array(m).fill(1),cs=new Map(S.map((c,i)=>[c,2*n+i]));b[m-1]=B;
ids.forEach((e,i)=>{let[u,v]=E[e];A[u][i]=A[n+v][i]=1;if(cs.has(C[e]))A[cs.get(C[e])][i]=1});
for(let e of F){let[u,v]=E[e];b[u]--;b[n+v]--;if(cs.has(C[e]))b[cs.get(C[e])]--}
for(let j=0;j<S.length;j++){A[2*n+j][ids.length+j]=1;A[2*n+j][ids.length+S.length+j]=-1;A[m-1][ids.length+j]=w[S[j]]}A[m-1][ids.length+2*S.length]=1;
let R=phase(A,b);if(!R.ok){let y=R.y.map((x,i)=>b[i]<0?neg(x):x),gamma=y[m-1],al=y.slice(2*n,2*n+S.length);if(gamma[0]>0n||al.some((a,i)=>a[0]<0n||add(a,mul(gamma,rat(BigInt(w[S[i]]))))[0]>0n))throw Error('budget Farkas sign/cap');return{ok:false,y,gamma,alpha:al}}
return{ok:true}
}
function dependence(columns){let n=columns.length,m=columns[0]?.length||0,R=Array.from({length:m},(_,i)=>columns.map(c=>rat(BigInt(c[i])))),r=0,piv=[];for(let j=0;j<n&&r<m;j++){let i=r;while(i<m&&!R[i][j][0])i++;if(i===m)continue;[R[i],R[r]]=[R[r],R[i]];let a=R[r][j];R[r]=R[r].map(x=>div(x,a));for(let i=0;i<m;i++)if(i!==r&&R[i][j][0]){let z=R[i][j];R[i]=R[i].map((a,k)=>sub(a,mul(z,R[r][k])))}piv.push(j);r++}if(piv.length===n)return null;let j=0;while(piv.includes(j))j++;let d=Array(n).fill(Z);d[j]=O;for(let i=0;i<piv.length;i++)d[piv[i]]=neg(R[i][j]);return d}
let total={controls:0,contradictions:0,trueFeasibleBudgets:0,rounds:0,deletes:0,forces:0,budgetCerts:0,ordinaryEmpty:0,ordinaryDual:0,fractionalOrig:0,fractionalCompressed:0,cappedReductions:0,strictMatchChecks:0,rankChecks:0,rangeChecks:0,weightedMinMaxChecks:0,roundedFaceChecks:0,zeroLossFaces:0,roundedChains:0,positiveCoreBounds:0,fullBudgetPreserved:0};
function extrema(n,E,C,F,X,w){let fixed=0,base=0n,L=new Set;for(let e of F){let[u,v]=E[e];if(L.has(u)||(fixed>>v&1)||X.includes(e))return null;L.add(u);fixed|=1<<v;base+=w[C[e]]||0n}let V=new Map([[fixed,[base,base]]]);for(let u=0;u<n;u++)if(!L.has(u)){let N=new Map;for(let [mask,[a,b]] of V)for(let i=0;i<E.length;i++)if(E[i][0]===u&&!X.includes(i)&&!(mask>>E[i][1]&1)){let k=mask|1<<E[i][1],v=w[C[i]]||0n,old=N.get(k),lo=a+v,hi=b+v;if(!old)N.set(k,[lo,hi]);else N.set(k,[lo<old[0]?lo:old[0],hi>old[1]?hi:old[1]])}V=N}return V.get((1<<n)-1)||null}
function cert(n,E,C,F,X,S,w,B,R){let M=pms(n,E).filter(A=>F.every(e=>A.includes(e))&&X.every(e=>!A.includes(e)));if(!M.length){total.ordinaryEmpty++;return{empty:true}}
if(R.gamma[0]===0n){total.ordinaryDual++;throw Error('ordinary face nonempty contradiction')}
let a=R.alpha.map(x=>div(x,neg(R.gamma))),v=S.map(c=>M.map(A=>1-A.filter(e=>C[e]===c).length)),cap=S.map(c=>rat(BigInt(w[c]))),ref=M.map((_,i)=>a.reduce((s,z,j)=>add(s,mul(z,rat(BigInt(v[j][i])))),Z));
total.budgetCerts++;if(ref.some(z=>cmp(z,rat(BigInt(B)))<=0))throw Error('budget separation');
let frac=()=>a.map((z,i)=>z[0]>0n&&cmp(z,cap[i])<0?i:-1).filter(i=>i>=0);
let orig=frac().length;total.fractionalOrig+=orig;
for(;;){let I=frac(),d=dependence(I.map(i=>v[i]));if(!d)break;let t=null;for(let j=0;j<I.length;j++)if(d[j][0]){let q=d[j][0]>0n?div(a[I[j]],d[j]):div(sub(cap[I[j]],a[I[j]]),neg(d[j]));if(t===null||cmp(q,t)<0)t=q}if(!t||t[0]<=0n)throw Error('capped step');for(let j=0;j<I.length;j++)a[I[j]]=sub(a[I[j]],mul(t,d[j]));if(a.some((z,i)=>z[0]<0n||cmp(z,cap[i])>0)||frac().length>=I.length)throw Error('capped reduction');total.cappedReductions++}
let r=rankRank(v.map(C=>C.map(z=>z-C[0])));if(frac().length>r+1)throw Error('fractional rank');total.rankChecks++;total.fractionalCompressed+=frac().length;
for(let i=0;i<M.length;i++){let z=a.reduce((s,x,j)=>add(s,mul(x,rat(BigInt(v[j][i])))),Z);if(cmp(z,ref[i]))throw Error('capped separation');total.strictMatchChecks++}let rounded=a.map((z,i)=>cmp(z,cap[i])===0?BigInt(w[S[i]]):0n),loss=Z,fracIds=frac();for(let i of fracIds){let c=S[i],ranges=extrema(n,E,C,F,X,Array(n).fill(0n).map((_,j)=>j===c?1n:0n)),C0=M.map(A=>A.filter(e=>C[e]===c).length);if(!ranges||ranges[0]!==BigInt(Math.min(...C0))||ranges[1]!==BigInt(Math.max(...C0)))throw Error('exact ranges');total.rangeChecks++;let down=mul(a[i],rat(ranges[0]<1n?1n-ranges[0]:0n)),up=mul(sub(cap[i],a[i]),rat(ranges[1]>1n?ranges[1]-1n:0n));if(cmp(up,down)<0){rounded[i]=BigInt(w[c]);loss=add(loss,up)}else loss=add(loss,down)}
let weights=Array(n).fill(0n);S.forEach((c,i)=>weights[c]=rounded[i]);let ext=extrema(n,E,C,F,X,weights),totalWeight=rounded.reduce((a,b)=>a+b,0n),lower=totalWeight-ext[1],actualMin=null;total.weightedMinMaxChecks++;
for(let j=0;j<M.length;j++){let y=rounded.reduce((s,q,i)=>s+q*BigInt(v[i][j]),0n);if(cmp(rat(y),sub(ref[j],loss))<0||cmp(rat(y),sub(rat(BigInt(B)),loss))<=0)throw Error('round bound');if(actualMin===null||y<actualMin)actualMin=y;total.roundedFaceChecks++}
if(lower!==actualMin)throw Error('weighted max lower');if(loss[0]===0n)total.zeroLossFaces++;return{orig,compressed:frac().length,coeff:a.map(x=>x.map(String)),roundedCore:S.filter((_,i)=>rounded[i]!==0n),loss,lower}
}
function rankRank(A){let R=A.map(a=>a.map(BigInt)),m=R.length,n=R[0]?.length||0,r=0;for(let j=0;j<n&&r<m;j++){let i=r;while(i<m&&!R[i][j])i++;if(i===m)continue;[R[i],R[r]]=[R[r],R[i]];for(let i=r+1;i<m;i++)if(R[i][j]){let a=R[i][j],b=R[r][j],g=0n;for(let k=j;k<n;k++){R[i][k]=b*R[i][k]-a*R[r][k];g=gcd(g,R[i][k])}if(g>1n)for(let k=j;k<n;k++)R[i][k]/=g}r++}return r}
function close(n,E,C,S,w,B,name){verify(n,E,C);let M=pms(n,E),D=A=>S.reduce((s,c)=>s+(A.some(e=>C[e]===c)?0:w[c]),0),trueGood=M.filter(A=>D(A)<=B),F=[],X=[],no=false,rounds=0,chain=[];
for(;;){rounds++;let change=false;for(let e=0;e<E.length;e++)if(!F.includes(e)&&!X.includes(e)){let f=[...F,e],x=[...X,e],a=lpBudget(n,E,C,f,X,S,w,B),b=lpBudget(n,E,C,F,x,S,w,B);if(!a.ok)chain.push(cert(n,E,C,f,X,S,w,B,a));if(!b.ok)chain.push(cert(n,E,C,F,x,S,w,B,b));
if(!a.ok&&!b.ok){no=true;if(trueGood.length)throw Error('false target');break}if(!a.ok){X.push(e);total.deletes++;change=true;break}if(!b.ok){F.push(e);total.forces++;change=true;break}}
if(no||!change)break}
if(trueGood.some(A=>!F.every(e=>A.includes(e))||X.some(e=>A.includes(e))))throw Error('budget target lost');total.controls++;total.rounds+=rounds;if(no)total.contradictions++;if(trueGood.length)total.trueFeasibleBudgets++;let rounded=null;if(no){let certs=chain.filter(q=>!q.empty),U=new Set(certs.flatMap(q=>q.roundedCore)),loss=certs.reduce((a,b)=>cmp(a,b.loss)>=0?a:b.loss,Z),lower=certs.reduce((a,b)=>a===null||a>b.lower?b.lower:a,null),truth=Math.min(...M.map(A=>[...U].reduce((s,c)=>s+(A.some(e=>C[e]===c)?0:w[c]),0)));if(cmp(rat(BigInt(truth)),sub(rat(BigInt(B)),loss))<=0||BigInt(truth)<lower)throw Error('global union bound');total.roundedChains++;if(lower>0n)total.positiveCoreBounds++;if(lower>BigInt(B))total.fullBudgetPreserved++;rounded={core:[...U],maxLoss:loss.map(String),lower:String(lower),actualCoreOpt:truth}}return{name,n,B,opt:Math.min(...M.map(D)),contradiction:no,pins:F.length+X.length,rounds,rounded}}
let E4=[];for(let s=0;s<3;s++)for(let i=0;i<4;i++)E4.push([i,(i+s)%4]);let C4=Array(12).fill(-1),out=[],count=0;
function dfs(S,j){if(j===4){let M=pms(4,E4),opt=Math.min(...M.map(A=>4-new Set(A.map(e=>C4[e])).size));out.push(close(4,E4,C4,[0,1,2,3],[1,1,1,1],Math.max(0,opt-1),'K44-'+count++));return}let a=0;while(S>>a&1)a++;let[u,v]=E4[a];for(let b=a+1;b<12;b++)if(!(S>>b&1)&&E4[b][0]!==u&&E4[b][1]!==v)for(let c=b+1;c<12;c++)if(!(S>>c&1)&&E4[c][0]!==u&&E4[c][1]!==v&&E4[c][0]!==E4[b][0]&&E4[c][1]!==E4[b][1]){C4[a]=C4[b]=C4[c]=j;dfs(S|1<<a|1<<b|1<<c,j+1);C4[a]=C4[b]=C4[c]=-1}}
dfs(0,0);
let E6=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C6=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1];
let R=close(6,E6,C6,[0,1,2,3,4,5],[1,1,1,1,1,1],1,'NO6-budget1'),Q=close(6,E6,C6,[0,1,2,3,4,5],[1,1,1,1,1,1],2,'NO6-budget2'),weighted=[];
for(let i=0;i<3;i++){let w=[2,3,5,7,11,13].map((v,j)=>v+((i+j)%3)),M=pms(6,E6),opt=Math.min(...M.map(A=>w.reduce((s,x,c)=>s+(A.some(e=>C6[e]===c)?0:x),0)));weighted.push(close(6,E6,C6,[0,1,2,3,4,5],w,opt-1,'weighted-budget-'+i))}
let support=[0,1,2,3,4,5,13,17],X=E6.map((_,i)=>i).filter(i=>!support.includes(i));let before=total.cappedReductions,strict=cert(6,E6,C6,[],X,[0,1,2,3,4,5],[1,1,1,1,1,1],1,{gamma:rat(-1n),alpha:[rat(1n,2n),rat(1n,8n),rat(7n,8n),rat(7n,8n),rat(1n,8n),rat(1n,8n)]});if(!strict||strict.orig!==6||strict.compressed>2||total.cappedReductions===before)throw Error('strict cap compression');strict.loss=strict.loss.map(String);strict.lower=String(strict.lower);return{total,stats,no6budget1:R,no6budget2:Q,weighted,strict,smallNoBudget0:out.filter(x=>x.opt>0&&x.contradiction).length}
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
