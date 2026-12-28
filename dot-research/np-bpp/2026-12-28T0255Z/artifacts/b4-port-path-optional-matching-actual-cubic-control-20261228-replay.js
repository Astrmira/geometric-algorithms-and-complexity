// Fresh analytic actual cubic fixtures; raw charts computed mechanically.
// Finite exact required-cover matching enumerator is comparison/control, not polynomial blossom benchmark.
const result = (()=>{
const INF=Infinity;
function pop(v){let a=0;while(v){v&=v-1n;a++}return a}
function parity(v){return pop(v)&1}
function rank(es){const b=new Map;for(let z of es){while(z){const h=z.toString(2).length-1;if(b.has(h))z^=b.get(h);else{b.set(h,z);break}}}return b.size}
function makeK(r){const forms=[1n,2n,4n],rows=[];for(let j=0;j<r;j++){const b=1n<<BigInt(3+2*j),c=b<<1n,ls=[b,c,b^c],base=forms.length;forms.push(...ls);rows.push([base,base+1,base+2]);for(let i=0;i<3;i++){forms.push(forms[i]^ls[i]);rows.push([i,base+i,forms.length-1])}}return{forms,rows,d:3+2*r,name:"K3,"+r}}
function makeGraph(n,edges,name){const forms=Array.from({length:n},(_,i)=>1n<<BigInt(i)),rows=[];for(const[u,v]of edges){forms.push(forms[u]^forms[v]);rows.push([u,v,forms.length-1])}return{forms,rows,d:n,name}}
function compile(B){const R=[],clouds=[],copies=Array.from({length:B.forms.length},()=>[]),byForm=[];let N=0;for(let t=0;t<3;t++)for(const row of B.rows){let rr=[];for(const l of row){const v=N++;rr.push(v);copies[l].push(v);byForm[v]=l}R.push(rr)}const payload=R.length;
for(let l=0;l<copies.length;l++){let a=copies[l],s=a.length;if(!s||s%3)throw Error("copies");for(let off=0;off<=1;off++)for(let k=0;k<s;k+=3){let c=[a[(k+off)%s],a[(k+off+1)%s],a[(k+off+2)%s]],u=N++,v=N++,r0=R.length;for(const z of c)R.push([z,u,v]);clouds.push({l,u,v,rr:[r0,r0+1,r0+2]})}}
if(R.length!==N||N!==21*B.rows.length)throw Error("cubic dimensions");
const deg=Array(N).fill(0),se=new Set,uf=Array.from({length:N},(_,i)=>i);
function f(i){while(i!==uf[i]){uf[i]=uf[uf[i]];i=uf[i]}return i}
for(const r of R){if(new Set(r).size!==3)throw Error("improper");let k=[...r].sort((a,b)=>a-b).join(",");if(se.has(k))throw Error("duplicate row");se.add(k);for(const v of r){deg[v]++;uf[f(v)]=f(r[0])}}
if(deg.some(d=>d!==3)||new Set(uf.map((_,i)=>f(i))).size!==1)throw Error("not connected cubic proper");
return{N,R,clouds,copies,byForm,payload,B}
}
function readNormals(N,R){const rows=R.map(a=>a.reduce((x,i)=>x^(1n<<BigInt(i)),0n)),p=[];let r=0;for(let i=0;i<N;i++){let j=r;while(j<rows.length&&!(rows[j]&(1n<<BigInt(i))))j++;if(j===rows.length)continue;[rows[r],rows[j]]=[rows[j],rows[r]];let z=rows[r];for(j=0;j<rows.length;j++)if(j!==r&&(rows[j]&(1n<<BigInt(i))))rows[j]^=z;p.push(i);r++}
const P=new Set(p),free=[];for(let i=0;i<N;i++)if(!P.has(i))free.push(i);
const a=Array(N).fill(0n);for(let j=0;j<free.length;j++){let v=free[j],u=1n<<BigInt(j);a[v]=u;for(let k=0;k<r;k++)if(rows[k]&(1n<<BigInt(v)))a[p[k]]^=u}
for(const er of R)if(er.reduce((x,i)=>x^a[i],0n)!==0n)throw Error("kernel mismatch");
return{norm:a,d:free.length}
}
function wt(i){return ((19*i+7)%11)-5}
function rw(i){return 1+((13*i+3)%7)}
function total(C,x,hard){let s=0,bad=0,W=0;for(let i=0;i<x.length;i++){s+=wt(i)*x[i];W+=x[i]}for(let r=0;r<C.R.length;r++){let count=C.R[r].reduce((a,i)=>a+x[i],0);if(count!==1){bad++;if(hard)return{obj:INF,bad,W};s+=rw(r)}}return{obj:s,bad,W}}
function makeFactors(C,norm,hard){const L=[...new Set(norm.map(String))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0),N=L.length,loc=new Map(L.map((x,i)=>[String(x),i]));if(L.includes(0n))throw Error("zero carrier normal");const material=norm.map(x=>loc.get(String(x)));
const PMap=new Map;for(let r=0;r<C.R.length;r++){let a=C.R[r].map(i=>material[i]).sort((a,b)=>a-b);if(new Set(a).size!==3||(L[a[0]]^L[a[1]]^L[a[2]])!==0n)throw Error("not rank2 control");
let k=a.join(",");if(!PMap.has(k))PMap.set(k,{a,rows:[]});PMap.get(k).rows.push(r)}
const P=[...PMap.values()];const dom=Array.from({length:N},()=>[0,1]).concat(P.map(()=>[0,3,5,6]));
const cost=dom.map(a=>a.map(()=>0)),adj=dom.map(()=>[]),E=[];
for(let i=0;i<material.length;i++)cost[material[i]][0]+=wt(i);
for(let j=0;j<P.length;j++){const {a,rows}=P[j],u=N+j;for(let s=0;s<4;s++){let k=dom[u][s],rct=3-pop(BigInt(k));if(rct!==1){if(hard)cost[u][s]=INF;else for(const r of rows)cost[u][s]+=rw(r)}}
for(let pos=0;pos<3;pos++){let l=a[pos],e=E.length;E.push({a:l,b:u,pos});adj[l].push([u,e]);adj[u].push([l,e])}}
const rel=P.map(p=>p.a.reduce((m,l)=>m^(1n<<BigInt(l)),0n));
if(rank(rel)!==N-rank(L))throw Error("control incomplete");
return{N,L,P,dom,cost,adj,E,material,relationRank:rank(rel)}
}
function edgeCost(F,e,u,s,v,t){const p=F.E[e];if(u===p.a&&v===p.b)return (F.dom[v][t]>>p.pos&1)===s?0:INF;if(v===p.a&&u===p.b)return (F.dom[u][s]>>p.pos&1)===t?0:INF;throw Error("edge mismatch")}
function solveKernel(F){
let{dom,adj,E,N}=F,V=dom.length,cost=F.cost.map(a=>a.slice()),alive=Array(V).fill(true),deg=adj.map(a=>a.length),stack=[],fixed=Array(V).fill(-1),constant=0,q=[];
function best(a){let k=0;for(let i=1;i<a.length;i++)if(a[i]<a[k])k=i;return[k,a[k]]}
for(let v=0;v<V;v++)if(deg[v]<=1)q.push(v);
for(let i=0;i<q.length;i++){const v=q[i];if(!alive[v]||deg[v]>1)continue;const A=adj[v].filter(([u])=>alive[u]);if(A.length!==deg[v])throw Error("degree");
if(!A.length){const[k,z]=best(cost[v]);constant+=z;fixed[v]=k;stack.push({v,root:true});alive[v]=false;continue}
const[u,e]=A[0],arg=[];for(let t=0;t<dom[u].length;t++){const[k,z]=best(cost[v].map((c,s)=>c+edgeCost(F,e,v,s,u,t)));arg.push(k);cost[u][t]+=z}stack.push({v,u,arg});alive[v]=false;deg[u]--;if(deg[u]<=1)q.push(u)
}
const coreL=alive.slice(0,N).filter(Boolean).length,coreP=alive.slice(N).filter(Boolean).length,completeCore=P=>P.a.every(l=>alive[l]);
const fullP=F.P.filter((p,i)=>alive[N+i]&&completeCore(p));
const actualCoreRank=rank(F.L.filter((_,i)=>alive[i]));
if(actualCoreRank!==coreL-rank(fullP.map(p=>p.a.reduce((m,l)=>m^(1n<<BigInt(l)),0n))))throw Error("bad core rank identity");
const hubs=[...Array(V).keys()].filter(v=>alive[v]&&deg[v]>2),used=new Set,paths=[],cycs=[];
function follow(b,z,e0){let v=b,w=z,e=e0,vs=[b],es=[];while(true){if(used.has(e))throw Error("edge reused");used.add(e);es.push(e);vs.push(w);if(deg[w]!==2||w===b)break;let a=adj[w].filter(([u,f])=>alive[u]&&f!==e);if(a.length!==1)throw Error("chain mismatch");[v,w,e]=[w,a[0][0],a[0][1]]}return {vs,es}}
for(const b of hubs)for(const[z,e]of adj[b])if(alive[z]&&!used.has(e))paths.push(follow(b,z,e));
for(let e=0;e<E.length;e++){const {a,b}=E[e];if(alive[a]&&alive[b]&&!used.has(e)){const c=follow(a,b,e);if(c.vs.at(-1)!==a)throw Error("cycle mismatch");cycs.push(c)}}
function pathOpt(path,s0,t0){const{vs,es}=path,L=es.length;let v=vs[0],a=dom[v].map((_,i)=>i===s0?0:INF),args=[];
for(let k=1;k<=L;k++){const w=vs[k],e=es[k-1],newa=[],arg=[];for(let t=0;t<dom[w].length;t++){const[z,cc]=best(a.map((c,s)=>c+edgeCost(F,e,v,s,w,t)));newa[t]=cc+(k<L?cost[w][t]:0);arg[t]=z}a=newa;args.push(arg);v=w}
let val=a[t0],states=Array(L+1);states[L]=t0;for(let k=L;k>=1;k--)states[k-1]=args[k-1][states[k]];return{val,states}}
for(const c of cycs){let v=c.vs[0],a=dom[v].map((_,s)=>pathOpt(c,s,s).val+cost[v][s]);let[s,z]=best(a);constant+=z;let st=pathOpt(c,s,s).states;for(let i=0;i<c.vs.length;i++)fixed[c.vs[i]]=st[i]}
const pe=paths.map(p=>{let u=p.vs[0],v=p.vs.at(-1);return{...p,u,v,T:dom[u].map((_,s)=>dom[v].map((_,t)=>pathOpt(p,s,t).val))}});
for(const p of pe)if(p.u===p.v)for(let s=0;s<dom[p.u].length;s++)cost[p.u][s]+=p.T[s][s];

const links=pe.filter(p=>p.u!==p.v),H=hubs.length;
const LH=hubs.filter(v=>v<N),PH=hubs.filter(v=>v>=N);
let bestCost=INF,bestState=null,counts={branches:0,matchCalls:0,mixedTables:0,pairTables:0,maxMatchingVertices:0,maxMatchingStates:0};
function bit(v,s,pos){return v<N?s:(dom[v][s]>>pos&1)}
const bpaths=links.map(p=>{const up=F.E[p.es[0]].pos,vp=F.E[p.es.at(-1)].pos,T=[[INF,INF],[INF,INF]],got=[[false,false],[false,false]];
for(let s=0;s<dom[p.u].length;s++)for(let t=0;t<dom[p.v].length;t++){const a=bit(p.u,s,up),b=bit(p.v,t,vp),z=p.T[s][t];if(got[a][b]&&T[a][b]!==z)throw Error("not port-bit response");T[a][b]=z;got[a][b]=true}
if(got.flat().some(x=>!x))throw Error("missing port coordinates");
return{...p,up,vp,Tb:T}})
function newG(){return{req:[],adj:[],edges:[]}}
function vertex(G,req){let i=G.req.length;G.req.push(req);G.adj.push([]);return i}
function add(G,u,v,w,internal){if(w===INF)return;if(!Number.isFinite(w))throw Error("nonfinite edge");let id=G.edges.length;G.edges.push({u,v,w,internal});G.adj[u].push([v,id]);G.adj[v].push([u,id])}
function optmatch(G){const required=G.req.reduce((a,r,i)=>r?a|(1n<<BigInt(i)):a,0n),memo=new Map,choice=new Map;
function rec(mask){if((mask&required)===required)return 0;if(memo.has(mask))return memo.get(mask);let u=-1,opts=null;for(let v=0;v<G.req.length;v++)if(G.req[v]&&!(mask&(1n<<BigInt(v)))){const a=G.adj[v].filter(([w])=>!(mask&(1n<<BigInt(w))));if(!opts||a.length<opts.length){u=v;opts=a;if(!a.length)break}}
if(!opts?.length){memo.set(mask,INF);return INF}
let res=INF,pick=-1;for(const[v,e]of opts){const z=G.edges[e].w+rec(mask|(1n<<BigInt(u))|(1n<<BigInt(v)));if(z<res){res=z;pick=e}}memo.set(mask,res);if(pick>=0)choice.set(mask,pick);return res}
const val=rec(0n);let selected=[];if(val<INF){let mask=0n;while((mask&required)!==required){const e=choice.get(mask);if(e===undefined)throw Error("lost match");const p=G.edges[e];selected.push(e);mask|=(1n<<BigInt(p.u))|(1n<<BigInt(p.v))}}
return{val,selected,states:memo.size}}
function matchBranch(){counts.branches++;let c=constant;
for(const v of LH)c+=cost[v][current[v]];
const cc=new Map(PH.map(v=>[v,cost[v].slice()])),PP=[],connected=new Map(PH.map(v=>[v,[false,false,false]]));
for(const p of bpaths){const lu=p.u<N,lv=p.v<N;if(lu&&lv)c+=p.Tb[current[p.u]][current[p.v]];
else if(lu||lv){const v=lu?p.v:p.u,pos=lu?p.vp:p.up,tab=cc.get(v);for(let s=0;s<tab.length;s++){const b=bit(v,s,pos);tab[s]+=lu?p.Tb[current[p.u]][b]:p.Tb[b][current[p.v]]}}
else{PP.push(p);if(connected.get(p.u)[p.up]||connected.get(p.v)[p.vp])throw Error("repeated port");connected.get(p.u)[p.up]=connected.get(p.v)[p.vp]=true}}
if(c===INF)return;
const G=newG(),PData=new Map;
for(const v of PH){const tab=cc.get(v);let base=tab.findIndex(x=>x<INF);if(base<0)return;const p0=dom[v][base],port=Array.from({length:3},()=>vertex(G,true));c+=tab[base];PData.set(v,{p0,port});
for(let s=0;s<tab.length;s++){let y=dom[v][s]^p0;if(y===0)continue;const a=[0,1,2].filter(i=>y>>i&1);if(a.length!==2)throw Error("plane normalization parity");add(G,port[a[0]],port[a[1]],tab[s]-tab[base],true)}}
for(const p of PP){counts.pairTables++;const T=p.Tb;let pat=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++)if(T[a][b]<INF)pat.push([a,b]);if(!pat.length)return;
const par=new Set(pat.map(([a,b])=>a^b));
const A=new Set(pat.map(x=>x[0])),B=new Set(pat.map(x=>x[1]));const sep=pat.length===A.size*B.size&&(A.size<2||B.size<2||T[0][0]+T[1][1]===T[0][1]+T[1][0]);if(par.size===2&&!sep)counts.mixedTables++;
const[a0,b0]=pat[0],pa=PData.get(p.u),pb=PData.get(p.v),two=[vertex(G,true),vertex(G,true)],h=vertex(G,false),base=T[a0][b0];c+=base;
add(G,two[0],h,T[a0^1][b0]-base,true);
add(G,two[1],h,T[a0][b0^1]-base,true);
add(G,two[0],two[1],T[a0^1][b0^1]-base,true);
function glue(x,y,delta){if(!delta)add(G,x,y,0,false);else{const h=vertex(G,true);add(G,x,h,0,false);add(G,y,h,0,false)}}
glue(pa.port[p.up],two[0],(pa.p0>>p.up&1)^a0);
glue(pb.port[p.vp],two[1],(pb.p0>>p.vp&1)^b0)
}
for(const v of PH){const d=PData.get(v);for(let k=0;k<3;k++)if(!connected.get(v)[k]){let h=vertex(G,false);add(G,d.port[k],h,0,false)}}
counts.matchCalls++;counts.maxMatchingVertices=Math.max(counts.maxMatchingVertices,G.req.length);
const mm=optmatch(G);counts.maxMatchingStates=Math.max(counts.maxMatchingStates,mm.states);if(mm.val===INF)return;const val=c+mm.val;if(val>=bestCost)return;
let ins=Array(G.req.length).fill(0),matched=Array(G.req.length).fill(0);for(const e of mm.selected){const p=G.edges[e];if(matched[p.u]++||matched[p.v]++)throw Error("double matching");if(p.internal)ins[p.u]=ins[p.v]=1}
if(G.req.some((r,i)=>r&&matched[i]!==1))throw Error("required omission");
for(const v of PH){const d=PData.get(v);let pat=d.p0;for(let k=0;k<3;k++)pat^=ins[d.port[k]]<<k;current[v]=dom[v].indexOf(pat);if(current[v]<0)throw Error("bad plane parity")}
let check=constant;for(const v of hubs)check+=cost[v][current[v]];for(const p of links)check+=p.T[current[p.u]][current[p.v]];if(check!==val)throw Error("matching cost or port mismatch "+check+" "+val);
bestCost=val;bestState=current.slice()
}
const current=Array(V).fill(-1);
function visit(i){if(i===LH.length){matchBranch();return}let v=LH[i];for(let s=0;s<2;s++){current[v]=s;visit(i+1)}}
visit(0);
const coverstates=counts.branches,cover=LH;
if(bestCost===INF)return{obj:INF,coreL,coreP,coreRank:actualCoreRank,hubs:H,hubLine:LH.length,hubPlane:PH.length,paths:paths.length,cycles:cycs.length,counts}
for(const v of hubs)fixed[v]=bestState[v];for(const p of pe){let a=pathOpt(p,fixed[p.u],fixed[p.v]).states;for(let k=1;k<p.vs.length-1;k++)fixed[p.vs[k]]=a[k]}
for(let i=stack.length-1;i>=0;i--){const s=stack[i];if(!s.root)fixed[s.v]=s.arg[fixed[s.u]]}
if(fixed.some(x=>x<0))throw Error("unassigned");
for(let e=0;e<E.length;e++){const{a,b}=E[e];if(edgeCost(F,e,a,fixed[a],b,fixed[b]))throw Error("edge consistency")}
const sum=F.cost.reduce((a,c,i)=>a+c[fixed[i]],0);if(sum!==bestCost)throw Error("factor objective mismatch");
return{obj:sum,x:F.material.map(i=>1-fixed[i]),coreL,coreP,coreRank:actualCoreRank,hubs:H,hubLine:hubs.filter(i=>i<N).length,hubPlane:hubs.filter(i=>i>=N).length,paths:paths.length,cycles:cycs.length,counts}
}
function oracle(C,hard){const{B}=C;let val=INF,states=0;for(let t=0;t<(1<<B.d);t++){const y=B.forms.map(f=>1-parity(f&BigInt(t)));let c=0;for(let i=0;i<C.byForm.length;i++)c+=wt(i)*y[C.byForm[i]];for(let r=0;r<C.payload;r++){const d=C.R[r].reduce((z,v)=>z+y[C.byForm[v]],0);if(d!==1)c+=hard?INF:rw(r)}
for(const cl of C.clouds){const x=y[cl.l];let cc=INF;for(let a=0;a<=1;a++){let b=1^x^a,d=x+a+b;let s=wt(cl.u)*a+wt(cl.v)*b;if(d!==1)for(const r of cl.rr)s+=hard?INF:rw(r);cc=Math.min(cc,s)}c+=cc}
if(c<val)val=c;if(c<INF)states++}return{val,states,enumeration:1<<B.d}}

function makePortGraph(n,edges,name){let at=Array.from({length:n},()=>[]),forms=[],rows=[];for(let v=0;v<n;v++){const b=1n<<BigInt(2*v),c=b<<1n,k=forms.length;forms.push(b,c,b^c);rows.push([k,k+1,k+2])}for(const[u,v]of edges){const a=3*u+at[u].length,b=3*v+at[v].length;at[u].push(a);at[v].push(b);forms.push(forms[a]^forms[b]);rows.push([a,b,forms.length-1])}if(at.some(a=>a.length!==3))throw Error("not cubic");return{forms,rows,d:2*n,name}}
function prism(k){let e=[];for(let i=0;i<k;i++){e.push([i,(i+1)%k],[k+i,k+(i+1)%k],[i,k+i])}return e}
const bases=[makePortGraph(4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],"portK4"),makePortGraph(6,prism(3),"portPrism3"),makePortGraph(8,prism(4),"portPrism4"),makeK(5)];
let result=[];
for(const B of bases){const C=compile(B),R=readNormals(C.N,C.R);if(R.d!==B.d+C.clouds.length)throw Error("dimension");
let o={name:B.name,N:C.N,rawRank:R.d,baseRank:B.d,logicalRows:B.rows.length,rawLineCount:0,rawPlanes:0,relationRank:0,results:[]};
for(const hard of [true,false]){const F=makeFactors(C,R.norm,hard);o.rawLineCount=F.N;o.rawPlanes=F.P.length;o.relationRank=F.relationRank;let a=solveKernel(F),b=oracle(C,hard);if(a.obj!==b.val)throw Error("oracle mismatch "+B.name+" "+a.obj+" "+b.val);if(a.obj!==INF){const z=total(C,a.x,hard);if(z.obj!==a.obj)throw Error("physical mismatch");for(const row of C.R)if((row.reduce((s,v)=>s+a.x[v],0)&1)!==1)throw Error("even actual row");delete a.x;a.physical=z}
o.results.push({hard,...a,independent:b})}result.push(o)}
return result
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
