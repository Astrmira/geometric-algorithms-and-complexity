// Exact integer controls of one-short neighborly sublevels. Node-compatible.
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

const paths=process.argv.slice(2),I=(paths.length?paths:['input-01.json','input-02.json','input-03.json']).flatMap(x=>JSON.parse(require('fs').readFileSync(x,'utf8'))),R=I.map(x=>fullControl(x.P.map(p=>p.map(BigInt)),x.label));if(R.length!==22||R.reduce((a,x)=>a+x.b3,0)!==4454||R.reduce((a,x)=>a+x.b4,0)!==5642)throw Error('control totals');console.log(JSON.stringify(R,null,2));
