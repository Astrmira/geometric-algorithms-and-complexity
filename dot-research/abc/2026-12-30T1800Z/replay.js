// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}
function prepare(P){
let V=P.map(p=>[1n,...p,p.reduce((a,b)=>a+b*b,0n)]);V.push([0n,0n,0n,0n,1n]);let A=[...comb(17,5)],M=new Map(A.map((a,i)=>[mask(a),i])),N=A.length,B=A.map(a=>mask(a)),s=A.map(a=>{let d=det(a.map(i=>V[i]));if(!d)throw Error('GP');return d>0n?1:-1}),tot=680680,rel=new Int16Array(tot*6),sg=new Int8Array(tot*3),cnt=new Int16Array(N),inc=Array.from({length:N},()=>new Int32Array(660)),at=new Uint16Array(N),ri=0;
function chi(S,a,b){let Q=[...S,a,b],sign=1;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(Q[i]>Q[j])sign*=-1;let k=M.get(mask(Q));return [k,sign*s[k]]}
function minority(r){let i=3*r,sm=sg[i]+sg[i+1]+sg[i+2];if(Math.abs(sm)!==1)throw Error('GP fail');return sg[i]===-sm?0:sg[i+1]===-sm?1:2}
for(let S of comb(17,3)){let R=bits(((1<<17)-1)^mask(S));for(let I of comb(14,4)){let [a,b,c,d]=I.map(i=>R[i]),xs=[chi(S,a,b),chi(S,c,d),chi(S,a,c),chi(S,b,d),chi(S,a,d),chi(S,b,c)];
for(let q=0;q<6;q++){let k=xs[q][0];rel[6*ri+q]=k;inc[k][at[k]++]=3*ri+(q>>1)}for(let q=0;q<3;q++)sg[3*ri+q]=xs[2*q][1]*xs[2*q+1][1]*(q===1?-1:1);
let t=minority(ri);cnt[rel[6*ri+2*t]]++;cnt[rel[6*ri+2*t+1]]++;ri++}}
if(ri!==tot||at.some(x=>x!==660))throw Error('incidence');
let free=new Set(cnt.map((x,i)=>i));for(let i=0;i<N;i++)if(cnt[i])free.delete(i);
function adjust(i,d){let c=cnt[i];cnt[i]+=d;if(cnt[i]<0)throw Error('neg blocked');if(c===0&&cnt[i]>0)free.delete(i);else if(c>0&&cnt[i]===0)free.add(i)}
function flip(i){if(cnt[i])throw Error('not mutable');for(let q of inc[i]){let r=Math.floor(q/3),x=minority(r);adjust(rel[6*r+2*x],-1);adjust(rel[6*r+2*x+1],-1);sg[q]*=-1;let y=minority(r);adjust(rel[6*r+2*y],1);adjust(rel[6*r+2*y+1],1)}s[i]*=-1;if(cnt[i])throw Error('reverse failure')}
return {N,A,B,M,s,cnt,free,flip,ri,rel,sg,inc,minority};
}

function forbiddenModel(G){
let n=16,full=(1<<n)-1,K=[...comb(n,5)].map(A=>{let z=mask(A),i=G.M.get(z),north=A.map(j=>G.M.get((z^(1<<j))|(1<<16)));let F=0;for(let j=0;j<5;j++)if(G.s[i]*G.s[north[j]]*(j%2?-1:1)>0)F|=1<<A[j];return {A,z,i,north,F,fac:[i,...north]}});
let inc=Array.from({length:G.N},()=>[]),count=new Uint16Array(1<<n),traces=0,holes=K.length,covered=new Uint8Array(1<<n),safeMasks=K.map(k=>k.z),cover=new Map,possible=Array.from(comb(n,3),mask),invalid=0;
for(let t of possible){let B=bits(full^t);cover.set(t,[...comb(B.length,2)].map(J=>t|(1<<B[J[0]])|(1<<B[J[1]])));for(let z of cover.get(t))covered[z]++;traces++}holes=0;
function delta(z,d){let a=count[z];count[z]+=d;if(!a&&count[z]){traces--;for(let t of cover.get(z))if(--covered[t]===0)holes++}else if(a&&!count[z]){traces++;for(let t of cover.get(z))if(covered[t]++===0)holes--}}
function add(k,d){let a=K[k],s=pc(a.F);if(s<2||s>4)invalid+=d;if(s>3)return;let B=bits(full^a.z);for(let J of comb(B.length,3-s))delta(a.F|mask(J.map(j=>B[j])),d)}
for(let k=0;k<K.length;k++){let a=K[k];inc[a.i].push([k,a.z]);for(let j=0;j<5;j++)inc[a.north[j]].push([k,1<<a.A[j]]);add(k,1)}
function flip(i){for(let [k,b] of inc[i]){add(k,-1);K[k].F^=b;add(k,1)}}
function state(){return {holes,traces,invalid,safe:safeMasks.filter(z=>!covered[z])}}
function obstruction(S){return K.filter(k=>(S&k.z)===k.F)}
function targets(){let out=new Set;for(let z of safeMasks)if(!covered[z]){let A=bits(z);for(let J of comb(5,3))out.add(mask(J.map(j=>A[j])))}return [...out]}
return {K,inc,flip,state,obstruction,targets,count,possible}
}
function traceState(P0,G){let n=P0.length,P=P0.map(p=>p.slice()),T=[...comb(n,4)].map(a=>({a,z:mask(a)})),mp=new Map(T.map((a,i)=>[a.z,i])),K=[...comb(n,5)].map(a=>({a,z:mask(a),t:a.map(i=>mp.get(mask(a)^(1<<i)))})),ori=T.map(a=>G.s[G.M.get(a.z|(1<<16))]),lift=K.map(a=>G.s[G.M.get(a.z)]),int=new Uint16Array(T.length),tr=new Uint16Array(1<<n),covers=new Map,cover=new Int16Array(1<<n),five=K.map(a=>a.z),holes=five.length,triples=0,full=(1<<n)-1;
for(let S of comb(n,3)){let z=mask(S),rest=bits(full^z);covers.set(z,[...comb(rest.length,2)].map(J=>z|(1<<rest[J[0]])|(1<<rest[J[1]])))}
function deltaTrace(z,d){let old=tr[z];tr[z]+=d;if(old===0&&tr[z]>0){triples++;for(let s of covers.get(z)){if(cover[s]++===0)holes--}}else if(old>0&&tr[z]===0){triples--;for(let s of covers.get(z)){if(--cover[s]===0)holes++}}}
function update(t,d){let z=int[t],k=pc(z);if(k>3)return;for(let J of comb(4,3-k))deltaTrace(z|mask(J.map(i=>T[t].a[i])),d)}
for(let k=0;k<K.length;k++)for(let j=0;j<5;j++)if(lift[k]*(j%2?-1:1)*ori[K[k].t[j]]<0)int[K[k].t[j]]|=1<<K[k].a[j];for(let t=0;t<T.length;t++)update(t,1)
function ch(k){if(k<T.length){update(k,-1);int[k]^=full^T[k].z;update(k,1);ori[k]*=-1;return}k-=T.length;let a=K[k];for(let j=0;j<5;j++){let t=a.t[j];update(t,-1);int[t]^=1<<a.a[j];update(t,1)}lift[k]*=-1}
function report(){return {holes,triples,P:P.map(p=>p.slice()),safe:five.filter(z=>cover[z]===0)}}
function score(){return [holes,triples]}return {ch,score,report,T,K};}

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
let safe=F.filter(z=>{let Q=bits(z);return [...comb(5,3)].every(S=>!traces.has(mask(S.map(i=>Q[i]))))}),targets=new Set,needed=new Map;
for(let z of safe){let Q=bits(z);for(let S of comb(5,3))targets.add(mask(S.map(j=>Q[j])))}
for(let S of targets)for(let [t,I] of contact){let x=I^(S&~t),y=(full^t)^x;
for(let q=0;q<2;q++){let z=q?y:x,k=pc(z)+q;if(k>3)continue;if(!k)throw Error('origin trace');let M=bits(z).map(i=>t|(1<<i));if(q)M.push(t|(1<<16));M.sort((a,b)=>a-b);let key=M.join(',');if(!needed.has(key))needed.set(key,M)}}
let req=[...needed.values()],hist={};for(let A of req)hist[A.length]=(hist[A.length]||0)+1;
return {stats,safe,targets:[...targets],traces:[...traces],required:req,hist}
}

function hellyHamming(P,radius){
let G=prepare(P.map(v=>v.map(BigInt))),F=forbiddenModel(G),old=F.state(),seen=new Set,stats={visited:Array(radius+1).fill(0),gpBad:Array(radius+1).fill(0),invalid:Array(radius+1).fill(0),legal:Array(radius+1).fill(0),hits:0,branches:0,pruned:0,hitNodes:0,gpChecks:0,targetTriples:0},best={h:old.holes,t:old.traces,flips:[]},better=[],hist=Array.from({length:radius+1},()=>({}));
function firstBad(D){for(let i of D)for(let q of G.inc[i]){let r=(q/3)|0,a=G.sg[3*r],b=G.sg[3*r+1],c=G.sg[3*r+2];if(D.includes(G.rel[6*r])!==D.includes(G.rel[6*r+1]))a=-a;if(D.includes(G.rel[6*r+2])!==D.includes(G.rel[6*r+3]))b=-b;if(D.includes(G.rel[6*r+4])!==D.includes(G.rel[6*r+5]))c=-c;stats.gpChecks++;if(a===b&&b===c)return r}return -1}
function enter(D,E){if(!E.length||D.length+E.length>radius||E.some(i=>D.includes(i)))throw Error('extension scope');let A=[...D,...E].sort((a,b)=>a-b),key=A.join(',');if(seen.has(key))return;for(let i of E)F.flip(i);visit(A);for(let i of E.slice().reverse())F.flip(i)}
function hit(D,S,obs,budget){
let O=obs.map(k=>k.fac.filter(i=>!D.includes(i)));if(O.some(x=>!x.length))return;let memo=new Set;
function go(E,L){stats.hitNodes++;let key=E.slice().sort((a,b)=>a-b).join(',');if(memo.has(key))return;memo.add(key);
if(!L.length){stats.hits++;enter(D,E);return}
if(E.length===budget){stats.pruned++;return}
let freq=new Map;for(let a of L)for(let i of a)freq.set(i,(freq.get(i)||0)+1);let max=Math.max(...freq.values());if(Math.ceil(L.length/max)>budget-E.length){stats.pruned++;return}
L=L.slice().sort((a,b)=>a.reduce((s,i)=>s+freq.get(i),0)-b.reduce((s,i)=>s+freq.get(i),0));let used=new Set,c=0;for(let a of L)if(a.every(i=>!used.has(i))){for(let i of a)used.add(i);c++;if(c>budget-E.length){stats.pruned++;return}}
let R=L[0].slice().sort((a,b)=>freq.get(b)-freq.get(a));for(let i of R){stats.branches++;go([...E,i],L.filter(a=>!a.includes(i)))}}
go([],O)}
function visit(D){let k=D.join(','),l=D.length;if(seen.has(k))return;seen.add(k);stats.visited[l]++;
let s=F.state();
if(s.invalid){stats.invalid[l]++;if(l===radius)return;let k=F.K.find(x=>pc(x.F)<2||pc(x.F)>4);for(let i of k.fac)if(!D.includes(i))enter(D,[i]);return}
let r=firstBad(D);if(r>=0){stats.gpBad[l]++;if(l===radius)return;for(let j=0;j<6;j++){let i=G.rel[6*r+j];if(!D.includes(i))enter(D,[i])}return}
stats.legal[l]++;hist[l][s.holes]=(hist[l][s.holes]||0)+1;if(s.holes<best.h||s.holes===best.h&&s.traces>best.t)best={h:s.holes,t:s.traces,flips:D.map(i=>G.A[i])};
if(s.holes<old.holes){if(better.length<100)better.push({h:s.holes,t:s.traces,flips:D.map(i=>G.A[i]),safe:s.safe});return}
if(l===radius)return;let targets=F.targets();stats.targetTriples+=targets.length;
for(let S of targets){let obs=F.obstruction(S);if(!obs.length)throw Error('present target');hit(D,S,obs,radius-l)}
}
visit([]);if(JSON.stringify(F.state())!==JSON.stringify(old))throw Error('restore');return {radius,old,stats,best,better,hist,states:seen.size};
}

function auditTarget(P,flips){let G=prepare(P.map(v=>v.map(BigInt))),F=forbiddenModel(G),C=traceState(P,G),E=new Map;for(let i=0;i<C.T.length;i++)E.set(G.M.get(C.T[i].z|(1<<16)),i);for(let i=0;i<C.K.length;i++)E.set(G.M.get(C.K[i].z),C.T.length+i);
let S=flips.map(A=>G.M.get(mask(A))),states=[],path=[],can=new Set;
function valid(D){let cnt=0;for(let r=0;r<G.ri;r++){let a=Array.from({length:3},(_,j)=>G.sg[3*r+j]*(D.includes(G.rel[6*r+2*j])!==D.includes(G.rel[6*r+2*j+1])?-1:1));if(a.every(x=>x===a[0]))cnt++}return cnt}
for(let b=0;b<32;b++){let D=S.filter((_,i)=>b&(1<<i));for(let i of D){F.flip(i);C.ch(E.get(i))}let s=F.state(),c=C.score(),bad=valid(D);states.push({b,flips:D.map(i=>G.A[i]),gpBad:bad,physicalInvalid:s.invalid,h:s.holes,t:s.traces,contact:c,agree:c.join(',')===[s.holes,s.traces].join(',')});if(!bad&&!s.invalid)can.add(b);for(let i of D.slice().reverse()){F.flip(i);C.ch(E.get(i))}}
function go(b,p){if(b===31){path.push(p);return}for(let i=0;i<5;i++)if(!(b&(1<<i))&&can.has(b|(1<<i)))go(b|(1<<i),[...p,i])}go(0,[]);return {states,path,target:states[31],gpRelations:G.ri};
}

const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),radius=Number(process.argv[3]||4);if(radius!==4&&radius!==5)throw Error('radius');
let p=physicalRequired(I.P),r=hellyHamming(I.P,radius);if(p.traces.length!==209||p.safe.join(',')!==r.old.safe.join(','))throw Error('actual baseline');
if(radius===4&&(r.states!==36193||r.better.length!==0))throw Error('radius4');if(radius===5&&(r.states!==264171||r.better.length!==1||r.best.h!==12||r.best.t!==210))throw Error('radius5');
let target=radius===5?auditTarget(I.P,r.best.flips):null;if(target&&(!target.target.agree||target.target.h!==12||target.target.gpBad||target.path.length!==20||target.states.filter(x=>!x.gpBad&&!x.physicalInvalid).some(x=>!x.agree)))throw Error('target audit');
console.log(JSON.stringify({physical:{stats:p.stats,safe:p.safe,triple:p.traces.length},search:r,target},null,2));
