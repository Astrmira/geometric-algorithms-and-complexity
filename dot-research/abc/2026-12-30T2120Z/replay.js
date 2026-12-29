// Exact physical triple-ball controls from weighted rational unit sphere. Node-compatible.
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


function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function baseRows(Q){let D=100000000n;return Q.map(v=>{let a=BigInt(v[0]),b=BigInt(v[1]),c=a*a+b*b+D*D;let U=[c,2n*a*D,2n*b*D,a*a+b*b-D*D];if(U.slice(1).reduce((s,x)=>s+x*x,0n)!==c*c)throw Error('unit sphere');return U})}
function control(o){
let U=baseRows(o.Q),n=U.length,w=o.W.map(BigInt),M=2n,stats={affine:0,lifted:0,contact:0,power:0,witnesses:0,memberships:0};
for(let i=0;i<n;i++)for(let x of [U[i][0],U[i][0]*w[i]])if((x=x<0n?-x:x)>M)M=x;
let E=100000n*M**6n,L=U.reduce((s,r)=>lcm(s,r[0]),1n),P=U.map((r,i)=>r.slice(1).map(x=>x*(E+w[i])*(L/r[0]))),X=P.map(p=>[1n,...p]),norm=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),V=X.map((r,i)=>[...r,norm[i]]),WV=U.map((r,i)=>[...r,r[0]*w[i]]);
if(String(E)!==o.physical.epsilonDenominator||String(L*E)!==o.physical.coordinateDenominator||JSON.stringify(P.map(p=>p.map(String)))!==JSON.stringify(o.physical.P))throw Error('integer realization');
let hullDeg=Array.from({length:n},()=>new Set),hullTriangles=0;
for(let T of comb(n,3)){let plus=0,minus=0;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>X[i]));if(d>0n)plus++;else if(d<0n)minus++;else throw Error('affine GP')}if(!plus||!minus){hullTriangles++;for(let A of comb(3,2)){let a=T[A[0]],b=T[A[1]];hullDeg[a].add(b);hullDeg[b].add(a)}}}
if(hullTriangles!==2*n-4||hullDeg.some(x=>!x.size)||hullDeg.filter(x=>x.size===n-1).length>=2)throw Error('noncyclic hull');
for(let A of comb(n,4)){let a=det(A.map(i=>X[i])),b=det(A.map(i=>U[i]));if(!a||!b||(a>0n)!==(b>0n))throw Error('affine sign');stats.affine++}
for(let K of comb(n,5)){let a=det(K.map(i=>V[i])),b=det(K.map(i=>WV[i]));if(!a||!b||(a>0n)!==(b>0n))throw Error('lifted sign');stats.lifted++}
function solve(M,rhs){let d=det(M),u=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));return {d,u}}
const abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
let pairs=new Set,triples=new Set,tets=0;
for(let T of comb(n,4)){let a=solve(T.map(i=>U[i]),T.map(i=>-U[i][0]*w[i])),b=solve(T.map(i=>X[i]),T.map(i=>-norm[i])),sgA=a.d>0n?1n:-1n,sgB=b.d>0n?1n:-1n,I=[],qnum=X.map((r,i)=>sgB*(b.d*norm[i]+dot(b.u,r)));
for(let i=0;i<n;i++){let v=sgA*(a.d*U[i][0]*w[i]+dot(a.u,U[i])),q=qnum[i];if(T.includes(i)){if(v||q)throw Error('sphere contact');stats.contact+=2}else{if(!v||!q||(v>0n)!==(q>0n))throw Error('weighted physical sphere sign');stats.power++;if(q<0n)I.push(i)}}
if(!I.length){tets++;for(let J of comb(4,2))pairs.add(mask(J.map(j=>T[j])))}
if(I.length<=3)for(let J of comb(4,3-I.length)){let z=mask([...I,...J.map(j=>T[j])]);if(triples.has(z))continue;triples.add(z);let h=solve(T.map(i=>X[i]),T.map(i=>z&(1<<i)?-1n:1n)),s=h.d>0n?1n:-1n,hn=X.map(r=>s*dot(h.u,r)),m=1n;for(let i=0;i<n;i++)if(qnum[i]){let a=abs(hn[i])/abs(qnum[i])+1n;if(a>m)m=a}
for(let i=0;i<n;i++){let v=m*qnum[i]+hn[i];if(!v||(v<0n)!==Boolean(z&(1<<i)))throw Error('strict sphere trace');stats.memberships++}stats.witnesses++}}
let r=fullControl(P,o.label);if(r.n!==n||r.h!==n||r.e!==pairs.size||r.t!==tets||r.b3!==triples.size||r.strong!==o.physical.strong||r.e!==o.physical.pair||r.t!==o.physical.tetra||r.b3!==o.physical.triple||r.b3-(n-2)**2!==8)throw Error('physical expected');return {label:o.label,hullDegrees:hullDeg.map(s=>s.size),stats,helly:r}
}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8'));let R=I.map(control);if(R.length!==2||R.reduce((s,x)=>s+x.stats.witnesses,0)!==285)throw Error('totals');console.log(JSON.stringify(R,null,2));
