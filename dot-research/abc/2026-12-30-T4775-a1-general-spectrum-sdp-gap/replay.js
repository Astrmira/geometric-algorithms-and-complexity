const result=(()=>{/* Arbitrary weighted downward cap -> shared-site 3D K=3 physical transfer. */
let stats={asserts:0,sharpBanks:0,sphereLabels:0,physicalNormals:0,axisChecks:0,netChordChecks:0,interiorTailBanks:0,roundingBanks:0,majorizationChecks:0,orthogonalChecks:0,roundingPSDChecks:0,roundingNormalChecks:0,relaxedObjectives:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");

const D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),N=a=>D(a,a),zeroVec=d=>Array.from({length:d},()=>zero),sum=V=>V.reduce(add,zero),range=n=>Array.from({length:n},(_,i)=>i);

const eq=(a,b)=>!cmp(a,b),sq=a=>mul(a,a),max=A=>A.reduce((a,b)=>cmp(a,b)>0?a:b),min=A=>A.reduce((a,b)=>cmp(a,b)<0?a:b),out=A=>A.map(ser);
let seed=104671;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function spectral(l){let d=l.length,t=range(d).map(i=>div(sum(l.slice(i)),R(d-i))),rat=l.map((v,i)=>div(v,t[i])),C=max(rat),i=rat.findIndex(a=>eq(a,C));return {d,t,rat,C,i}}
function sphere(s,j,sign){let n=N(s),den=add(one,n),v=s.map(x=>div(mul(two,x),den));v.splice(j,0,mul(R(sign),div(sub(one,n),den)));return v}
function digest(A){let h=14695981039346656037n;for(let v of A){let s=keyP(v);for(let i=0;i<s.length;i++){h^=BigInt(s.charCodeAt(i));h=(h*1099511628211n)&((1n<<64n)-1n)}}return h.toString(16).padStart(16,"0")}
let specs=[[4,1],[9,8,1,1,1],[16,8,4,2,1],[7,7,7,1,1,1],[4,4,4,4],[13,12,11,1,1],[10,6,6,6,1,1,1],[[9,2],[3,1],[5,4],[1,2]]].map(A=>A.map(x=>Array.isArray(x)?R(x[0],x[1]):R(x))),sharp=[],rounding=[];
for(let l of specs){let {d,t,C,i}=spectral(l),n=d-i,tail=t[i];if(i>0&&i<d-1)stats.interiorTailBanks++;
for(let M of (n<=2?[2,4,8,16]:n<=3?[2,3,5,8]:n<=4?[2,3,4,6]:[2,3])){
let A=[],seen=new Set();function addV(v){let k=keyP(v);if(!seen.has(k)){seen.add(k);A.push(v)}}
let statsNet=0;if(n===1)addV([one]);else{let Q=[];function f(s){if(s.length===n-1){Q.push(s);return}for(let a=-M;a<=M;a++)f([...s,R(a,M)])}f([]);for(let j=0;j<n;j++)for(let sig of [-1,1])for(let s of Q)addV(sphere(s,j,sig))}
for(let j=0;j<n;j++){let a=range(n).map(k=>j===k?one:zero);assert(seen.has(keyP(a)),'trace averaging coordinate exact axis in net');stats.axisChecks++}
let delta2=R(n-1,M*M);assert(cmp(delta2,one)<=0,'sufficient angular net radius bound');for(let h=0;h<80&&n>1;h++){
let s=range(n-1).map(()=>R(rand(10*M+1)-5*M,5*M)),q=s.map(x=>R(Math.round(Number(x[0])*M/Number(x[1])),M)),j=rand(n),sig=rand(2)?1:-1,a=sphere(s,j,sig),b=sphere(q,j,sig);
assert(seen.has(keyP(b)),'chart rounded rational net label actual');let chord=N(vs(a,b)),rhs=div(mul(R(4),N(vs(s,q))),mul(add(one,N(s)),add(one,N(q))));assert(eq(chord,rhs)&&cmp(chord,delta2)<=0,'exact chart chord formula and radius');stats.netChordChecks++}
let eps=div(tail,mul(R(2),l[0]));if(cmp(eps,one)>0)eps=one;assert(cmp(mul(l[0],sq(eps)),tail)<=0,'actual rational complement safe objective');let mu=l.slice(0,i).concat(Array(n).fill(tail));assert(eq(sum(mu),sum(l)),'tail averaging trace');for(let j=1;j<=d;j++)assert(cmp(sum(mu.slice(0,j)),sum(l.slice(0,j)))<=0,'actual tail averaged orbit hull');
let allN=A.map(v=>[...zeroVec(i),...v]);for(let j=0;j<i;j++)allN.push(range(d).map(k=>j===k?eps:zero));
for(let a of allN){let f=sum(a.map((x,j)=>mul(mu[j],sq(x))));assert(cmp(f,tail)<=0,'relaxed spectral value bound on every actual label');let p=scale(a,div(two,N(a))),back=scale(p,div(two,N(p)));assert(back.every((x,j)=>eq(x,a[j])),'true zero-source neighbor comparison normal');if(sgn(sum(a.slice(i).map(sq)))>0){assert(eq(N(a),one),'actual rational unit label');stats.sphereLabels++}stats.physicalNormals++}
let lower=sub(l[i],mul(sub(l[i],l.at(-1)),delta2));assert(cmp(lower,zero)>0&&cmp(div(lower,tail),C)<=0,'exact finite net ratio lower and sharp upper');stats.sharpBanks++;sharp.push({lambda:out(l),i,n,M,delta2:ser(delta2),normalCount:allN.length,normalDigest:digest(allN),tail:ser(tail),sharpRatio:ser(C),certifiedLower:ser(div(lower,tail)),eps:ser(eps)})}
}
for(let d=2;d<=8;d++)for(let h=0;h<10;h++){let l=range(d).map(()=>R(2+rand(40),1+rand(6))).sort((a,b)=>-cmp(a,b)),{t,C,i}=spectral(l),nu=zeroVec(d),weights=range(5).map(j=>R(j+1,15)),perms=[];
for(let j=0;j<5;j++){let I=range(d);for(let k=d-1;k>0;k--){let p=rand(k+1);[I[k],I[p]]=[I[p],I[k]]}perms.push(I);nu=nu.map((v,k)=>add(v,mul(weights[j],l[I[k]])))}
nu.sort((a,b)=>-cmp(a,b));assert(eq(sum(nu),sum(l)),'actual convex mixture trace');for(let k=1;k<=d;k++){assert(cmp(sum(nu.slice(0,k)),sum(l.slice(0,k)))<=0,'actual permutation mixture majorization');assert(cmp(nu[k-1],t[k-1])>=0,'every actual relaxed eigenvalue dominates tail mean');stats.majorizationChecks+=2;assert(cmp(mul(C,nu[k-1]),l[k-1])>=0,'exact sorted covariance PSD rounding factor');stats.roundingPSDChecks++}
let Q=range(d).map(i=>range(d).map(j=>i===j?one:zero));for(let k=0;k<3*d;k++){let a=rand(d),b=(a+1+rand(d-1))%d,n=BigInt(rand(7)-3),D0=5n,cs=R(D0*D0-n*n,D0*D0+n*n),sn=R(2n*D0*n,D0*D0+n*n);Q=Q.map(row=>{let A=row[a],B=row[b],v=row.slice();v[a]=add(mul(cs,A),mul(sn,B));v[b]=sub(mul(cs,B),mul(sn,A));return v})}
let QT=range(d).map(j=>Q.map(v=>v[j]));for(let i=0;i<d;i++)for(let j=0;j<d;j++){assert(eq(D(QT[i],QT[j]),i===j?one:zero),'actual rational orthogonal change of basis');stats.orthogonalChecks++}
function matrix(s){return Q.map(v=>Q.map(w=>sum(v.map((x,k)=>mul(s[k],mul(x,w[k]))))))}
let M=matrix(nu),S=matrix(l),A=[];for(let k=0;k<16;k++){let a=range(d).map(()=>R(rand(11)-5,1+rand(3)));if(!sgn(N(a)))a[0]=one;A.push(a);let v=QT.map(w=>D(w,a)),rel=sum(v.map((x,j)=>mul(nu[j],sq(x)))),round=sum(v.map((x,j)=>mul(l[j],sq(x)))),dr=D(a,M.map(w=>D(w,a))),ds=D(a,S.map(w=>D(w,a)));
assert(eq(rel,dr)&&eq(round,ds)&&cmp(round,mul(C,rel))<=0,'actual quadratic costs basis vs full rational matrix and factor');let p=scale(a,div(two,N(a)));assert(scale(p,div(two,N(p))).every((x,j)=>eq(x,a[j])),'true query comparison normal');stats.roundingNormalChecks++}
let F=M0=>max(A.map(a=>D(a,M0.map(w=>D(w,a))))),f0=F(M),f1=F(S);assert(cmp(f1,mul(C,f0))<=0,'actual max margin objective rounding');stats.relaxedObjectives++;stats.roundingBanks++;rounding.push({lambda:out(l),mu:out(nu),perms,weights:out(weights),Q:Q.map(out),A:A.map(out),C:ser(C),relaxed:ser(f0),rounded:ser(f1)})}
return {stats,sharp,rounding}

})();console.log(JSON.stringify(result));
