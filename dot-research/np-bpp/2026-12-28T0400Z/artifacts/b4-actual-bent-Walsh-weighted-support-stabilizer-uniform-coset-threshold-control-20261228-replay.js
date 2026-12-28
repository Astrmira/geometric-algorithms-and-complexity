// Two predeclared new actual cubic carriers k=4,q=5/8, all 16 span phases, complete threshold sweep.
const result = (()=>{
function pop(z){let n=0;while(z){z&=z-1n;n++}return n}
function par(z){return pop(z)&1}
function parity32(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return(0x6996>>>(x&15))&1}
function rank(a){let b=new Map;for(let v of a){while(v){let h=v.toString(2).length-1;if(b.has(h))v^=b.get(h);else{b.set(h,v);break}}}return b.size}
function gauss(n,eq){const rows=eq.map(([a,b])=>a|(BigInt(b)<<BigInt(n))),piv=[];let r=0;for(let j=0;j<n;j++){let k=r;while(k<rows.length&&!(rows[k]&(1n<<BigInt(j))))k++;if(k===rows.length)continue;[rows[r],rows[k]]=[rows[k],rows[r]];for(let i=0;i<rows.length;i++)if(i!==r&&(rows[i]&(1n<<BigInt(j))))rows[i]^=rows[r];piv.push(j);r++}
let lo=(1n<<BigInt(n))-1n;for(const z of rows)if(!(z&lo)&&(z>>BigInt(n)))return null;
const S=new Set(piv),free=[];for(let j=0;j<n;j++)if(!S.has(j))free.push(j);
let part=Array(n).fill(0),norm=Array(n).fill(0n);for(let i=0;i<r;i++)part[piv[i]]=Number(rows[i]>>BigInt(n));for(let k=0;k<free.length;k++){const j=free[k],u=1n<<BigInt(k);norm[j]=u;for(let i=0;i<r;i++)if(rows[i]&(1n<<BigInt(j)))norm[piv[i]]^=u}
for(const[a,b]of eq){let q=0,v=0n;for(let i=0;i<n;i++)if(a&(1n<<BigInt(i))){q^=part[i];v^=norm[i]}if(q!==b||v)throw Error("bad gauss")}return{d:free.length,part,norm}
}
function compile(B){const R=[],clouds=[],copies=Array.from({length:B.forms.length},()=>[]);let N=0;for(let k=0;k<3;k++)for(const r of B.rows){let a=[];for(const l of r){const v=N++;a.push(v);copies[l].push(v)}R.push(a)}const payload=R.length;
for(let l=0;l<copies.length;l++){const a=copies[l],s=a.length;for(let off=0;off<2;off++)for(let k=0;k<s;k+=3){let c=[a[(k+off)%s],a[(k+off+1)%s],a[(k+off+2)%s]],u=N++,v=N++;for(const z of c)R.push([z,u,v]);clouds.push({l,u,v,c})}}
if(N!==R.length||N!==21*B.rows.length)throw Error("compile");
return{N,R,copies,clouds,payload}
}
function parse(C){const{N,R}=C,deg=Array(N).fill(0),ids=new Set,pc=new Map;
for(let r=0;r<R.length;r++){const a=R[r];if(new Set(a).size!==3)throw Error("proper");const z=[...a].sort((a,b)=>a-b),key=z.join(",");if(ids.has(key))throw Error("duplicate");ids.add(key);for(const v of z)deg[v]++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=z[i]+","+z[j];if(!pc.has(k))pc.set(k,[]);pc.get(k).push(r)}}
if(deg.some(d=>d!==3))throw Error("not cubic");
const pair=new Set,usedRows=new Set,clouds=[],UF=Array.from({length:N},(_,i)=>i);function f(x){return UF[x]===x?x:UF[x]=f(UF[x])}function join(a,b){UF[f(b)]=f(a)}
for(const[k,rs]of pc)if(rs.length===3){const[u,v]=k.split(",").map(Number);if(pair.has(u)||pair.has(v))throw Error("shared cloud pair");pair.add(u);pair.add(v);const c=[];for(const r of rs){if(usedRows.has(r))throw Error("cloud row overlap");usedRows.add(r);const a=R[r].filter(z=>z!==u&&z!==v);if(a.length!==1)c.push(-1);else c.push(a[0])}if(new Set(c).size!==3||c.includes(-1))throw Error("cloud third");join(c[0],c[1]);join(c[0],c[2]);clouds.push({u,v,c})}
if(clouds.some(o=>o.c.some(v=>pair.has(v))))throw Error("cloud clone is pair");
const roots=new Map,cls=Array(N).fill(-1),copies=[];for(let v=0;v<N;v++)if(!pair.has(v)){const r=f(v);if(!roots.has(r)){roots.set(r,roots.size);copies.push([])}const j=roots.get(r);cls[v]=j;copies[j].push(v)}
const S=new Map,payloadCount=Array(N).fill(0),cloudCount=Array(N).fill(0);
for(const cl of clouds){cl.l=cls[cl.c[0]];if(cl.c.some(v=>cls[v]!==cl.l))throw Error("not unified");for(const v of cl.c)cloudCount[v]++}
for(let i=0;i<R.length;i++)if(!usedRows.has(i)){const r=R[i];if(r.some(v=>pair.has(v)))throw Error("pair payload");for(const v of r)payloadCount[v]++;const a=r.map(v=>cls[v]).sort((a,b)=>a-b);if(new Set(a).size!==3)throw Error("logical proper");let k=a.join(",");if(!S.has(k))S.set(k,{a,count:0});S.get(k).count++}
for(let v=0;v<N;v++)if(!pair.has(v)&&(payloadCount[v]!==1||cloudCount[v]!==2))throw Error("clone degree");
let rows=[],d=Array(copies.length).fill(0);for(const o of S.values()){if(o.count!==3)throw Error("payload multiplicity");rows.push(o.a);for(const v of o.a)d[v]++}
for(let i=0;i<copies.length;i++)if(copies[i].length!==3*d[i]||clouds.filter(c=>c.l===i).length!==2*d[i])throw Error("actual degree counts");
if(N!==21*rows.length)throw Error("parsed N");
const n=copies.length,links=Array.from({length:n},()=>new Set);for(const[a,b,c]of rows){links[a].add(b);links[a].add(c);links[b].add(a);links[b].add(c);links[c].add(a);links[c].add(b)}
let seen=new Set([0]),todo=[0];for(let i=0;i<todo.length;i++)for(const u of links[todo[i]])if(!seen.has(u)){seen.add(u);todo.push(u)}if(seen.size!==n)throw Error("disconnected source");
let motifs=[];for(let p=0;p<n;p++){const E=new Set,vs=new Set;for(const r of rows)if(r.includes(p)){const a=r.filter(x=>x!==p);a.sort((a,b)=>a-b);E.add(a.join(","));vs.add(a[0]);vs.add(a[1])}let a=[...vs].sort((a,b)=>a-b);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(E.has(a[i]+","+a[j]))for(let k=j+1;k<a.length;k++)if(E.has(a[i]+","+a[k])&&E.has(a[j]+","+a[k]))motifs.push([p,a[i],a[j],a[k]])}
if(motifs.length!==1)throw Error("force motif count "+motifs.length);
const force=motifs[0],eq=rows.map(r=>[r.reduce((s,v)=>s^(1n<<BigInt(v)),0n),1]);for(let i=0;i<4;i++)eq.push([1n<<BigInt(force[i]),i===0?1:0]);const chart=gauss(n,eq);if(!chart)throw Error("force infeasible");
return{rows,d,copies,clouds,cls,n,force,chart}
}
function weighted(part,norm,deg,dim){let C=0,G=new Map;for(let i=0;i<norm.length;i++){const l=norm[i];if(!l){C+=deg[i]*part[i];continue}if(!G.has(l))G.set(l,[0,0]);G.get(l)[part[i]]+=deg[i]}
const A=new Map;let zeroGroups=0;
for(const[l,a]of G){C+=Math.min(...a);if(a[0]===a[1]){zeroGroups++;continue}const b=a[1]>a[0]?1:0,w=Math.abs(a[0]-a[1]);A.set(l|(BigInt(b)<<BigInt(dim)),w)}
return{C,A,zeroGroups}
}

function compile(B){const R=[],clouds=[],copies=Array.from({length:B.forms.length},()=>[]);let N=0;for(let k=0;k<3;k++)for(const r of B.rows){let a=[];for(const l of r){const v=N++;a.push(v);copies[l].push(v)}R.push(a)}const payload=R.length;
for(let l=0;l<copies.length;l++){const a=copies[l],s=a.length;for(let off=0;off<2;off++)for(let k=0;k<s;k+=3){let c=[a[(k+off)%s],a[(k+off+1)%s],a[(k+off+2)%s]],u=N++,v=N++;for(const z of c)R.push([z,u,v]);clouds.push({l,u,v,c})}}
if(N!==R.length||N!==21*B.rows.length)throw Error("compile");
return{N,R,copies,clouds,payload}
}
function parse(C){const{N,R}=C,deg=Array(N).fill(0),ids=new Set,pc=new Map;
for(let r=0;r<R.length;r++){const a=R[r];if(new Set(a).size!==3)throw Error("proper");const z=[...a].sort((a,b)=>a-b),key=z.join(",");if(ids.has(key))throw Error("duplicate");ids.add(key);for(const v of z)deg[v]++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=z[i]+","+z[j];if(!pc.has(k))pc.set(k,[]);pc.get(k).push(r)}}
if(deg.some(d=>d!==3))throw Error("not cubic");
const pair=new Set,usedRows=new Set,clouds=[],UF=Array.from({length:N},(_,i)=>i);function f(x){return UF[x]===x?x:UF[x]=f(UF[x])}function join(a,b){UF[f(b)]=f(a)}
for(const[k,rs]of pc)if(rs.length===3){const[u,v]=k.split(",").map(Number);if(pair.has(u)||pair.has(v))throw Error("shared cloud pair");pair.add(u);pair.add(v);const c=[];for(const r of rs){if(usedRows.has(r))throw Error("cloud row overlap");usedRows.add(r);const a=R[r].filter(z=>z!==u&&z!==v);if(a.length!==1)c.push(-1);else c.push(a[0])}if(new Set(c).size!==3||c.includes(-1))throw Error("cloud third");join(c[0],c[1]);join(c[0],c[2]);clouds.push({u,v,c})}
if(clouds.some(o=>o.c.some(v=>pair.has(v))))throw Error("cloud clone is pair");
const roots=new Map,cls=Array(N).fill(-1),copies=[];for(let v=0;v<N;v++)if(!pair.has(v)){const r=f(v);if(!roots.has(r)){roots.set(r,roots.size);copies.push([])}const j=roots.get(r);cls[v]=j;copies[j].push(v)}
const S=new Map,payloadCount=Array(N).fill(0),cloudCount=Array(N).fill(0);
for(const cl of clouds){cl.l=cls[cl.c[0]];if(cl.c.some(v=>cls[v]!==cl.l))throw Error("not unified");for(const v of cl.c)cloudCount[v]++}
for(let i=0;i<R.length;i++)if(!usedRows.has(i)){const r=R[i];if(r.some(v=>pair.has(v)))throw Error("pair payload");for(const v of r)payloadCount[v]++;const a=r.map(v=>cls[v]).sort((a,b)=>a-b);if(new Set(a).size!==3)throw Error("logical proper");let k=a.join(",");if(!S.has(k))S.set(k,{a,count:0});S.get(k).count++}
for(let v=0;v<N;v++)if(!pair.has(v)&&(payloadCount[v]!==1||cloudCount[v]!==2))throw Error("clone degree");
let rows=[],d=Array(copies.length).fill(0);for(const o of S.values()){if(o.count!==3)throw Error("payload multiplicity");rows.push(o.a);for(const v of o.a)d[v]++}
for(let i=0;i<copies.length;i++)if(copies[i].length!==3*d[i]||clouds.filter(c=>c.l===i).length!==2*d[i])throw Error("actual degree counts");
if(N!==21*rows.length)throw Error("parsed N");
const n=copies.length,links=Array.from({length:n},()=>new Set);for(const[a,b,c]of rows){links[a].add(b);links[a].add(c);links[b].add(a);links[b].add(c);links[c].add(a);links[c].add(b)}
let seen=new Set([0]),todo=[0];for(let i=0;i<todo.length;i++)for(const u of links[todo[i]])if(!seen.has(u)){seen.add(u);todo.push(u)}if(seen.size!==n)throw Error("disconnected source");
let motifs=[];for(let p=0;p<n;p++){const E=new Set,vs=new Set;for(const r of rows)if(r.includes(p)){const a=r.filter(x=>x!==p);a.sort((a,b)=>a-b);E.add(a.join(","));vs.add(a[0]);vs.add(a[1])}let a=[...vs].sort((a,b)=>a-b);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(E.has(a[i]+","+a[j]))for(let k=j+1;k<a.length;k++)if(E.has(a[i]+","+a[k])&&E.has(a[j]+","+a[k]))motifs.push([p,a[i],a[j],a[k]])}
if(motifs.length!==1)throw Error("force motif count "+motifs.length);
const force=motifs[0],eq=rows.map(r=>[r.reduce((s,v)=>s^(1n<<BigInt(v)),0n),1]);for(let i=0;i<4;i++)eq.push([1n<<BigInt(force[i]),i===0?1:0]);const chart=gauss(n,eq);if(!chart)throw Error("force infeasible");
return{rows,d,copies,clouds,cls,n,force,chart}
}
function weighted(part,norm,deg,dim){let C=0,G=new Map;for(let i=0;i<norm.length;i++){const l=norm[i];if(!l){C+=deg[i]*part[i];continue}if(!G.has(l))G.set(l,[0,0]);G.get(l)[part[i]]+=deg[i]}
const A=new Map;let zeroGroups=0;
for(const[l,a]of G){C+=Math.min(...a);if(a[0]===a[1]){zeroGroups++;continue}const b=a[1]>a[0]?1:0,w=Math.abs(a[0]-a[1]);A.set(l|(BigInt(b)<<BigInt(dim)),w)}
return{C,A,zeroGroups}
}

function source(q,L){let rows=[],forms=[],offs=[],labels=[];
function mat(f,o){let k=forms.length;forms.push(f);offs.push(o);return k}
const force=[mat(0n,1),mat(0n,0),mat(0n,0),mat(0n,0)],[P,F,G,H]=force;
rows.push([P,F,G],[P,G,H],[P,H,F]);
function pair(f,o=1,withComp=true){const a=mat(f,o),b=mat(f,1-o),l={a,b,f,o};if(withComp)rows.push([a,b,F]);return l}
const masters=[],cross=[];
for(let i=0;i<q;i++){const a=1n<<BigInt(2*i),b=a<<1n;masters.push([pair(a),pair(b),pair(a^b)])}
for(let i=0;i<q;i++)for(let k=0;k<L;k++){const A=masters[i].map(l=>pair(l.f,l.o,false));for(let j=0;j<3;j++){rows.push([A[j].a,masters[i][j].b,F],[A[j].b,masters[i][j].a,F])}rows.push(A.map(l=>l.a))}
for(let i=0;i<q;i++){let j=(i+1)%q;for(let c=0;c<3;c++){const a=masters[i][c],b=masters[j][c],s=pair(a.f^b.f,1^a.o^b.o);rows.push([a.a,b.a,s.a]);cross.push({i,j,c,s})}}
if(rows.length!==(7*L+9)*q+3)throw Error("row count");
for(const r of rows)if(r.reduce((s,i)=>s^forms[i],0n)!==0n||r.reduce((s,i)=>s^offs[i],0)!==1)throw Error("not odd homogeneous");
return{q,L,rows,forms,offs,masters,cross,d:2*q}
}
function makeWeighted(part,norm,deg,dim){let C=0,G=new Map;for(let i=0;i<norm.length;i++){const l=norm[i];if(!l){C+=deg[i]*part[i];continue}if(!G.has(l))G.set(l,{v:[0,0],rep:i});let o=G.get(l);o.v[part[i]]+=deg[i];o.rep=Math.min(o.rep,i)}
const labels=[];for(const[l,o]of G){C+=Math.min(...o.v);if(o.v[0]===o.v[1])continue;const b=o.v[1]>o.v[0]?1:0,w=Math.abs(o.v[0]-o.v[1]);labels.push({l,b,w,rep:o.rep})}return{C,labels}
}
function linearParts(L){const B=[],bt=new Map,UF=[];
function f(i){while(UF[i]!==i){UF[i]=UF[UF[i]];i=UF[i]}return i}function join(a,b){UF[f(a)]=f(b)}
function reduce(v){let m=0n;while(v){const h=v.toString(2).length-1,o=bt.get(h);if(!o)break;v^=o.v;m^=o.m}return{v,m}}
for(const l of L){let{v,m}=reduce(l);if(v){const k=B.length,h=v.toString(2).length-1;B.push(l);UF.push(k);bt.set(h,{v,m:m^(1n<<BigInt(k))})}else{let k=-1;for(let i=0;i<B.length;i++)if(m&(1n<<BigInt(i))){if(k<0)k=i;else join(k,i)}}}
let C=new Map;for(let i=0;i<B.length;i++){let r=f(i);if(!C.has(r))C.set(r,{inds:[],labels:[]});C.get(r).inds.push(i)}
return{B,reduce,owner:f,parts:C}
}
function tieLess(a,b){for(let i=0;i<Math.min(a.length,b.length);i++){if(a[i]!==b[i])return a[i]<b[i]}return a.length<b.length}
function threshold(labels,dim,t,cap){const H=labels.filter(o=>o.w>=t),P=linearParts(H.map(o=>o.l)),ranks=[...P.parts.values()].map(c=>c.inds.length),max=Math.max(0,...ranks);
if(max>cap)return{threshold:t,accepted:false,heavy:H.length,rank:P.B.length,ranks:ranks.sort((a,b)=>b-a),max};
let delta=0,keep=0;
for(const o of labels){const{v,m}=P.reduce(o.l);if(v){delta+=o.w;continue}let owner=new Set;for(let i=0;i<P.B.length;i++)if(m&(1n<<BigInt(i)))owner.add(P.owner(i));if(owner.size!==1){delta+=o.w;continue}
P.parts.get([...owner][0]).labels.push({...o,m});keep++}
let eq=[],local=0;
for(const c of P.parts.values()){const k=c.inds.length;
let bestCost=Infinity,bestMask=0,bestIDs=null;
for(let j=0;j<(1<<k);j++){let gm=0n;for(let i=0;i<k;i++)if(j>>i&1)gm|=1n<<BigInt(c.inds[i]);let val=0,ids=[];for(const o of c.labels)if(par(o.m&gm)^o.b){val+=o.w;ids.push(o.rep)}
ids.sort((a,b)=>a-b);if(val<bestCost||(val===bestCost&&tieLess(ids,bestIDs))){bestCost=val;bestMask=j;bestIDs=ids}}
local+=bestCost;for(let i=0;i<k;i++)eq.push([P.B[c.inds[i]],bestMask>>i&1])
}
const ext=gauss(dim,eq);if(!ext)throw Error("direct sum extension impossible");const z=ext.part.reduce((a,b,i)=>b?a|(1n<<BigInt(i)):a,0n);let full=labels.reduce((a,o)=>a+((par(o.l&z)^o.b)?o.w:0),0);
if(full<local||full>local+delta)throw Error("weighted additive");
return{threshold:t,accepted:true,heavy:H.length,rank:P.B.length,ranks:ranks.sort((a,b)=>b-a),max,retained:keep,discarded:labels.length-keep,delta,local,full,z}
}
function materialize(P,D,x){const word=Array(P.N).fill(-1);for(let i=0;i<D.copies.length;i++)for(const v of D.copies[i])word[v]=x[i];for(const c of D.clouds){word[c.u]=1-x[c.l];word[c.v]=0}if(word.some(a=>a<0))throw Error("missing physical");return word}
function hist(P,x){let h=[0,0,0,0];for(const r of P.R)h[r.reduce((a,i)=>a+x[i],0)]++;return{hist:h,W:x.reduce((a,b)=>a+b,0),Q:h[0]+h[2]+h[3],D:h[0]+h[2]}}

function bent(u,k){let b=0;for(let i=0;i<k;i+=2)b^=(u>>i&1)*(u>>(i+1)&1);return b?-1:1}
function source(k,q){const n=1<<k,rows=[],forms=[],offs=[];
function mat(f,o){const k=forms.length;forms.push(f);offs.push(o);return k}
const P=mat(0n,1),F=mat(0n,0),G=mat(0n,0),H=mat(0n,0);rows.push([P,F,G],[P,G,H],[P,H,F]);
function pair(f){const a=mat(f,0),b=mat(f,1);rows.push([a,b,F]);return{a,b,f}}
const U=[null];for(let i=1;i<n;i++)U.push(pair(BigInt(i)));
for(let i=1;i<n;i++)if(i&(i-1)){const u=i&-i,v=i^u;rows.push([U[u].a,U[v].a,U[i].b])}
const Q=Array.from({length:q},(_,i)=>pair(1n<<BigInt(k+i))),shift=[],cross=[];
for(let j=0;j<q;j++){let a=[Q[j]];for(let u=1;u<n;u++){const l=pair(Q[j].f^BigInt(u));a.push(l);rows.push([Q[j].a,U[u].a,l.b])}shift.push(a)}
for(let i=0;i<q;i++){const j=(i+1)%q,a=[];for(let u=0;u<n;u++){const s=pair(Q[i].f^Q[j].f^BigInt(u));a.push(s);if(bent(u,k)===-1)rows.push([Q[i].a,shift[j][u].a,s.b]);else rows.push([s.a,Q[i].a,shift[j][u].b])}cross.push(a)}
if(rows.length!==(4*q+2)*n-q-k+1)throw Error("logical count");
for(const r of rows)if(new Set(r).size!==3||r.reduce((a,i)=>a^forms[i],0n)||r.reduce((a,i)=>a+offs[i],0)!==1)throw Error("logical exact target");
return{k,q,n,rows,forms,offs,U,Q,shift,cross,d:k+q}
}
function restrict(ch,eq){const a=gauss(ch.d,eq);if(!a)return null;let part=ch.part.slice(),norm=Array(ch.norm.length).fill(0n);for(let i=0;i<norm.length;i++)for(let j=0;j<ch.d;j++)if(ch.norm[i]&(1n<<BigInt(j))){part[i]^=a.part[j];norm[i]^=a.norm[j]}return{part,norm,d:a.d}}
function stab(T){const S=new Set(T),r=T[0],all=[],B=[];
for(const e0 of T){const e=r^e0;if(T.every(a=>S.has(a^e))){all.push(e);if(rank([...B,e])>B.length)B.push(e)}}
if(all.length!==2**B.length)throw Error("not subspace");return{all,B}}
function run(k,q){const S=source(k,q),P=compile(S),D=parse(P),ch=D.chart,M=D.rows.length,n=S.n;
if(ch.d!==k+q)throw Error("chart");const w=makeWeighted(ch.part,ch.norm,D.d,ch.d),budget=M-w.C,gid=S.forms.map((_,i)=>D.cls[P.copies[i][0]]);
const T=w.labels.filter(o=>o.w===1).map(o=>o.l),u=stab(T);if(T.length!==q*n||u.all.length!==n||u.B.length!==k)throw Error("stab");
const known=Array.from({length:k},(_,i)=>ch.norm[gid[S.U[1<<i].a]]);
if(rank([...known,...u.B])!==k)throw Error("wrong control span");
const all=linearParts(w.labels.map(x=>x.l));if(all.parts.size!==1||all.B.length!==k+q)throw Error("not connected");
const sweep=[...new Set(w.labels.map(o=>o.w))].sort((a,b)=>a-b).map(t=>threshold(w.labels,ch.d,t,1)).map(o=>{const{z,...a}=o;return a});
let unpinnedDeltaMin=Infinity;for(const h of sweep)if(h.accepted)unpinnedDeltaMin=Math.min(unpinnedDeltaMin,h.delta);if(unpinnedDeltaMin<q*n||!Number.isFinite(unpinnedDeltaMin))throw Error("prepin strict");
let stats=[],best=null;
for(let b=0;b<n;b++){const nch=restrict(ch,u.B.map((x,i)=>[x,b>>i&1]));if(!nch||nch.d!==q)throw Error("branch");
let lam=0;for(let i=0;i<k;i++){const j=gid[S.U[1<<i].a];if(nch.norm[j])throw Error("not pinned");lam|=nch.part[j]<<i}
const wb=makeWeighted(nch.part,nch.norm,D.d,nch.d),W=new Map(wb.labels.map(o=>[o.l,o]));let C=0;for(let t=0;t<n;t++)C+=bent(t,k)*((parity32(t&lam))?-1:1);
if(Math.abs(C)!==Math.sqrt(n)||W.size!==2*q)throw Error("Walsh flat");
const loc=n+n*(lam!==0?1:0)-C;
for(let i=0;i<q;i++){const id=gid[S.Q[i].a],o=W.get(nch.norm[id]);if(!o||o.w!==loc||o.b!==nch.part[id])throw Error("local aggregate");
const j=(i+1)%q,kid=gid[S.Q[j].a],c0=gid[S.cross[i][0].a],w2=W.get(nch.norm[c0]),pref=nch.part[id]^nch.part[kid]^(C<0?1:0);if(!w2||w2.w!==Math.sqrt(n)||w2.b!==pref)throw Error("cross aggregate");
for(const s of S.cross[i])if(nch.norm[gid[s.a]]!==nch.norm[c0])throw Error("coset did not collapse")}
const sw=[...new Set(wb.labels.map(o=>o.w))].sort((a,b)=>a-b).map(t=>threshold(wb.labels,nch.d,t,1));
let opt=null;for(const t of sw)if(t.accepted&&(!opt||t.full<opt.full))opt=t;if(!opt||opt.delta!==q*Math.sqrt(n)||opt.max!==1)throw Error("postpin delta");
const logical=nch.norm.map((l,i)=>nch.part[i]^par(l&opt.z));const word=materialize(P,D,logical),pre=hist(P,word),value=logical.reduce((a,x,i)=>a+x*D.d[i],0);
if(pre.D||pre.W!==6*M+value||value!==wb.C+opt.full)throw Error("physical weighted response");
const legal=word.slice(),rm=pre.W-P.N/3;if(rm<0||!Number.isInteger(rm))throw Error("trim");let rem=rm;for(let i=0;i<legal.length&&rem;i++)if(legal[i]){legal[i]=0;rem--}if(rem)throw Error("trim fail");const post=hist(P,legal);if(post.W!==P.N/3||post.D>3*rm)throw Error("illegal");
let o={branch:b,actualControl:lam,walsh:C,localWeight:loc,crossWeight:Math.sqrt(n),delta:opt.delta,threshold:opt.threshold,localLower:wb.C+opt.local,logicalCost:value,rawOdd:pre,legal:post,removed:rm};
stats.push(o);if(!best||o.legal.D<best.legal.D)best=o;
}
if(new Set(stats.map(s=>s.actualControl)).size!==n||best.legal.D!==0)throw Error("phase incomplete or failed exact");
let exact=Array(P.N).fill(-1);for(let i=0;i<P.copies.length;i++)for(const v of P.copies[i])exact[v]=S.offs[i];for(const c of P.clouds){exact[c.u]=1-S.offs[c.l];exact[c.v]=0}const ex=hist(P,exact);if(ex.Q||ex.W!==P.N/3)throw Error("reference target");
let histWalsh={};for(const x of stats)histWalsh[x.walsh]=(histWalsh[x.walsh]??0)+1;
return{k,q,n,N:P.N,logicalRows:M,logicalLabels:D.n,chartRank:ch.d,actualWeightOneLabels:T.length,stabilizerCount:u.all.length,globalComponents:all.parts.size,initialWeightClasses:[...new Set(w.labels.map(o=>o.w))].sort((a,b)=>a-b),unpinnedSweep:sweep,unpinnedMinDelta:unpinnedDeltaMin,trueBudget:budget,walshHistogram:histWalsh,maxDelta:Math.max(...stats.map(s=>s.delta)),minDelta:Math.min(...stats.map(s=>s.delta)),branches:stats,best,independentExact:ex}
}
return [run(4,5),run(4,8)]
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
