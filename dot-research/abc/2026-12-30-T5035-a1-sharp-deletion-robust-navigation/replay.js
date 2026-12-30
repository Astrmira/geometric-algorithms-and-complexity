'use strict';const result=(()=>{
let stats={asserts:0,fmCalls:0,fmRows:0,physicalBanks:0,sourceRows:0,actualTraces:0,peelLists:0,candidateMasks:0,deletionMasks:0,actualDeletionRows:0,packingBanks:0,realDirections:0,actualCloneLabels:0,outsiderComparisons:0,ownBadComparisons:0,forcedDeletionChecks:0,lineBanks:0,lineForced:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");

const D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),N=a=>D(a,a),zeroVec=d=>Array.from({length:d},()=>zero),sum=V=>V.reduce(add,zero),range=n=>Array.from({length:n},(_,i)=>i);
function solveR(A,b){let n=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<n&&!sgn(M[j][k]))j++;if(j===n)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<n;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}return M.map(x=>x[n])}

function combinations(n,k){let L=[];function f(A,j){if(A.length===k){L.push(A);return}for(let i=j;i<=n-k+A.length;i++)f([...A,i],i+1)}f([],0);return L}
function rectangular(A,b){let n=A[0].length,m=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<m&&!sgn(M[j][k]))j++;if(j===m)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<m;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}for(let j=n;j<m;j++)if(sgn(M[j][n]))return null;return range(n).map(i=>M[i][n])}
function canonical(a,b,s){let P=[...a,b],l=P.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=P.map(x=>x[0]*(l/x[1])),g=v.reduce((s,x)=>gcd(s,x),0n);if(g===0n)g=1n;let c=v.map(x=>x/g);return {a:c.slice(0,-1).map(x=>R(x)),b:R(c.at(-1)),s,key:c.join(',')}}
function fm(A,d){stats.fmCalls++;function rec(A,d){stats.fmRows+=A.length;if(d===0)return A.every(R=>sgn(R.b)>0||!R.s&&!sgn(R.b))?[]:null;let P=A.filter(r=>sgn(r.a[d-1])>0),N=A.filter(r=>sgn(r.a[d-1])<0),Z=A.filter(r=>!sgn(r.a[d-1])).map(r=>canonical(r.a.slice(0,-1),r.b,r.s)),L=[];
for(let p of P)for(let n of N){let a=p.a.slice(0,-1).map((x,i)=>add(mul(neg(n.a[d-1]),x),mul(p.a[d-1],n.a[i]))),b=add(mul(neg(n.a[d-1]),p.b),mul(p.a[d-1],n.b));L.push(canonical(a,b,p.s||n.s))}
let map=new Map();for(let r of [...Z,...L]){let t=map.get(r.key);if(!t||r.s&&!t.s)map.set(r.key,r)}let x=rec([...map.values()],d-1);if(x===null)return null;let lo=null,hi=null,sl=false,sh=false;for(let r of A){let a=r.a[d-1],b=sub(r.b,D(r.a.slice(0,-1),x));if(!sgn(a)){if(sgn(b)<0||!sgn(b)&&r.s)return null;continue}let q=div(b,a);if(sgn(a)>0){if(hi===null||cmp(q,hi)<0){hi=q;sh=r.s}else if(!cmp(q,hi))sh=sh||r.s}else{if(lo===null||cmp(q,lo)>0){lo=q;sl=r.s}else if(!cmp(q,lo))sl=sl||r.s}}
let y=zero;if(lo!==null&&hi!==null){if(cmp(lo,hi)>0||!cmp(lo,hi)&&(sl||sh))return null;y=div(add(lo,hi),two)}else if(lo!==null)y=add(lo,one);else if(hi!==null)y=sub(hi,one);let v=[...x,y];assert(A.every(r=>cmp(D(r.a,v),r.b)<0||!r.s&&!cmp(D(r.a,v),r.b)),'exact FM reconstruction satisfies every original inequality');return v}return rec(A.map(r=>canonical(r.a,r.b,r.s)),d)}

const pop=m=>{let n=0;while(m){m&=m-1;n++}return n},BI=A=>A.reduce((s,x,i)=>s+x[0]*x[1],0n),coordInt=v=>({num:v.num.map(String),den:String(v.den)});let banks=[],packing=[],lines=[];
for(let raw of [
[[0,0],[1,0],[2,0],[0,1],[0,2],[2,2]],
[[1,1],[3,0],[2,3],[-2,4],[-3,1],[0,-3],[2,-2]],
[[1,0,0],[0,1,0],[0,0,1],[-1,-1,-1],[1,1,0],[1,0,1],[0,1,1]],
[[0,0,0],[1,0,0],[0,2,0],[0,0,3],[2,3,1],[-2,-1,6]]
]){let P=raw.map(p=>p.map(x=>R(x))),n=P.length,d=P[0].length,m=n-1,full=(1<<m)-1,rows=[];
for(let i=0;i<n;i++){let I=range(n).filter(j=>j!==i),u=I.map(j=>vs(P[j],P[i])),L=[],Q=[];
for(let mask=1;mask<=full;mask++){let q=fm(u.map((p,j)=>({a:scale(p,R(mask&(1<<j)?-2:2)),b:mul(N(p),R(mask&(1<<j)?-1:1)),s:true})),d);if(q!==null){for(let j=0;j<m;j++)assert((cmp(mul(two,D(q,u[j])),N(u[j]))>0)===!!(mask&(1<<j)),'actual closer query row');L.push(mask);Q.push(coord(va(P[i],q)));stats.actualTraces++}}
let results=[];for(let k=1;k<=Math.min(m+1,4);k++){let U=full,S=0,lists=[];for(let a=0;a<k&&U;a++){let traces=L.map(z=>z&U).filter(z=>z),best=m+1,ans=0;for(let s=1;s<=full;s++){if((s&U)!==s)continue;stats.candidateMasks++;if(pop(s)<best&&traces.every(z=>z&s)){best=pop(s);ans=s}}assert(ans&&!(ans&S),'independently exact disjoint residual list');S|=ans;U^=ans;lists.push(ans);stats.peelLists++}
for(let z of L)assert(pop(z&S)>=Math.min(k,pop(z)),'exact rank0 deletion-robust necessary and sufficient condition');
let min=m+1,opt=[];for(let s=1;s<=full;s++){stats.candidateMasks++;if(!L.every(z=>pop(z&s)>=Math.min(k,pop(z))))continue;if(pop(s)<min){min=pop(s);opt=[]}if(pop(s)===min)opt.push(s)}assert(opt.length&&pop(S)>=min,'brute robust exact optimal bound');
for(let del=0;del<=full;del++)if(pop(del)<k){stats.deletionMasks++;let remaining=full^del,edges=S&remaining;for(let z of L){assert(!(z&remaining)||!!(z&edges),'every actual deletion trace source retained and surviving improvement hit');stats.actualDeletionRows++}}
results.push({k,lists,S,min,optimal:opt})}rows.push({source:i,others:I,actualTraces:L,witnesses:Q,results});stats.sourceRows++}
banks.push({P:raw,rows});stats.physicalBanks++}
function stereoNum(z,D){let a=z.reduce((s,x)=>s+x*x,0n),den=D*D+a,num=[...z.map(x=>2n*D*x),D*D-a];assert(num.reduce((s,x)=>s+x*x,0n)===den*den,'exact rational unit sphere');return {num,den}}
function dotI(a,b){return a.num.reduce((s,x,i)=>s+x*b.num[i],0n)}
for(let d of [2,3,4])for(let L of [4,8,16])for(let k of [1,2,3]){let num=L/2+1,all=[];function rec(a){if(a.length===d-1){all.push(a);return}for(let j=0;j<num;j++)rec([...a,j])}rec([]);let g=all.length;
if(d===4&&L===16&&k!==1)g=Math.min(g,180);all=all.slice(0,g);let A=BigInt(L*L),pad=k-1,D0=BigInt(2*L)*A*1000n*BigInt(k+pad+1),P=[],group=[],centers=[];for(let z of all){let w=z.map(j=>D0*BigInt(4*j-L)/(2n*BigInt(L)));centers.push(stereoNum(w,D0))}
let Tn=A+1n,Td=2n*A;
for(let j=0;j<g;j++){let z=all[j].map(l=>D0*BigInt(4*l-L)/(2n*BigInt(L))),I=[],ks=k+(j===0?pad:0);for(let a=0;a<ks;a++){let w=z.slice();w[0]+=BigInt(a)*D0/(1000n*A*BigInt(k+pad+1));I.push(P.length);P.push(stereoNum(w,D0))}group.push(I)}
assert(new Set(P.map(p=>p.num.join(',')+'/'+p.den)).size===P.length,'actual distinct rational clone locations');
for(let j=0;j<g;j++){let u=centers[j],I=new Set(group[j]);for(let i=0;i<P.length;i++){let v=P[i],ab=u.den*v.den,p=dotI(u,v),closer=2n*Tn*p>Td*ab;if(I.has(i)){assert(closer&&A*Td*Td*ab+Tn*Tn*ab<2n*Tn*Td*A*p,'own true target strictly lambda-good relative source');stats.ownBadComparisons++}else{assert(!closer&&2n*Tn*p<Td*ab,'outsiders strictly no progress');stats.outsiderComparisons++}}
for(let mask=0;mask<(1<<group[j].length);mask++)if(pop(mask)<k){let del=group[j].filter((a,i)=>mask&(1<<i)),remaining=group[j].filter(i=>!del.includes(i));assert(remaining.length&&del.length<=k-1,'source retained, hypothetical all chosen group neighbors deleted, actual target survives');stats.forcedDeletionChecks++}}
stats.packingBanks++;stats.realDirections+=g;stats.actualCloneLabels+=P.length;packing.push({d,L,k,pad,g,labels:P.length,denominator:String(D0),qFactor:[String(Tn),String(Td)],firstCenter:coordInt(centers[0]),lastCenter:coordInt(centers.at(-1)),firstSite:coordInt(P[0]),lastSite:coordInt(P.at(-1))})}
for(let M=1;M<=14;M++)for(let k=1;k<=M+1;k++){let p=Math.min(M,k),n=M-p,P=[...range(p).map(j=>3**j),...range(n).map(j=>-(3**j))],forced=0;
for(let sign of [-1,1]){let side=P.filter(x=>sign*x>0).sort((a,b)=>Math.abs(a)-Math.abs(b));for(let j=0;j<Math.min(k,side.length);j++){let q=side[j],F=side.slice(0,j);assert(F.length<k&&!F.includes(q)&&P.filter(x=>!F.includes(x)&&x!==q).every(x=>Math.abs(x-q)>Math.abs(q)),'surviving exact target sole improving, exponential line');forced++;stats.lineForced++}}
assert(forced===Math.min(M,2*k),'sharp d1 worst max source degree');lines.push({M,k,P,forced});stats.lineBanks++}
return {stats,banks,packing,lines};

})();console.log(JSON.stringify(result));
