// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function baseRows(input,n){let D=BigInt(input.D);return input.Q.slice(0,n).map(v=>{let a=BigInt(v[0]),b=BigInt(v[1]),c=a*a+b*b+D*D;let U=[c,2n*a*D,2n*b*D,a*a+b*b-D*D];if(U.slice(1).reduce((s,x)=>s+x*x,0n)!==c*c)throw Error('unit sphere');return U})}
function exactBase(U){
let n=U.length,ori=new Map,forbidden=new Set,lambda=new Map,T4=[...comb(n,4)],stats={affine4:0,circuits5:0,hullSide:0,incidenceSide:0,volumeTetra:0,volumeHull:0};
for(let A of T4){let d=det(A.map(i=>U[i]));if(!d)throw Error('affine GP');ori.set(mask(A),d);stats.affine4++}
for(let K of comb(n,5)){let l=K.map((i,j)=>ori.get(mask(K)^(1<<i))*(j%2?-1n:1n)),sg=l.filter(x=>x>0n).length;if(sg===3)l=l.map(x=>-x);else if(sg!==2)throw Error('non 2/3');let S=K.filter((_,j)=>l[j]<0n),T=K.filter((_,j)=>l[j]>0n);for(let j=0;j<4;j++)if(l.reduce((s,x,i)=>s+x*U[K[i]][j],0n)!==0n)throw Error('affine dependence');forbidden.add(mask(S));lambda.set(mask(K),{K,T,S,l,coeff:l.map((x,i)=>x*U[K[i]][0])});stats.circuits5++}
let tets=[],pairs=new Set,faces=new Map;
for(let T of T4){if(T.some(i=>forbidden.has(mask(T)^(1<<i))))continue;tets.push(T);for(let J of comb(4,2))pairs.add(mask(J.map(j=>T[j])));for(let i of T){let A=mask(T)^(1<<i),x=faces.get(A)||[];x.push(i);faces.set(A,x)}}
let hull=[],hullAdj=Array.from({length:n},()=>new Set);
for(let T of comb(n,3)){let plus=0,minus=0;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>U[i]));if(!d)throw Error('hull orientation');if(d>0n)plus++;else minus++;stats.hullSide++}if(!plus||!minus){hull.push(mask(T));for(let J of comb(3,2)){let a=T[J[0]],b=T[J[1]];hullAdj[a].add(b);hullAdj[b].add(a)}}}
let boundary=[...faces].filter(([_,v])=>v.length===1).map(([z,_])=>z).sort((a,b)=>a-b);
if(boundary.join(',')!==hull.sort((a,b)=>a-b).join(',')||hull.length!==2*n-4||pairs.size!==n*(n-1)/2||tets.length!==n*(n-1)/2-2*n+3)throw Error('not complete neighborly');
for(let [z,v] of faces){if(v.length>2)throw Error('face multiplicity');if(v.length===2){let T=bits(z),a=det([...T,v[0]].map(i=>U[i])),b=det([...T,v[1]].map(i=>U[i]));if((a>0n)===(b>0n))throw Error('same side');stats.incidenceSide++}}
let L=U.reduce((s,r)=>lcm(s,r[0]),1n),P=U.map(r=>r.slice(1).map(x=>x*(L/r[0])*BigInt(n))),q=Array.from({length:3},(_,j)=>P.reduce((s,p)=>s+p[j]/BigInt(n),0n)),abs=x=>x<0n?-x:x;
let total=0n,outer=0n;for(let T of tets){total+=abs(det(T.map(i=>[1n,...P[i]])));stats.volumeTetra++}for(let z of hull){outer+=abs(det([[1n,...q],...bits(z).map(i=>[1n,...P[i]])]));stats.volumeHull++}if(total!==outer)throw Error('volume not fill hull');
let degrees=hullAdj.map(s=>s.size);if(degrees.filter(x=>x===n-1).length>=2)throw Error('unexpected cyclic hull');return {n,ori,lambda,tets,hullDegree:degrees,pairCount:pairs.size,stats,volume:String(total)}
}
function physicalize(U,W,base){
let n=U.length,w=W.map(BigInt),M=2n;
for(let i=0;i<n;i++){for(let x of [U[i][0],U[i][0]*w[i]]){let a=x<0n?-x:x;if(a>M)M=a}}
let E=100000n*M**6n,L=U.reduce((s,r)=>lcm(s,r[0]),1n),P=U.map((r,i)=>r.slice(1).map(x=>x*(E+w[i])*(L/r[0]))),X=P.map(p=>[1n,...p]),norm=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),V=X.map((r,i)=>[...r,norm[i]]),WV=U.map((r,i)=>[...r,r[0]*w[i]]),stats={physicalAffine:0,weightedLift:0,physicalLift:0,contactZero:0,power:0,triples:0,strictWitnesses:0,strictMembership:0};
for(let A of comb(n,4)){let a=det(A.map(i=>X[i])),b=base.ori.get(mask(A));if(!a||(a>0n)!==(b>0n))throw Error('physical affine sign');stats.physicalAffine++}
for(let r of base.lambda.values()){let a=det(r.K.map(i=>WV[i])),b=det(r.K.map(i=>V[i]));if(!a||!b||(a>0n)!==(b>0n))throw Error('weighted lift sign');if(r.coeff.reduce((s,x,j)=>s+x*w[r.K[j]],0n)>=0n)throw Error('complete weight inequality');stats.weightedLift++;stats.physicalLift++}
let pair=new Set,tri=new Set,actualTets=[];
function solve(M,rhs){let d=det(M),u=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));return {d,u}}
const abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
for(let T of comb(n,4)){let a=solve(T.map(i=>U[i]),T.map(i=>-U[i][0]*w[i])),b=solve(T.map(i=>X[i]),T.map(i=>-norm[i])),sgA=a.d>0n?1n:-1n,sgB=b.d>0n?1n:-1n,I=[],qnum=X.map((r,i)=>sgB*(b.d*norm[i]+dot(b.u,r)));
for(let i=0;i<n;i++){let v=sgA*(a.d*U[i][0]*w[i]+dot(a.u,U[i])),q=qnum[i];if(T.includes(i)){if(v||q)throw Error('sphere contact');stats.contactZero+=2}else{if(!v||!q||(v>0n)!==(q>0n))throw Error('weighted physical independent sphere sign');stats.power++;if(q<0n)I.push(i)}}
if(!I.length){actualTets.push(T);for(let J of comb(4,2))pair.add(mask(J.map(j=>T[j])))}
if(I.length<=3)for(let J of comb(4,3-I.length)){let z=mask([...I,...J.map(j=>T[j])]);if(tri.has(z))continue;tri.add(z);let h=solve(T.map(i=>X[i]),T.map(i=>z&(1<<i)?-1n:1n)),s=h.d>0n?1n:-1n,hn=X.map(r=>s*dot(h.u,r)),m=1n;for(let i=0;i<n;i++)if(qnum[i]){let a=abs(hn[i])/abs(qnum[i])+1n;if(a>m)m=a}for(let i=0;i<n;i++){let v=m*qnum[i]+hn[i];if(!v||(v<0n)!==Boolean(z&(1<<i)))throw Error('strict sphere trace');stats.strictMembership++}stats.strictWitnesses++}}
if(actualTets.map(mask).join(',')!==base.tets.map(mask).join(',')||pair.size!==n*(n-1)/2||tri.size!==(n-2)**2)throw Error('physical complete regular catalogue');stats.triples=tri.size;
return {n,M:String(M),epsilonDenominator:String(E),coordinateDenominator:String(E*L),P:P.map(p=>p.map(String)),pair:pair.size,triple:tri.size,tetra:actualTets.length,stats}
}
function farkasCheck(base,F){let n=base.n,coef=F.coef.map(BigInt),rows=F.K.map(K=>base.lambda.get(mask(K)));if(coef.some(x=>x<=0n)||coef.length!==rows.length)throw Error('nonpositive multiplier');let sum=Array(n).fill(0n),A=rows.map(r=>{let a=Array(n).fill(0n);for(let j=0;j<5;j++)a[r.K[j]]=r.coeff[j];return a});
for(let i=0;i<n;i++)sum[i]=A.reduce((s,a,j)=>s+coef[j]*a[i],0n);if(sum.some(x=>x))throw Error('nonzero Farkas sum');for(let j=0;j<rows.length;j++)if(rows[j].T.join(',')!==F.pairs[j].join(','))throw Error('wrong endpoint partition');
let M=F.index.map(i=>A.map(a=>a[i])),minor=Array.from({length:coef.length},(_,j)=>det(M.map(r=>r.filter((_,k)=>k!==j)))*(j%2?-1n:1n));if(minor.some(x=>!x)||(minor.some(x=>x>0n)&&minor.some(x=>x<0n)))throw Error('rank and robust signs');return {n,support:rows.length,rank:rows.length-1,exactZero:sum.length,cofactorSigns:minor.map(x=>x>0n?1:-1)}
}

const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),R=[],physical=[];let farkas;for(let n=8;n<=19;n++){let U=baseRows(I,n),B=exactBase(U);R.push({n,hullDegree:B.hullDegree,pairs:B.pairCount,tetra:B.tets.length,stats:B.stats,volume:B.volume});let w=I.weights.find(x=>x.n===n);if(w)physical.push(physicalize(U,w.W,B));if(n===10)farkas=farkasCheck(B,I.farkas)}
if(physical.length!==2||farkas.support!==7||farkas.rank!==6||R.length!==12)throw Error('control count');console.log(JSON.stringify({bases:R,physical,farkas},null,2));
