// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function augmentedHypergraph(P){
let n=P.length+1;if(n!==17)throw Error('n17');let V=P.map(p=>[1n,...p,p.reduce((s,x)=>s+x*x,0n)]);V.push([0n,0n,0n,0n,1n]);let chi=new Map,forbid=new Set,circuits=0,types={},full=(1<<n)-1;
for(let K of comb(n,5)){let d=det(K.map(i=>V[i]));if(!d)throw Error('GP');chi.set(mask(K),d>0n?1:-1)}
for(let C of comb(n,6)){let z=mask(C),F=0;for(let j=0;j<6;j++)if(chi.get(z^(1<<C[j]))*(j%2?-1:1)>0)F|=1<<C[j];let k=pc(F);if(k<2||k>4)throw Error('not all augmented vertices extreme');types[Math.min(k,6-k)]=(types[Math.min(k,6-k)]||0)+1;circuits++;
for(let side of [F,z^F]){let m=pc(side);if(m>3)continue;let O=bits(full^z);for(let J of comb(O.length,3-m))forbid.add(side|mask(J.map(i=>O[i])))}}
let true3=[...comb(n,3)].map(mask).filter(z=>!forbid.has(z)),safe5=[...comb(n,5)].map(mask).filter(z=>{let A=bits(z);return [...comb(5,3)].every(J=>forbid.has(mask(J.map(i=>A[i]))))}),profiles=[];
for(let i=0;i<n;i++)profiles.push({pivot:i,holes:safe5.filter(z=>!(z&(1<<i))).length,triples:true3.filter(z=>!(z&(1<<i))).length,globalHoleDegree:safe5.filter(z=>z&(1<<i)).length,safe:safe5.filter(z=>!(z&(1<<i)))});
if(profiles.reduce((s,x)=>s+x.holes,0)!==12*safe5.length||profiles.reduce((s,x)=>s+x.triples,0)!==14*true3.length)throw Error('orbit double count');
return {global3:true3.length,globalSafe:safe5.length,circuits,types,profiles,best:profiles.slice().sort((a,b)=>a.holes-b.holes||b.triples-a.triples)[0],safe5,true3}
}
function pivotCoords(P,i){if(i===16)return {P:P.map(p=>p.map(String)),labels:Array.from({length:16},(_,i)=>i)};let rows=[],labels=[];for(let j=0;j<16;j++)if(j!==i){let d=P[j].map((x,k)=>x-P[i][k]),den=d.reduce((s,x)=>s+x*x,0n);if(!den)throw Error('duplicate');rows.push({d,den});labels.push(j)}let gcd=(a,b)=>b?gcd(b,a%b):a,L=rows.reduce((s,r)=>s/gcd(s,r.den)*r.den,1n);let Q=rows.map(r=>r.d.map(x=>x*(L/r.den)));Q.push([0n,0n,0n]);labels.push(16);return {P:Q.map(p=>p.map(String)),labels,scale:String(L)}}

function physicalRequired(P){
P=P.map(p=>p.map(BigInt));let n=16,U=P.map(p=>[1n,...p]),nrm=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),V=U.map((p,i)=>[...p,nrm[i]]),T=[...comb(n,4)],F=[...comb(n,5)].map(mask),full=(1<<n)-1,contact=new Map,traces=new Map,stats={affine4:0,lifted5:0,contactZero:0,powerSigns:0,strictWitnesses:0,strictMembership:0,contactExpansions:0};
let M4=new Map,M5=new Map;for(let A of T){let d=det(A.map(i=>U[i]));if(!d)throw Error('affine degeneracy');M4.set(mask(A),d>0n?1:-1);stats.affine4++}
for(let A of comb(n,5)){let d=det(A.map(i=>V[i]));if(!d)throw Error('cospherical degeneracy');M5.set(mask(A),d>0n?1:-1);stats.lifted5++}
function solve(A,rhs){let M=A.map(i=>U[i]),d=det(M),u=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));return {d,u}}
function dot(a,b){return a.reduce((s,x,j)=>s+x*b[j],0n)}const abs=x=>x<0n?-x:x;
for(let A of T){let t=mask(A),{d,u}=solve(A,A.map(i=>-nrm[i])),sg=d>0n?1n:-1n,q=U.map((r,i)=>sg*(d*nrm[i]+dot(u,r))),I=0;
for(let i=0;i<n;i++){if(t&(1<<i)){if(q[i])throw Error('contact residual');stats.contactZero++}else{let ell=A.filter(j=>j<i).length,pred=M5.get(t|(1<<i))*M4.get(t)*(ell%2?-1:1);if(!q[i]||(q[i]>0n?1:-1)!==pred)throw Error('physical power sign');stats.powerSigns++;if(q[i]<0n)I|=1<<i}}
contact.set(t,I);let k=pc(I);if(k>3)continue;
for(let J of comb(4,3-k)){stats.contactExpansions++;let S=I|mask(J.map(j=>A[j]));if(traces.has(S))continue;
let rhs=A.map(i=>S&(1<<i)?-1n:1n),w=solve(A,rhs);if(w.d!==d)throw Error('witness denominator');let h=U.map(r=>sg*dot(w.u,r)),scale=1n;
for(let i=0;i<n;i++)if(q[i]){let a=abs(h[i])/abs(q[i])+1n;if(a>scale)scale=a}
for(let i=0;i<n;i++){let a=scale*q[i]+h[i];if(!a||(a<0n)!==Boolean(S&(1<<i)))throw Error('strict witness');stats.strictMembership++}stats.strictWitnesses++;traces.set(S,{T:A,I,scale:String(scale)})}}
let safe=F.filter(z=>{let Q=bits(z);return [...comb(5,3)].every(S=>!traces.has(mask(S.map(i=>Q[i]))))});return {stats,safe,traces:[...traces.keys()]}}

const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),R=I.map(x=>({label:x.label,...augmentedHypergraph(x.P.map(p=>p.map(BigInt)))})),controls=[];
for(let x of I){let r=R.find(y=>y.label===x.label),profiles=r.profiles.filter(z=>z.pivot!==16).sort((a,b)=>a.holes-b.holes||a.pivot-b.pivot);for(let q of [profiles[0],profiles.at(-1)]){let z=pivotCoords(x.P.map(v=>v.map(BigInt)),q.pivot),a=physicalRequired(z.P),toOld=m=>bits(m).reduce((s,i)=>s|(1<<z.labels[i]),0),safe=a.safe.map(toOld).sort((a,b)=>a-b),tr=a.traces.map(toOld).sort((a,b)=>a-b),want=r.true3.filter(m=>!(m&(1<<q.pivot))).sort((a,b)=>a-b);if(safe.join(',')!==q.safe.slice().sort((a,b)=>a-b).join(',')||tr.join(',')!==want.join(','))throw Error('pivot mismatch');controls.push({label:x.label,pivot:q.pivot,safe:safe.length,triples:tr.length,stats:a.stats,scaleDigits:z.scale.length})}}
if(R.some(x=>x.best.pivot!==16)||controls.length!==12)throw Error('control outcome');console.log(JSON.stringify({orbits:R.map(x=>({label:x.label,global3:x.global3,globalSafe:x.globalSafe,circuits:x.circuits,profiles:x.profiles.map(({safe,...y})=>y),best:x.best})),controls},null,2));
