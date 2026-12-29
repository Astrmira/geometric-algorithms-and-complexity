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

function targetAudit(P,required){
P=P.map(v=>v.map(BigInt));let G=prepare(P),F=traceState(P,G),E=new Map;
for(let i=0;i<F.T.length;i++)E.set(G.M.get(F.T[i].z|(1<<16)),i);for(let i=0;i<F.K.length;i++)E.set(G.M.get(F.K[i].z),F.T.length+i);

let inv=new Map,baseInside=new Uint16Array(F.T.length),T4=F.T.map(x=>x.z),F5=F.K.map(x=>x.z),expansion=F.T.map(x=>Array.from({length:4},(_,k)=>[...comb(4,k)].map(J=>mask(J.map(j=>x.a[j]))))),fiveTriples=F.K.map(x=>[...comb(5,3)].map(J=>mask(J.map(j=>x.a[j])))),all=(1<<16)-1,independentChecks=0,independentContacts=0,independentFiveTests=0;
for(let t=0;t<F.T.length;t++){let z=T4[t],i=G.M.get(z|(1<<16));inv.set(i,[[t,all^z]])}
for(let k=0;k<F.K.length;k++){let K=F.K[k],i=G.M.get(K.z),s=G.s[i],R=[];for(let j=0;j<5;j++){let t=K.t[j],b=1<<K.a[j],o=G.s[G.M.get(T4[t]|(1<<16))];if(s*o*(j%2?-1:1)<0)baseInside[t]|=b;R.push([t,b])}inv.set(i,R)}
function independentScore(S){let I=baseInside.slice(),seen=new Uint8Array(1<<16),triples=0,holes=0;
for(let i of S)for(let [t,m] of inv.get(i))I[t]^=m;
for(let t=0;t<I.length;t++){let m=I[t],k=pc(m);if(k<=3)for(let z of expansion[t][3-k])if(!seen[m|z]){seen[m|z]=1;triples++}independentContacts++}
for(let F of fiveTriples){let hit=false;for(let z of F)if(seen[z]){hit=true;break}if(!hit)holes++;independentFiveTests++}independentChecks++;
return [holes,triples];
}

let start=F.score(),visited=new Set,checked=[0,0,0,0],valid=[0,0,0,0],bad=[0,0,0,0],hist=[{}, {}, {}, {}],better=[],best={h:start[0],t:start[1],path:[]},work=0,verified=0;
function minority(S,r){let signs=new Int8Array(3);
for(let q=0;q<3;q++){let a=G.rel[6*r+2*q],b=G.rel[6*r+2*q+1];signs[q]=G.sg[3*r+q]*(S.includes(a)!==S.includes(b)?-1:1)}let sm=signs[0]+signs[1]+signs[2];return Math.abs(sm)===1?signs[0]===-sm?0:signs[1]===-sm?1:2:-1}
function firstBad(S){for(let i of S)for(let q of G.inc[i]){let r=(q/3)|0;work++;if(minority(S,r)<0)return r}return -1}
function extensions(S){let cnt=G.cnt.slice(),R=new Set;for(let i of S)for(let q of G.inc[i])R.add((q/3)|0);for(let r of R){let a=G.minority(r),b=minority(S,r);if(b<0)throw Error('bad stable');if(a!==b){cnt[G.rel[6*r+2*a]]--;cnt[G.rel[6*r+2*a+1]]--;cnt[G.rel[6*r+2*b]]++;cnt[G.rel[6*r+2*b+1]]++}}return [...cnt.keys()].filter(i=>!cnt[i]&&!S.includes(i))}
function measure(S){for(let i of S)F.ch(E.get(i));let [h,t]=F.score(),direct=independentScore(S);if(h!==direct[0]||t!==direct[1])throw Error('independent catalogue mismatch');if(h<best.h||h===best.h&&t>best.t)best={h,t,path:S.map(i=>G.A[i])};hist[S.length][h]=(hist[S.length][h]||0)+1;if(h<13&&better.length<100)better.push({h,t,path:S.map(i=>G.A[i]),safe:F.report().safe});for(let i of S.slice().reverse())F.ch(E.get(i));if(F.score().join(',')!==start.join(','))throw Error('restore')}
function visit(S){S=S.slice().sort((a,b)=>a-b);let key=S.join(','),l=S.length;if(visited.has(key))return;visited.add(key);checked[l]++;
let r=firstBad(S);if(r>=0){bad[l]++;if(l<3){for(let i=0;i<6;i++){let a=G.rel[6*r+i];if(!S.includes(a))visit([...S,a])}}return}
valid[l]++;measure(S);if(l<3){let plus=extensions(S);for(let a of plus)visit([...S,a])}
if(l===3)verified++}
for(let R of required)visit(R.map(z=>G.M.get(z)));
if(valid[1])throw Error('unexpected legal length-1 root; need a two-extension branch');return {independentChecks,independentContacts,independentFiveTests,rels:G.ri,start,checked,valid,bad,hist,best,better,work,dedup:visited.size,verified}}

const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),c=physicalRequired(input.P);
if(c.traces.length!==209||c.safe.length!==13||c.targets.length!==93||c.hist[1]!==1467||c.hist[2]!==10015||c.hist[3]!==21083)throw Error('physical baseline');
const r=targetAudit(input.P,c.required);
if(r.dedup!==123027||r.independentChecks!==5557||r.valid[1]!==0||r.valid[2]!==34||r.valid[3]!==5523||r.better.length||r.best.h!==13||r.best.t!==210)throw Error('Hamming result');
console.log(JSON.stringify({physical:{stats:c.stats,safe:c.safe,targets:c.targets.length,requiredHistogram:c.hist,traces:c.traces.length},search:r},null,2));
