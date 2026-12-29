// Independent exact physical controls for thin-circle lex-moderate stocks.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function fullControl(P,label){
let n=P.length,U=P.map(p=>[1n,...p]),norm=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),V=U.map((r,i)=>[...r,norm[i]]),full=(1<<n)-1,orientation=new Map,E=new Set,F2=new Set,F3=new Set,tr=new Set,q4=new Set,unlocks=new Map,B=new Map,forbid3=new Set,forbid4=new Set,stats={affine:0,power:0,contactZero:0,lifted:0,local3:0,local4:0,blockerPairs:0,blockerCircuits:0,triChecks:0,quadChecks:0,capRejected:0};
function add(set,A,k,I){if(I.length>k)return;for(let J of comb(4,k-I.length))set.add(mask([...I,...J.map(j=>A[j])]))}
for(let A of comb(n,4)){let M=A.map(i=>U[i]),d=det(M);if(!d)throw Error('GP');orientation.set(mask(A),d);stats.affine++;let u=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?-norm[A[i]]:x)))),sg=d>0n?1n:-1n,I=[];
for(let i=0;i<n;i++){let q=sg*(d*norm[i]+U[i].reduce((s,x,j)=>s+x*u[j],0n));if(A.includes(i)){if(q)throw Error('contact');stats.contactZero++}else{if(!q)throw Error('cosphere');stats.power++;if(q<0n)I.push(i)}}
if(!I.length){F3.add(mask(A));for(let J of comb(4,2))E.add(mask(J.map(i=>A[i])));for(let J of comb(4,3))F2.add(mask(J.map(i=>A[i])))}
if(I.length===1)for(let J of comb(4,2)){let z=mask(J.map(i=>A[i]));if(!unlocks.has(z))unlocks.set(z,new Set);unlocks.get(z).add(I[0])}
add(tr,A,3,I);add(q4,A,4,I)}
let localType={};
for(let K of comb(n,5)){let z=mask(K),c=det(K.map(i=>V[i]));if(!c)throw Error('GP');let F=0,lambda=K.map((i,j)=>orientation.get(z^(1<<i))*(j%2?-1n:1n));
for(let j=0;j<5;j++)if((lambda[j]>0n)===(c>0n))F|=1<<K[j];let k=pc(F);if(k<2||k>4)throw Error('physical forbidden side');stats.lifted++;localType[k]=(localType[k]||0)+1;
if(k===2){if(!B.has(F))B.set(F,[]);B.get(F).push(z^F);stats.blockerCircuits++}
let O=bits(full^z);if(k<=3)for(let J of comb(O.length,3-k)){forbid3.add(F|mask(J.map(i=>O[i])));stats.local3++}if(k<=4)for(let J of comb(O.length,4-k)){forbid4.add(F|mask(J.map(i=>O[i])));stats.local4++}}
let uSum=0,R=0,S=0;
for(let T of comb(n,2)){let z=mask(T),blocks=B.get(z)||[];if(Boolean(blocks.length)===E.has(z))throw Error('blocker pair mismatch');if(!blocks.length)continue;stats.blockerPairs++;R++;let I=blocks.reduce((a,b)=>a&b),x=[...(unlocks.get(z)||[])].sort((a,b)=>a-b);if(bits(I).join(',')!==x.join(','))throw Error('unlocker intersection');uSum+=pc(I);if(pc(I)===3){if(blocks.length!==1)throw Error('strong unique');S++}}
for(let A of comb(n,3)){let z=mask(A),ok=tr.has(z);if(ok===forbid3.has(z))throw Error('Helly triple mismatch');stats.triChecks++;if(!ok)continue;
let Pairs=[...comb(3,2)].map(J=>mask(J.map(i=>A[i]))),bad=Pairs.filter(p=>!E.has(p));if(bad.length===0){if(!F2.has(z))throw Error('complete triangle not face')}else if(bad.length===1){let T=bad[0],x=bits(z^T)[0];if(F2.has(z)||!unlocks.get(T).has(x))throw Error('path unlocker')}else throw Error('disconnected triple')}
let types={},nontraceTypes={},h=0;
for(let T of comb(n,3)){let plus=0,minus=0;for(let i=0;i<n;i++)if(!T.includes(i)){let d=det([...T,i].map(j=>U[j]));if(d>0n)plus++;else minus++}if(!plus||!minus)h++}h=(h+4)/2;
for(let A of comb(n,4)){let z=mask(A),ok=q4.has(z);if(ok===forbid4.has(z))throw Error('Helly quad mismatch');stats.quadChecks++;
let pairs=[...comb(4,2)].map(J=>mask(J.map(i=>A[i]))),triangles=[...comb(4,3)].map(J=>mask(J.map(i=>A[i]))),bad=pairs.filter(p=>!E.has(p)),f2=triangles.filter(t=>F2.has(t)).length,fullTet=F3.has(z),R=bad.length,connected=(()=>{let reach=new Set([A[0]]);for(let t=0;t<4;t++)for(let p of pairs)if(E.has(p)){let [a,b]=bits(p);if(reach.has(a))reach.add(b);if(reach.has(b))reach.add(a)}return reach.size===4})();
let top=fullTet?R===0&&f2===4:connected&&R<=3&&f2===3-R&&(R!==2||Boolean(bad[0]&bad[1])),type=fullTet?'tet':String(R);if(ok){if(!top)throw Error('cap four classification');types[type]=(types[type]||0)+1}else if(top){nontraceTypes[type]=(nontraceTypes[type]||0)+1;stats.capRejected++}}
if(tr.size!==F2.size+uSum||F2.size!==2*E.size-2*n-h+4||tr.size!==(n-2)**2+n-h+uSum-2*R)throw Error('cap count identity');
return {label,n,h,e:E.size,f2:F2.size,t:F3.size,b3:tr.size,b4:q4.size,R,strong:S,sumU:uSum,localType,types,nontraceTypes,stats}
}



function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function max(a){return a.reduce((x,y)=>x>y?x:y,0n)}
function ctr(o){
let n=o.perm.length,sg=o.signs,w=o.weights.map(BigInt),v=o.perm.map(BigInt),B=BigInt(n),c=v.map(x=>B*B+x*x),u=v.map(x=>[2n*B*x,x*x-B*B]),pl=v.map((_,i)=>[c[i],...u[i]]),pw=pl.map((r,i)=>[...r,c[i]*w[i]]),C=max(c),W=max([1n,...w.map(abs)]),A4=[...comb(n,4)],A5=[...comb(n,5)],stats={affine:0,lifted:0,localF:0,strongLatest:0,contactZero:0,weightedPhysicalPower:0,strictWitness:0,strictMembership:0};
let coeff=[A4.map(A=>A.map((i,j)=>c[i]*det(A.filter((_,k)=>k!==j).map(i=>pl[i])))),A5.map(A=>A.map((i,j)=>c[i]*det(A.filter((_,k)=>k!==j).map(i=>pw[i]))))];
let lo=coeff.map(A=>A.flat().map(abs).reduce((a,b)=>a<b?a:b)),hi=coeff.map(A=>max(A.flat().map(abs)));if(lo.some(x=>!x))throw Error('planar GP weights');
let L=100n+20n*max([hi[0]/lo[0]+1n,hi[1]/lo[1]+1n,W]),z=v.map((_,i)=>i<3?0n:BigInt(sg[i])*L**BigInt(i+1)),Z=max(z.map(abs));
let U=pl.map((r,i)=>[...r,c[i]*z[i]]),WV=U.map((r,i)=>[...r,c[i]*w[i]]),V=w.map((x,i)=>x-z[i]*z[i]),E=10000n*C**3n*W*Z**2n,Lc=c.reduce(lcm,1n),P=v.map((_,i)=>[(2n*E*E+V[i])*u[i][0]*(Lc/c[i]),(2n*E*E+V[i])*u[i][1]*(Lc/c[i]),2n*E*Lc*z[i]]),X=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),D=X.map((r,i)=>[...r,N[i]]);
let ori=new Map,side=new Map,lowSign=new Map;
for(let A of A4){let p=det(A.map(i=>pw[i])),d=det(A.map(i=>U[i])),a=det(A.map(i=>X[i]));if(!p||!d||!a||(a>0n)!==(d>0n))throw Error('affine GP match');stats.affine++;ori.set(mask(A),d);
let l=A.map((_,j)=>det(A.filter((_,k)=>k!==j).map(i=>pl[i]))*(j%2?-1n:1n));let f=A.filter((_,j)=>(l[j]>0n)!==(p>0n));if(f.length!==2)throw Error('convex planar pair');side.set(mask(A),mask(f));lowSign.set(mask(A),((d>0n)===(p>0n))?1:-1)}
let blocks=new Map,lastSign=new Set;
for(let a of [-1,1]){let i=sg.lastIndexOf(a);if(i>=4)lastSign.add(i)}
for(let K of A5){let m=mask(K),d=det(K.map(i=>WV[i])),p=det(K.map(i=>D[i]));if(!d||!p||(d>0n)!==(p>0n))throw Error('lifted GP match');stats.lifted++;
let F=0;for(let j=0;j<5;j++){let q=ori.get(m^(1<<K[j]))*(j%2?-1n:1n);if((q>0n)===(d>0n))F|=1<<K[j]}let A=m^(1<<K[4]),want=side.get(A);
if((F&~(1<<K[4]))!==want)throw Error('earlier forbidden diagonal');
if((F===want)!==(sg[K[4]]===lowSign.get(A)))throw Error('pair orientation marker');
stats.localF++;if(pc(F)===2){if(!blocks.has(F))blocks.set(F,[]);blocks.get(F).push(m^F)}}
let S=[],sumU=0,R=0;for(let [m,B] of blocks){let cell=bits(B.reduce((a,b)=>a&b));sumU+=cell.length;R++;if(B.length===1){let q=B[0],j=Math.max(...bits(q));if(!lastSign.has(j))throw Error('strong latest-sign marker');S.push({T:bits(m),S:bits(q),latest:j});stats.strongLatest++}}
function solve(M,rhs){let d=det(M),h=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));return {d,h}}
let dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),tets=[],tdeg=Array(n).fill(0),pair=new Set,trip=new Set;
for(let T of A4){let a=solve(T.map(i=>U[i]),T.map(i=>-c[i]*w[i])),b=solve(T.map(i=>X[i]),T.map(i=>-N[i])),sgA=a.d>0n?1n:-1n,sgB=b.d>0n?1n:-1n,I=[],qnum=X.map((r,i)=>sgB*(b.d*N[i]+dot(b.h,r)));
for(let i=0;i<n;i++){let x=sgA*(a.d*c[i]*w[i]+dot(a.h,U[i])),y=qnum[i];if(T.includes(i)){if(x||y)throw Error('contact');stats.contactZero+=2}else{if(!x||!y||(x>0n)!==(y>0n))throw Error('weighted physical powers');stats.weightedPhysicalPower++;if(y<0n)I.push(i)}}
if(!I.length){tets.push(mask(T));for(let i of T)tdeg[i]++;for(let J of comb(4,2))pair.add(mask(J.map(i=>T[i])))}
if(I.length<=3)for(let J of comb(4,3-I.length)){let m=mask([...I,...J.map(i=>T[i])]);if(trip.has(m))continue;trip.add(m);let h=solve(T.map(i=>X[i]),T.map(i=>m&(1<<i)?-1n:1n)),s=h.d>0n?1n:-1n,hn=X.map(r=>s*dot(h.h,r)),k=1n;
for(let i=0;i<n;i++)if(qnum[i]){let m=abs(hn[i])/abs(qnum[i])+1n;if(m>k)k=m}
for(let i=0;i<n;i++){let x=k*qnum[i]+hn[i];if(!x||(x<0n)!==Boolean(m&(1<<i)))throw Error('strict witness');stats.strictMembership++}stats.strictWitness++}}
let disjoint=new Set;for(let r of S)for(let i of r.T){let m=mask([...r.S,i]);if(disjoint.has(m)||!tets.includes(m))throw Error('strong physical tetra');disjoint.add(m)}
if(tdeg[n-1]!==n-3||S.length>Math.floor([...lastSign].reduce((s,i)=>s+tdeg[i],0)/2)||S.length>Math.floor((3*n-10)/2))throw Error('marker capacity');
let q=fullControl(P,'thin lex moderate');if(q.n!==n||q.h!==n||q.e!==pair.size||q.t!==tets.length||q.b3!==trip.size||q.R!==R||q.strong!==S.length||q.sumU!==sumU)throw Error('independent Helly catalogue');
return {n,L:String(L),Ebits:E.toString(2).length,R,strong:S.length,sumU,b3:trip.size,markers:[...lastSign],markerDegrees:[...lastSign].map(i=>tdeg[i]),strongList:S,stats,helly:q}
}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),R=I.map(ctr);console.log(JSON.stringify(R,null,2));
