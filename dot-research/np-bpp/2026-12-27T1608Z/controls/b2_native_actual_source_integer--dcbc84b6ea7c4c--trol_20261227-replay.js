
function sha256(s){const K=[],H=[];function prime(x){for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true}for(let i=2;K.length<64;i++)if(prime(i)){if(H.length<8)H.push((Math.sqrt(i)%1*4294967296)>>>0);K.push((Math.cbrt(i)%1*4294967296)>>>0)}const ro=(x,n)=>(x>>>n)|(x<<(32-n));const bytes=[];for(const c of s){let x=c.codePointAt(0);if(x<128)bytes.push(x);else if(x<2048)bytes.push(192|(x>>6),128|(x&63));else if(x<65536)bytes.push(224|(x>>12),128|((x>>6)&63),128|(x&63));else bytes.push(240|(x>>18),128|((x>>12)&63),128|((x>>6)&63),128|(x&63))}const bit=BigInt(bytes.length)*8n;bytes.push(128);while(bytes.length%64!==56)bytes.push(0);for(let j=7;j>=0;j--)bytes.push(Number((bit>>BigInt(8*j))&255n));for(let z=0;z<bytes.length;z+=64){const W=[];for(let i=0;i<16;i++)W.push((bytes[z+4*i]<<24)|(bytes[z+4*i+1]<<16)|(bytes[z+4*i+2]<<8)|bytes[z+4*i+3]);for(let i=16;i<64;i++){let x=W[i-15],y=W[i-2],s0=ro(x,7)^ro(x,18)^(x>>>3),s1=ro(y,17)^ro(y,19)^(y>>>10);W.push((W[i-16]+s0+W[i-7]+s1)|0)}let[a,b,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){let S1=ro(e,6)^ro(e,11)^ro(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+W[i])|0,S0=ro(a,2)^ro(a,13)^ro(a,22),maj=(a&b)^(a&c)^(b&c),t2=(S0+maj)|0;[a,b,c,d,e,f,g,h]=[(t1+t2)|0,a,b,c,(d+t1)|0,e,f,g]}[a,b,c,d,e,f,g,h].forEach((x,i)=>H[i]=(H[i]+x)|0)}return H.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("")}

function test(raw){
const rows=raw.rows,n=raw.n??(Math.max(...rows.flat().map(x=>x[0]))+1),m=rows.length,assert=(a,s)=>{if(!a)throw Error(s)};
const D=rows.map(r=>{const z=new Array(n).fill(0);assert(r.length===3&&new Set(r.map(x=>x[0])).size===3,"proper");for(const[v,b]of r)z[v]=b?1:-1;return z}),b=rows.map(r=>r.filter(x=>x[1]===0).length),cols=Array.from({length:n},(_,v)=>D.map(r=>r[v]));
const occ=cols.map(c=>c.reduce((s,x)=>s+Math.abs(x),0));
const sat=(w)=>rows.filter(r=>!r.some(([v,b])=>w[v]===b)).length;
const majority=cols.map(c=>Number(c.reduce((s,x)=>s+x,0)>=0));
const P=65521,mod=x=>((x%P)+P)%P,pow=(x,k)=>{let z=1;for(;k;k=Math.floor(k/2),x=x*x%P)if(k%2)z=z*x%P;return z};
let H=Array.from({length:n},(_,v)=>cols[v].map(mod)),piv=[];let rr=0;
for(let j=0;j<m&&rr<n;j++){let i=rr;while(i<n&&!H[i][j])i++;if(i===n)continue;[H[i],H[rr]]=[H[rr],H[i]];let a=pow(H[rr][j],P-2);H[rr]=H[rr].map(x=>x*a%P);for(let k=0;k<n;k++)if(k!==rr&&H[k][j]){let f=H[k][j];for(let t=0;t<m;t++)H[k][t]=mod(H[k][t]-f*H[rr][t])}piv.push(j);rr++}
const free=Array.from({length:m},(_,i)=>i).filter(i=>!piv.includes(i)),qt=Array.from({length:m},(_,j)=>free.map((f,i)=>j===f?1:piv.includes(j)?mod(-H[piv.indexOf(j)][f]):0));
const classGroups=new Map,rayGroups=new Map;let zeros=0;
for(let j=0;j<m;j++){const t=qt[j],k=t.join(",");if(!classGroups.has(k))classGroups.set(k,[]);classGroups.get(k).push(j);const first=t.find(x=>x);if(!first){zeros++;continue}const v=pow(first,P-2),key=t.map(x=>x*v%P).join(",");if(!rayGroups.has(key))rayGroups.set(key,[]);rayGroups.get(key).push(j)}
const summary=M=>[...M.values()].filter(a=>a.length>1).map(a=>a);
const pool=[],seen=new Set;function add(vec,pre,kind){let supp=vec.map((x,i)=>[i,x]).filter(x=>x[1]);if(!supp.length||supp.some(x=>Math.abs(x[1])!==1))return;if(kind==="pair"&&supp.length>10)return;let sign=supp[0][1];supp=supp.map(([i,x])=>[i,x*sign]);pre=pre.map(([i,x])=>[i,x*sign]);let key=supp.map(x=>x.join(":")).join(",");if(seen.has(key))return;seen.add(key);pool.push({supp,pre,kind,id:pool.length})}
for(let v=0;v<n;v++)add(cols[v],[[v,1]],"single");
for(let v=0;v<n;v++)for(let u=v+1;u<n;u++)for(const s of [-1,1])add(cols[v].map((x,i)=>x+s*cols[u][i]),[[v,1],[u,s]],"pair");
const par=Array.from({length:m},(_,i)=>i),find=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i};
const mat=(f)=>Array.from({length:m},(_,i)=>Float64Array.from({length:m},(_,j)=>f(i,j)));
let Q=mat((i,j)=>Number(i===j)),T=mat((i,j)=>D[i].reduce((s,x,v)=>s+x*D[j][v],0));
const selected=[],trace=[],used=new Set;
function qvalue(M,supp){let z=0;for(const[i,a]of supp)for(const[j,b]of supp)z+=a*b*M[i][j];return z}
for(;;){let best=null,bscore=-Infinity,bden=0,bnum=0,valid=0;for(const c of pool){if(used.has(c.id))continue;let ds=c.supp.map(([i])=>find(i));if(new Set(ds).size!==ds.length)continue;valid++;let den=qvalue(Q,c.supp),num=qvalue(T,c.supp);assert(den>1e-8,"independence");let score=num/den;if(score>bscore+1e-12){best=c;bscore=score;bden=den;bnum=num}}
if(!best)break;
used.add(best.id);selected.push(best);const q=Array.from({length:m},(_,i)=>best.supp.reduce((s,[j,a])=>s+a*Q[i][j],0)),v=Array.from({length:m},(_,i)=>best.supp.reduce((s,[j,a])=>s+a*T[i][j],0));
for(let i=0;i<m;i++)for(let j=0;j<m;j++){Q[i][j]-=q[i]*q[j]/bden;T[i][j]-=(q[i]*v[j]+v[i]*q[j])/bden-q[i]*q[j]*bnum/(bden*bden)}
const root=find(best.supp[0][0]);for(const[i]of best.supp)par[find(i)]=root;
trace.push({id:best.id,score:bscore,valid,tail:T.reduce((s,row,i)=>s+row[i],0)});
}
let r=selected.length;
const B=Array.from({length:m},(_,i)=>selected.map(c=>c.supp.find(([j])=>j===i)?.[1]??0));
const G=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>BigInt(B.reduce((s,row)=>s+row[i]*row[j],0))));
let E=G.map((row,i)=>[...row,...Array.from({length:r},(_,j)=>BigInt(i===j))]),prev=1n;
for(let k=0;k<r;k++){let p=E[k][k];assert(p>0n,"positive pivot");let nk=E[k].slice();for(let i=0;i<r;i++)if(i!==k){let a=E[i][k];for(let j=0;j<2*r;j++)if(j!==k){let z=p*E[i][j]-a*nk[j];assert(z%prev===0n,"Bareiss div");E[i][j]=z/prev}E[i][k]=0n}prev=p}
const det=r?prev:1n,adj=E.map(row=>row.slice(r));
for(let i=0;i<r;i++)for(let j=0;j<r;j++)assert(G[i].reduce((s,x,k)=>s+x*adj[k][j],0n)===(i===j?det:0n),"exact adjugate");
const BtD=Array.from({length:r},(_,i)=>Array.from({length:n},(_,v)=>BigInt(B.reduce((s,row,j)=>s+row[i]*D[j][v],0))));
const AD=Array.from({length:r},(_,i)=>Array.from({length:n},(_,v)=>adj[i].reduce((s,x,j)=>s+x*BtD[j][v],0n)));
const R=D.map((row,i)=>row.map((x,v)=>det*BigInt(x)-B[i].reduce((s,y,j)=>s+BigInt(y)*AD[j][v],0n)));
const S=R.map(row=>row.reduce((s,x)=>s+x*x,0n)),tail=S.reduce((s,x)=>s+x,0n),ratio=(a,b)=>Number(a)/Number(b);
assert(Math.abs(ratio(tail,det*det)-(trace.at(-1)?.tail??3*m))<1e-5,"float/exact tail");
const resvals=S.map(x=>ratio(x,det*det)),momentBound=(s,p)=>{let c=2**(2*p-1)*(2*p-1)**(2*p-1)/(2*p)**(2*p),df=1;for(let j=1;j<=p;j++)df*=2*j-1;return c*df*(s/4)**p/2};
const momentChoice=resvals.map(s=>Array.from({length:8},(_,i)=>[i+1,momentBound(s,i+1)]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])[0]);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function frac(a,b){let g=gcd(a,b);return[a/g,b/g]}
let sumMoment=[0n,1n];for(let i=0;i<m;i++){let p=momentChoice[i][0],q=BigInt(2*p),df=1n;for(let j=1;j<=p;j++)df*=BigInt(2*j-1);let a=2n**(q-1n)*(q-1n)**(q-1n)*df*S[i]**BigInt(p),den=2n*q**q*(4n*det*det)**BigInt(p);sumMoment=frac(sumMoment[0]*den+a*sumMoment[1],sumMoment[1]*den)}
// Quadratic exact conditional expectation: choose sign minimizing cross term with prior sum.
let partial=Array(m).fill(0n),w=[];for(let v=0;v<n;v++){let cross=partial.reduce((s,x,i)=>s+x*R[i][v],0n),sgn=cross>0n?-1n:1n;w.push(sgn>0n?1:0);for(let i=0;i<m;i++)partial[i]+=sgn*R[i][v]}
let sq=partial.reduce((s,x)=>s+x*x,0n);assert(sq<=tail,"exact conditional expectation");
const k0=rows.map(rr=>rr.filter(([v,a])=>w[v]===a).length);
// Exact separable convex integer forest optimization. Domains [-K,K]; slacks unbounded, so no weaker than bounded optimum.
const K=Math.ceil(1.5*r*Math.sqrt(m)),L=2*K+1,anc=Array.from({length:r},(_,j)=>B.map((row,i)=>row[j]?[i,row[j]]:null).filter(Boolean)),radj=B.map(row=>row.map((x,j)=>x?[j,x]:null).filter(Boolean));
const Vmemo=new Map,Rmemo=new Map;
const dist=x=>x<1?1-x:x>2?x-2:0;
function conv(fs){let k=fs.length,base=fs.reduce((s,f)=>s+f[0],0),inc=[];for(let j=0;j<k;j++)for(let i=0;i<L-1;i++){let d=fs[j][i+1]-fs[j][i];if(i)assert(d>=fs[j][i]-fs[j][i-1],"discrete convex");inc.push([d,j,i])}inc.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);let arr=[base];for(const[a]of inc)arr.push(arr.at(-1)+a);return{arr,inc,lo:-K*k}}
function argmin(fn,end){let lo=0,hi=end;while(lo<hi){let j=(lo+hi)>>1;if(fn(j+1)>=fn(j))hi=j;else lo=j+1}return lo}
function rowmsg(i,p){let key=i+":"+p;if(Rmemo.has(key))return Rmemo.get(key);const kids=radj[i].filter(([j])=>j!==p),sign=B[i][p],fs=kids.map(([j,a])=>{let f=varmsg(j,i);return a===1?f:f.slice().reverse()}),co=conv(fs),arr=[],idx=[];
for(let t=-K;t<=K;t++){let fn=j=>co.arr[j]+dist(k0[i]+co.lo+j+sign*t),j=argmin(fn,co.arr.length-1);arr.push(fn(j));idx.push(j)}let rec={arr,idx,co,kids};Rmemo.set(key,rec);return rec}
function varmsg(j,p){let key=j+":"+p;if(Vmemo.has(key))return Vmemo.get(key);let arr=new Array(L).fill(0);for(const[i,a]of anc[j])if(i!==p){let f=rowmsg(i,j).arr;for(let t=0;t<L;t++)arr[t]+=f[t]}Vmemo.set(key,arr);return arr}
let tv=new Array(r).fill(null),visitedRows=new Set,total=0;
function backvar(j,p,t){assert(tv[j]===null,"forest variable visited");tv[j]=t;for(const[i]of anc[j])if(i!==p){assert(!visitedRows.has(i),"forest row visited");visitedRows.add(i);const {idx,co,kids}=rowmsg(i,j),steps=new Array(kids.length).fill(-K);for(let h=0;h<idx[t+K];h++)steps[co.inc[h][1]]++;for(let h=0;h<kids.length;h++)backvar(kids[h][0],i,kids[h][1]*steps[h])}}
for(let j=0;j<r;j++)if(tv[j]===null){let a=varmsg(j,-1),i=argmin(k=>a[k],a.length-1);total+=a[i];backvar(j,-1,i-K)}
for(let i=0;i<m;i++)if(!radj[i].length)total+=dist(k0[i]);let counts=k0.map((a,i)=>a+B[i].reduce((s,x,j)=>s+x*tv[j],0));assert(total===counts.reduce((s,x)=>s+dist(x),0),"exact forest backfill cost");
let z=w.slice();for(let j=0;j<r;j++)for(const[v,a]of selected[j].pre)z[v]+=a*tv[j];
assert(D.every((row,i)=>b[i]+row.reduce((s,x,v)=>s+x*z[v],0)===counts[i]),"actual integer preimage");
let out=z.map(x=>Number(x>=1)),comp=out.map(x=>1-x),h=[sat(out),sat(comp)];assert(h[0]+h[1]<=total,"physical clamp");
assert(16n*det*det*BigInt(Math.min(...h))<=tail,"Frobenius cert");
return{n,m,occ:{min:Math.min(...occ),max:Math.max(...occ)},majorityLoss:sat(majority),modPrime:P,modRank:rr,zeroNormals:zeros,classCollisions:summary(classGroups),rayCollisions:summary(rayGroups),pool:{singles:pool.filter(x=>x.kind==="single").length,pairs:pool.filter(x=>x.kind==="pair").length},rank:r,selected: selected.map(c=>({pre:c.pre,supp:c.supp,trace:trace[selected.indexOf(c)]})),exactTail:frac(tail,det*det).map(String),floatTail:ratio(tail,det*det),FrobeniusBound:ratio(tail,det*det)/16,momentCap:8,momentPChoice:momentChoice.reduce((a,[p])=>(a[p]=(a[p]??0)+1,a),{}),momentBound:sumMoment.map(String),momentApprox:momentChoice.reduce((s,x)=>s+x[1],0),quadraticCEmbReferenceLoss:sat(w),reference:w.join(""),exactResidual:frac(sq,4n*det*det).map(String),bankBound:K,integerBankOptimalSlack:total,integerT:tv,integerZ:z,clampLoss:h,word:(h[0]<=h[1]?out:comp).join(""),bestLoss:Math.min(...h),status:Math.min(...h)===0?"YES_exhibited":"verified_near_or_UNKNOWN",notes:"Floating greedy scores only; exact forest TU, exact adjugate, rational Frobenius, exact p<=8 bound for a separate moment CE method; actual run uses quadratic CE and exact discrete convex forest bank backfill."}
}

// Call test(JSON.parse(raw_text)); verify sha256(raw_text) and sha256(JSON.stringify(raw.rows)) against result manifest. Acquisition uses floating scores only; exact structural and arithmetic certificates follow. No target or external labels.