// Pure actual raw physical controls: shared-pair parser, force motif, exact signed degree/circuit certificate.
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
function source(m,q){let rows=[],forms=[],offs=[],labels=[],gens=0;
function varbit(){return 1n<<BigInt(gens++)}
function mat(f,o){let k=forms.length;forms.push(f);offs.push(o);return k}
const P=mat(0n,1),F=mat(0n,0),G=mat(0n,0),H=mat(0n,0);rows.push([P,F,G],[P,G,H],[P,H,F]);
function label(form,role){const a=mat(form,0),b=mat(form,1),l={form,a,b,role};labels.push(l);rows.push([a,b,F]);return l}
const A=Array.from({length:q},()=>label(varbit(),"A")),shared=Array.from({length:q-1},()=>label(varbit(),"B")),branches=[],Bs=[...shared],byB=new Map;
for(let j=0;j<q;j++){const bs=[];if(j>0)bs.push(shared[j-1]);if(j<q-1)bs.push(shared[j]);while(bs.length<m){const b=label(varbit(),"B");bs.push(b);Bs.push(b)}
for(const b of bs){const c=label(varbit(),"C"),p=label(b.form^c.form,"Pbal"),d=label(A[j].form^p.form,"D");rows.push([b.a,c.a,p.b],[A[j].a,d.a,p.b],[A[j].a,p.a,d.b],[d.a,p.a,A[j].b]);const o={a:A[j],b,c,p,d};branches.push(o);if(!byB.has(b))byB.set(b,[]);byB.get(b).push(o)}}
const negative=[];for(let j=0;j<m;j++){const u=label(varbit(),"Nu"),v=label(varbit(),"Nv"),w=label(u.form^v.form,"Nw");rows.push([u.a,v.a,w.b]);negative.push({u,v,w})}
if(rows.length!==8*m*q+4*m+4||gens!==2*m*q+2*m+1)throw Error("source counts");
for(const r of rows){if(new Set(r).size!==3||r.reduce((s,i)=>s+offs[i],0)!==1||r.reduce((s,i)=>s^forms[i],0n)!==0n)throw Error("source target or parity")}
const deg=Array(forms.length).fill(0);for(const r of rows)for(const i of r)deg[i]++;
return{m,q,rows,forms,offs,d:gens,labels,A,Bs,branches,byB,negative,deg}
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
function pairLower(a,A){let z=A.get(a);for(const[b,w]of A){const c=a^b;if(b<c&&A.has(c)&&b!==a&&c!==a)z+=Math.min(w,A.get(c))}return z}
function tripleBank(a,A){const labels=[...A.keys()].filter(x=>x!==a).sort((a,b)=>a<b?-1:a>b?1:0),id=new Map(labels.map((x,i)=>[x,i])),w=labels.map(x=>A.get(x));let sum=0,R=[];
for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){const k=id.get(a^labels[i]^labels[j]);if(k===undefined||k<=j||!w[i]||!w[j]||!w[k])continue;const t=Math.min(w[i],w[j],w[k]);w[i]-=t;w[j]-=t;w[k]-=t;sum+=t;R.push({labels:[labels[i],labels[j],labels[k]],t})}
return{lower:A.get(a)+sum,bank:R}
}
function restrict(chart,eq){const r=gauss(chart.d,eq);if(!r)return null;let part=chart.part.slice(),norm=Array(chart.norm.length).fill(0n);for(let i=0;i<norm.length;i++)for(let j=0;j<chart.d;j++)if(chart.norm[i]&(1n<<BigInt(j))){part[i]^=r.part[j];norm[i]^=r.norm[j]}return{part,norm,d:r.d}}
function comps(W,dim){let lower=(1n<<BigInt(dim))-1n,basis=[],bt=new Map,reps=[],UF=[];
function f(i){while(UF[i]!==i){UF[i]=UF[UF[i]];i=UF[i]}return i}function join(a,b){UF[f(a)]=f(b)}
for(const[a,w]of W){let v=a&lower,m=0n;if(!v)throw Error("constant in weighted");while(v){let h=v.toString(2).length-1,o=bt.get(h);if(o){v^=o.v;m^=o.m}else{const k=basis.length;basis.push(a&lower);UF.push(k);bt.set(h,{v,m:m^(1n<<BigInt(k))});m=1n<<BigInt(k);break}}
let k=-1;for(let i=0;i<basis.length;i++)if(m&(1n<<BigInt(i))){if(k<0)k=i;else join(k,i)}reps.push({a,w,m,k})}
const C=new Map;for(let i=0;i<basis.length;i++){let r=f(i);if(!C.has(r))C.set(r,{inds:[],rows:[]});C.get(r).inds.push(i)}for(const o of reps)C.get(f(o.k)).rows.push(o);
return{basis,components:[...C.values()]}
}
function opt(W,dim){let C=comps(W,dim),eq=[],value=0;
for(const c of C.components){let k=c.inds.length;if(k>12)throw Error("component cap");let best=Infinity,bt=0;
for(let t=0;t<(1<<k);t++){let z=0n;for(let i=0;i<k;i++)if(t>>i&1)z|=1n<<BigInt(c.inds[i]);let E=0;for(const o of c.rows)if(par(o.m&z)^Number(o.a>>BigInt(dim)))E+=o.w;if(E<best){best=E;bt=t}}
value+=best;for(let i=0;i<k;i++)eq.push([C.basis[c.inds[i]],bt>>i&1])}
const a=gauss(dim,eq);if(!a)throw Error("basis eval");return{value,z:a.part,rank:C.basis.length,componentRank:C.components.map(c=>c.inds.length)}
}
function run(m,q,brute){const B=source(m,q),P=compile(B),D=parse(P),ch=D.chart,M=D.rows.length;
if(ch.d!==B.d)throw Error("raw chart dimension");
const w=weighted(ch.part,ch.norm,D.d,ch.d),budget=M-w.C;if(budget!==m)throw Error("budget "+budget);
const gid=B.forms.map((_,i)=>D.cls[P.copies[i][0]]);
const expected=new Map,colors=Array.from({length:m},()=>[]),labelVector=new Map;
function get(l,pref,want){const v=gid[l.a],u=ch.norm[v]|(BigInt(ch.part[v]^pref)<<BigInt(ch.d));if(w.A.get(u)!==want||expected.has(u))throw Error("label mismatch");expected.set(u,want);labelVector.set(l,u);return u}
for(const a of B.A){let t=get(a,0,m);for(const c of colors)c.push(t)}
for(const b of B.Bs){let a=B.byB.get(b),u=get(b,0,a.length);for(let j=0;j<a.length;j++){colors[j].push(u);let o=a[j],c=get(o.c,0,1),d=get(o.d,0,1);colors[2].push(c);colors[j].push(d);const v=gid[o.p.a],l=ch.norm[v],a0=l,a1=l|(1n<<BigInt(ch.d));if(w.A.has(a0)||w.A.has(a1))throw Error("intermediate not balanced")}}
for(const o of B.negative){colors[0].push(get(o.u,0,1));colors[1].push(get(o.v,0,1));colors[2].push(get(o.w,1,1))}
if(expected.size!==w.A.size||colors.some(c=>rank(c)!==c.length))throw Error("density color certificate");const mass=colors.flat().reduce((a,v)=>{a.set(v,(a.get(v)??0)+1);return a},new Map);for(const[a,z]of w.A)if(mass.get(a)!==z)throw Error("density counted wrong");
const central=B.A.map(a=>labelVector.get(a)),pre=comps(w.A,ch.d),eq=[],pinCount=0,stats={};
let bankSizes={},allPins=[];
for(const[a,z]of w.A){const R=tripleBank(a,w.A);if(R.lower>budget){eq.push([a&((1n<<BigInt(ch.d))-1n),Number(a>>BigInt(ch.d))]);allPins.push(a)}if(central.includes(a)){if(pairLower(a,w.A)!==m||R.lower!==2*m||R.bank.length!==m)throw Error("strict carrier fail");bankSizes[R.bank.length]=(bankSizes[R.bank.length]??0)+1}}
if(central.some(a=>!allPins.includes(a)))throw Error("central not pinned");
const nch=restrict(ch,eq);if(!nch)throw Error("pin conflict");const nw=weighted(nch.part,nch.norm,D.d,nch.d);if(M-nw.C!==m)throw Error("unexpected reduced budget");const o=opt(nw.A,nch.d),z=o.z.reduce((a,b,i)=>b?a|(1n<<BigInt(i)):a,0n),logical=nch.norm.map((l,i)=>nch.part[i]^par(l&z));
const val=logical.reduce((s,b,i)=>s+b*D.d[i],0);if(val!==nw.C+o.value||val!==M||D.rows.some(r=>r.reduce((s,i)=>s+logical[i],0)!==1))throw Error("not exact logical");
let x=Array(P.N).fill(-1);for(let i=0;i<D.copies.length;i++)for(const v of D.copies[i])x[v]=logical[i];for(const c of D.clouds){x[c.u]=1-logical[c.l];x[c.v]=0}if(x.some(a=>a<0)||P.R.some(r=>r.reduce((s,i)=>s+x[i],0)!==1)||x.reduce((a,b)=>a+b,0)!==P.N/3)throw Error("bad physical word");
let oracle={mode:"exact physical all-row sum lower N/3, checked word"};
if(brute){let best=Infinity;const fs=B.forms.map(Number);for(let z=0;z<(1<<B.d);z++){let s=0;for(let k=0;k<fs.length;k++)s+=B.deg[k]*(B.offs[k]^parity32(fs[k]&z));best=Math.min(best,s)}if(best!==M)throw Error("independent source mismatch");oracle={mode:"full generator logical enumeration",size:1<<B.d,best}}
return{m,q,N:P.N,logicalRows:M,logicalLabels:D.n,chartRank:ch.d,forceMotifs:1,weightedSupport:w.A.size,balancedGroups:w.zeroGroups,budget,C:w.C,augmentedRank:rank([...w.A.keys()]),independentColorRanks:colors.map(c=>rank(c)),centralPins:central.length,allPins:allPins.length,centralPairBounds:[...new Set(central.map(a=>pairLower(a,w.A)))],centralTripleLowerBounds:[...new Set(central.map(a=>tripleBank(a,w.A).lower))],bankSizes,preComponentRanks:pre.components.map(c=>c.inds.length).sort((a,b)=>b-a),postChartRank:nch.d,postWeightedRank:o.rank,postComponentRanks:o.componentRank.sort((a,b)=>b-a),actualWeight:x.reduce((a,b)=>a+b,0),actualQ:0,oracle}
}
return [run(3,1,true),run(3,2,true),run(4,1,true),run(3,4,false)]
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
