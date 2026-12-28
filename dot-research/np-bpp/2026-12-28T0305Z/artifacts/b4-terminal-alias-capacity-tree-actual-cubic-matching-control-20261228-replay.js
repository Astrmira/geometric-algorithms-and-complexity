// Four fresh actual positive cubic fixtures, Gaussian raw chart and exact finite matching oracle.
// The finite required-cover matcher is not a polynomial blossom benchmark.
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


const links=pe.filter(p=>p.u!==p.v),H=hubs.length,LH=hubs.filter(v=>v<N),PH=hubs.filter(v=>v>=N),counts={queries:0,initialComponents:0,terminalCount:0,aliasClasses:0,forcedTerminals:0,requiredComponents:0,deficient:0,pairLinks:0,branches:0,matchingCalls:0,maxStates:0};
function bit(v,s,pos){return v<N?s:(dom[v][s]>>pos&1)}
const terms=[],byHub=new Map(LH.map(v=>[v,[]]));
const bpaths=links.map(p=>{const up=F.E[p.es[0]].pos,vp=F.E[p.es.at(-1)].pos,T=[[INF,INF],[INF,INF]],got=[[false,false],[false,false]];
for(let s=0;s<dom[p.u].length;s++)for(let t=0;t<dom[p.v].length;t++){const a=bit(p.u,s,up),b=bit(p.v,t,vp),z=p.T[s][t];if(got[a][b]&&T[a][b]!==z)throw Error("not port-bit response");T[a][b]=z;got[a][b]=true}
let termsHere=[-1,-1];for(let side=0;side<2;side++){const v=side===0?p.u:p.v;if(v>=N)continue;const id=terms.length;terms.push({v,id});byHub.get(v).push(id);termsHere[side]=id;if(byHub.get(v).length===1)for(let a=0;a<2;a++)for(let b=0;b<2;b++)T[a][b]+=cost[v][side===0?a:b]}
return{...p,up,vp,Tb:T,termsHere}})
const current=Array(V).fill(-1);
for(const v of LH)if(!byHub.get(v).length){const[s,z]=best(cost[v]);current[v]=s;constant+=z}
function newG(){return{req:[],adj:[],edges:[]}}
function vertex(G,req){let i=G.req.length;G.req.push(req);G.adj.push([]);return i}
function add(G,u,v,w,internal){if(w===INF)return -1;if(!Number.isFinite(w))throw Error("nonfinite edge");let id=G.edges.length;G.edges.push({u,v,w,internal});G.adj[u].push([v,id]);G.adj[v].push([u,id]);return id}
function glue(G,x,y,delta){if(!delta)add(G,x,y,0,false);else{const h=vertex(G,true);add(G,x,h,0,false);add(G,y,h,0,false)}}
function optmatch(G,disabled,feasOnly){
const cc=[],seen=new Set;
for(let v=0;v<G.req.length;v++)if(G.req[v]&&!seen.has(v)){const q=[v],a=[];seen.add(v);for(let i=0;i<q.length;i++){const w=q[i];a.push(w);for(const[u,e]of G.adj[w])if(!disabled.has(e)&&!seen.has(u)){seen.add(u);q.push(u)}}cc.push(a)}
let selected=[],val=0,states=0;
for(const a of cc){const required=a.reduce((m,v)=>G.req[v]?m|(1n<<BigInt(v)):m,0n),memo=new Map,choice=new Map;
function rec(mask){if((mask&required)===required)return 0;if(memo.has(mask))return memo.get(mask);if(memo.size>2000000)throw Error("finite control matching cap reached");let u=-1,opts=null;for(const v of a)if(G.req[v]&&!(mask&(1n<<BigInt(v)))){const cand=G.adj[v].filter(([w,e])=>!disabled.has(e)&&!(mask&(1n<<BigInt(w))));if(!opts||cand.length<opts.length){u=v;opts=cand;if(!cand.length)break}}
if(!opts?.length){memo.set(mask,INF);return INF}
let res=INF,pick=-1;for(const[v,e]of opts){const z=rec(mask|(1n<<BigInt(u))|(1n<<BigInt(v)))+(feasOnly?0:G.edges[e].w);if(z<res){res=z;pick=e;if(feasOnly&&z<INF)break}}memo.set(mask,res);if(pick>=0)choice.set(mask,pick);return res}
const v=rec(0n);states+=memo.size;if(v===INF)return{val:INF,selected:[],states,components:cc.length};val+=v;
let m=0n;while((m&required)!==required){const e=choice.get(m);if(e===undefined)throw Error("lost match");const p=G.edges[e];selected.push(e);m|=(1n<<BigInt(p.u))|(1n<<BigInt(p.v))}}
return{val,selected,states,components:cc.length}}
function decode(G,M){let ins=Array(G.req.length).fill(0),matched=Array(G.req.length).fill(0);for(const e of M.selected){const p=G.edges[e];if(matched[p.u]++||matched[p.v]++)throw Error("double");if(p.internal)ins[p.u]=ins[p.v]=1}if(G.req.some((r,i)=>r&&matched[i]!==1))throw Error("not covered");return ins}
const G=newG(),PData=new Map,connected=new Map(PH.map(v=>[v,[false,false,false]]));let basecost=constant;
for(const v of PH){const tab=cost[v],base=tab.findIndex(x=>x<INF);if(base<0)return{obj:INF,reason:"plane infeasible"};const p0=dom[v][base],port=Array.from({length:3},()=>vertex(G,true));basecost+=tab[base];PData.set(v,{p0,port});for(let s=0;s<tab.length;s++){let y=dom[v][s]^p0;if(!y)continue;const a=[0,1,2].filter(i=>y>>i&1);add(G,port[a[0]],port[a[1]],tab[s]-tab[base],true)}}
for(const p of bpaths){const T=p.Tb;let pat=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++)if(T[a][b]<INF)pat.push([a,b]);if(!pat.length)return{obj:INF,reason:"empty path"};const[a0,b0]=pat[0],two=[vertex(G,true),vertex(G,true)],h=vertex(G,false),base=T[a0][b0];basecost+=base;
add(G,two[0],h,T[a0^1][b0]-base,true);add(G,two[1],h,T[a0][b0^1]-base,true);add(G,two[0],two[1],T[a0^1][b0^1]-base,true);
for(let side=0;side<2;side++){const v=side===0?p.u:p.v,pos=side===0?p.up:p.vp,b0s=side===0?a0:b0,pv=two[side];if(v<N){const tm=terms[p.termsHere[side]],hh=vertex(G,false);tm.port=pv;tm.base=b0s;tm.internal=G.adj[pv].map(x=>x[1]);tm.stub=add(G,pv,hh,0,false)}
else{const d=PData.get(v);if(connected.get(v)[pos])throw Error("repeated port");connected.get(v)[pos]=true;glue(G,d.port[pos],pv,(d.p0>>pos&1)^b0s)}}}
for(const v of PH){const d=PData.get(v);for(let k=0;k<3;k++)if(!connected.get(v)[k]){let h=vertex(G,false);add(G,d.port[k],h,0,false)}}
function disabledFor(pins,st=new Set){const d=new Set(st);for(const[i,x]of pins){const t=terms[i];if(x^t.base)d.add(t.stub);else for(const e of t.internal)d.add(e)}return d}
function query(pins){counts.queries++;const a=optmatch(G,disabledFor(pins),true);counts.maxStates=Math.max(counts.maxStates,a.states);return a}
const initial=query([]);counts.initialComponents=initial.components;if(initial.val===INF)return{obj:INF,reason:"empty split support",counts};
const im=decode(G,initial),ref=terms.map(t=>t.base^im[t.port]),T=terms.length;counts.terminalCount=T;
function DSU(n){let par=Array.from({length:n},(_,i)=>i),off=Array(n).fill(0);
function find(i){if(par[i]===i)return[i,0];const[r,o]=find(par[i]);off[i]^=o;par[i]=r;return[r,off[i]]}
function join(i,j,d){const[a,b]=find(i),[c,e]=find(j);if(a===c)return(b^e)===d;par[c]=a;off[c]=b^e^d;return true}return{find,join}}
const UF=DSU(T),forced=[];
for(let p=0;p<T;p++)if(query([[p,ref[p]^1]]).val===INF)forced[p]=ref[p];
for(let p=0;p<T;p++)for(let q=p+1;q<T;q++){const d=ref[p]^ref[q];let a=query([[p,0],[q,d^1]]).val<INF;if(!a)a=query([[p,1],[q,d]]).val<INF;if(!a&&!UF.join(p,q,d))throw Error("inconsistent verified alias")}
const classes=[],cid=new Map,off=[],cl=[];
for(let p=0;p<T;p++){const[r,a]=UF.find(p);off[p]=a;if(!cid.has(r)){cid.set(r,classes.length);classes.push([])}const k=cid.get(r);cl[p]=k;classes[k].push(p)}
counts.aliasClasses=classes.length;counts.forcedTerminals=forced.filter(x=>x!==undefined).length;
const U2=DSU(classes.length);
for(const v of LH){const a=byHub.get(v);if(a.length)for(let k=1;k<a.length;k++){const p=a[0],q=a[k];if(!U2.join(cl[p],cl[q],off[p]^off[q]))return{obj:INF,reason:"inconsistent required cycle",counts}}}
const comps=new Map,coff=[],root=[];
for(let c=0;c<classes.length;c++){const[r,o]=U2.find(c);coff[c]=o;root[c]=r;if(!comps.has(r))comps.set(r,[]);comps.get(r).push(c)}
counts.requiredComponents=comps.size;
const fix=new Map;
for(let p=0;p<T;p++)if(forced[p]!==undefined){const r=root[cl[p]],v=forced[p]^off[p]^coff[cl[p]];if(fix.has(r)&&fix.get(r)!==v)return{obj:INF,reason:"inconsistent forced classes",counts};fix.set(r,v)}
const pairs=[],pinned=[],def=[];
function componentPins(a,z){return a.flatMap(c=>classes[c].map(p=>[p,z^coff[c]^off[p]]))}
for(const[r,a]of comps){if(fix.has(r)){pinned.push(...componentPins(a,fix.get(r)));continue}const k=a.length;if(k<=1)continue;const cap=a.map(c=>classes[c].length),sum=cap.reduce((x,y)=>x+y,0);if(sum<2*(k-1)){def.push(a);continue}
const deg=Array(k).fill(1),seq=[];let left=k-2;for(let j=0;j<k;j++){let d=Math.min(left,cap[j]-1);left-=d;deg[j]+=d;for(let t=0;t<d;t++)seq.push(j)}if(left)throw Error("degree allocation");
const pool=a.map(c=>classes[c].slice());
function link(u,v){const p=pool[u].pop(),q=pool[v].pop();if(p===undefined||q===undefined)throw Error("port capacity");pairs.push([p,q,off[p]^off[q]^coff[cl[p]]^coff[cl[q]]]);deg[u]--;deg[v]--}
for(const z of seq){const k=deg.findIndex(x=>x===1);link(k,z)}const tail=deg.map((x,i)=>x===1?i:-1).filter(i=>i>=0);if(tail.length!==2)throw Error("prufer");link(tail[0],tail[1])}
counts.deficient=def.length;counts.pairLinks=pairs.length;
const st=new Set;
for(const[p,q,d]of pairs){const a=terms[p],b=terms[q];if(st.has(a.stub)||st.has(b.stub))throw Error("duplicate port");st.add(a.stub);st.add(b.stub);glue(G,a.port,b.port,d^a.base^b.base)}
let bestCost=INF,bestState=null;
function visit(i,pins){if(i<def.length){for(let z=0;z<2;z++)visit(i+1,pins.concat(componentPins(def[i],z)));return}counts.branches++;counts.matchingCalls++;const mm=optmatch(G,disabledFor(pins,st),false);counts.maxStates=Math.max(counts.maxStates,mm.states);if(mm.val===INF||mm.val+basecost>=bestCost)return;const ins=decode(G,mm),val=mm.val+basecost;
for(const v of PH){const d=PData.get(v);let pat=d.p0;for(let k=0;k<3;k++)pat^=ins[d.port[k]]<<k;current[v]=dom[v].indexOf(pat);if(current[v]<0)throw Error("plane parity")}
for(const v of LH){const a=byHub.get(v);if(!a.length)continue;const x=a.map(i=>terms[i].base^ins[terms[i].port]);if(x.some(y=>y!==x[0]))throw Error("original equality not restored");current[v]=x[0]}
let check=constant;for(const v of hubs)if(byHub.has(v)&&!byHub.get(v).length){}else check+=cost[v][current[v]];for(const p of links)check+=p.T[current[p.u]][current[p.v]];if(check!==val)throw Error("objective mismatch "+check+" "+val);
bestCost=val;bestState=current.slice()}
visit(0,pinned);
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

function makeK4Ring(h){const forms=[],rows=[],L=[];for(let i=0;i<h-1;i++)L.push(1n<<BigInt(i));L.push((1n<<BigInt(h-1))-1n);
for(let i=0;i<h;i++){const l=L[i],a=1n<<BigInt(h-1+2*i),b=a<<1n,k=forms.length;forms.push(l,a,b,l^a,l^b,a^b);rows.push([k,k+1,k+3],[k,k+2,k+4],[k+1,k+2,k+5],[k+3,k+4,k+5])}
let t=1n<<BigInt(3*h-1);for(let i=0;i<h;i++){forms.push(t);t^=L[i]}if(t!==(1n<<BigInt(3*h-1)))throw Error("cycle parity");for(let i=0;i<h;i++)rows.push([6*i,6*h+i,6*h+(i+1)%h]);if(new Set(forms.map(String)).size!==forms.length||rank(forms)!==3*h)throw Error("bad logical forms");return{forms,rows,d:3*h,name:"K4Ring"+h}}
function prism(k){let e=[];for(let i=0;i<k;i++){e.push([i,(i+1)%k],[k+i,k+(i+1)%k],[i,k+i])}return e}
const bases=[makeK4Ring(3),makeK4Ring(4),makeK4Ring(5),makeGraph(6,prism(3),"negativeLinePrism3")];
let result=[];
for(const B of bases){const C=compile(B),R=readNormals(C.N,C.R);if(R.d!==B.d+C.clouds.length)throw Error("dimension");
let o={name:B.name,N:C.N,rawRank:R.d,baseRank:B.d,logicalRows:B.rows.length,rawLineCount:0,rawPlanes:0,relationRank:0,results:[]};
for(const hard of [true,false]){const F=makeFactors(C,R.norm,hard);o.rawLineCount=F.N;o.rawPlanes=F.P.length;o.relationRank=F.relationRank;let a=solveKernel(F),b=oracle(C,hard);if(a.obj!==b.val)throw Error("oracle mismatch "+B.name+" "+a.obj+" "+b.val);if(a.obj!==INF){const z=total(C,a.x,hard);if(z.obj!==a.obj)throw Error("physical mismatch");for(const row of C.R)if((row.reduce((s,v)=>s+a.x[v],0)&1)!==1)throw Error("even actual row");delete a.x;a.physical=z}
o.results.push({hard,...a,independent:b})}result.push(o)}
return result
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
