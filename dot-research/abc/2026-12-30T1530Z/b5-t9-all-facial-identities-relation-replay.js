"use strict";
const result=(()=>{
const spec=[{O:2,M:2,S:5,w:3},{O:3,M:2,S:3,w:2},{O:1,M:3,S:7,w:2},{O:2,M:2,S:6,w:4},{O:3,M:2,S:4,w:3},{O:4,M:2,S:2,w:2}];
function canon(s){let r=s.split("").reverse().join(""),a=[];for(let i=0;i<s.length;i++)a.push(s.slice(i)+s.slice(0,i),r.slice(i)+r.slice(0,i));return a.sort()[0];}
function shapes({O,M,S}){let H=new Set();function rec(s,o,m,k){if(o+m+k===0){let t=s+s.slice(0,2);if(!t.includes("MMM")&&!t.includes("SSS"))H.add(canon(s));return;}if(o)rec(s+"A",o-1,m,k);if(m&&!s.endsWith("MM"))rec(s+"M",o,m-1,k);if(k&&!s.endsWith("SS"))rec(s+"S",o,m,k-1);}rec("",O,M,S);return [...H].sort();}
function make(s){let ty=[],et=[],hp=[],ap=[];for(let i=0;i<s.length;i++){hp[i]=ty.length;ty.push("H");if(s[i]==="A"){et.push("C");ap[i]=ty.length;ty.push("A");et.push("C");}else et.push(s[i]);}return {s,ty,et,hp,ap};}
function check(g,lab){let {ty,et,s}=g,L=ty.length,V=Math.max(...lab)+1,edges=[],map=new Map(),E=[],adj=Array.from({length:V},()=>[]),vt=[];for(let i=0;i<L;i++)vt[lab[i]]=ty[i];
for(let i=0;i<L;i++){let a=lab[i],b=lab[(i+1)%L],k=Math.min(a,b)+":"+Math.max(a,b);if(a===b)return null;let z=map.get(k);if(z===undefined){z=edges.length;map.set(k,z);edges.push({a,b,t:et[i],i,occ:[i]});adj[a].push(z);adj[b].push(z);}else{let e=edges[z];if(e.t!==et[i]||e.occ.length!==1||e.a!==b||e.b!==a)return null;e.occ.push(i);}E.push(z);}
let M=Array(V).fill(-1);for(let e of edges)if(e.t==="M"){if(M[e.a]>=0||M[e.b]>=0)return null;M[e.a]=e.b;M[e.b]=e.a;}
let N=adj.map((Z,i)=>new Set(Z.map(z=>edges[z].a===i?edges[z].b:edges[z].a)));for(let i=0;i<V;i++)for(let j of N[i])if(j>i&&[...N[i]].some(k=>N[j].has(k)))return null;
for(let z=0;z<edges.length;z++){let e=edges[z],seen=new Set([e.a]),q=[e.a];for(let j=0;j<q.length;j++)for(let w of adj[q[j]])if(w!==z){let f=edges[w],h=f.a===q[j]?f.b:f.a;if(!seen.has(h)){seen.add(h);q.push(h);}}let bridge=!seen.has(e.b);if(bridge!==(e.occ.length===2))return null;}
let suc=Array.from({length:V},()=>new Map()),pred=Array.from({length:V},()=>new Map());for(let i=0;i<L;i++){let a=lab[i],u=E[(i+L-1)%L],v=E[i];if(suc[a].has(u)||pred[a].has(v))return null;suc[a].set(u,v);pred[a].set(v,u);}
for(let a=0;a<V;a++){let deg=adj[a].length,need=vt[a]==="A"?3:deg+(M[a]<0?1:0);if(vt[a]==="A"&&deg>3)return null;for(let z of adj[a]){let q=z,seen=new Set();while(suc[a].has(q)&&!seen.has(q)){seen.add(q);q=suc[a].get(q);}if(seen.has(q)){if(need!==deg||seen.size!==deg||q!==z)return null;}}}
return {s,lab:lab.slice(),edges,vt,M,adj};
}
function enumerate(s){let g=make(s),L=g.ty.length,lab=[],cls=[],out=[],raw=0,nc=0;
function rec(i){if(i===L){nc++;let z=check(g,lab);if(z)out.push(z);return;}
 for(let a=0;a<=cls.length;a++){
  if(a===cls.length){lab.push(a);cls.push({t:g.ty[i],P:[i]});rec(i+1);cls.pop();lab.pop();continue;}
  let x=cls[a];if(x.t!==g.ty[i]||x.t==="A"&&x.P.length>=3||lab[i-1]===a||(i===L-1&&lab[0]===a))continue;
  let ok=true;for(let b=0;b<cls.length&&ok;b++)if(b!==a){let y=cls[b].P;if(y.length>=2&&x.P.some(p=>y[0]<p&&p<y.at(-1)))ok=false;}
  if(!ok)continue;
  lab.push(a);x.P.push(i);rec(i+1);x.P.pop();lab.pop();
 }
}
rec(0);return {nc,out};
}
return {spec,shapes:spec.map(shapes),make,check,enumerate};
})();
"use strict";
const relation=(()=>{
function solve(g,maxElig,limit=30000){
 const s=g.s,nTok=s.length,lab=g.lab,nh0=g.vt.map((t,i)=>t==="H"?i:-1).filter(x=>x>=0),a0=g.vt.map((t,i)=>t==="A"?i:-1).filter(x=>x>=0);
 let hmap=new Map(nh0.map((x,i)=>[x,i])),amap=new Map(a0.map((x,i)=>[x,nh0.length+i])),Smap=new Map(),nh=nh0.length;
 for(let i=0;i<g.edges.length;i++)if(g.edges[i].t==="S")Smap.set(i,nh+a0.length+Smap.size);
 let all=nh+a0.length+Smap.size,nt=all-nh,kind=Array(all).fill("H"),req=Array.from({length:all},()=>new Set()),occ=[],H=[],gate=[],O=[],physM=Array(nh).fill(-1),edgeMap=new Map();
 for(let a of amap.values())kind[a]="A";for(let a of Smap.values())kind[a]="S";
 for(let i=0;i<g.edges.length;i++){let e=g.edges[i];edgeMap.set(Math.min(e.a,e.b)+":"+Math.max(e.a,e.b),i);if(e.t==="M"){physM[hmap.get(e.a)]=hmap.get(e.b);physM[hmap.get(e.b)]=hmap.get(e.a);}}
 let origH=[],origA=[],p=0;for(let i=0;i<nTok;i++){origH[i]=p++;if(s[i]==="A")origA[i]=p++;}
 for(let i=0;i<nTok;i++){
  let u0=lab[origH[i]],v0=lab[origH[(i+1)%nTok]],u=hmap.get(u0),v=hmap.get(v0);H[i]=occ.length;occ.push(u);
  gate[H[i]]=s[i]==="M"||s[(i+nTok-1)%nTok]==="M";
  if(s[i]==="A"||s[i]==="S"){
   let a=s[i]==="A"?amap.get(lab[origA[i]]):Smap.get(edgeMap.get(Math.min(u0,v0)+":"+Math.max(u0,v0)));
   O[i]=occ.length;occ.push(a);gate[O[i]]=false;req[a].add(u);req[a].add(v);
  }
 }
 const L=occ.length,ordinary=i=>occ[i]<nh&&!gate[i],isH=i=>i<nh,known=(i,j)=>i>=nh&&req[i].has(j);
 const alt=(a,b,c,d)=>{let x=(b-a+L)%L,y=(c-a+L)%L,z=(d-a+L)%L;return new Set([a,b,c,d]).size===4&&((y<x)!==(z<x))};
 let vars=0,cl=[],meta=[],full=[],ext=[],I=[],Y=[],main=[],pre=Date.now();
 function v(label){vars++;meta[vars]=label;return vars;}
 function C(xs){xs=[...new Set(xs.filter(Boolean))];if(xs.some(x=>xs.includes(-x)))return;cl.push(xs);}
 function imp(ante,out){if(ante.some(a=>!a))return;C(ante.map(a=>-a).concat(out));}
 for(let i=0;i<all;i++){full[i]=Array(all).fill(0);ext[i]=Array(all).fill(0);}
 let co=Array.from({length:nh},()=>new Set());
 for(let a=nh;a<all;a++)for(let h of req[a])for(let k of req[a])if(h!==k)co[h].add(k);
 for(let i=0;i<all;i++)for(let j=i+1;j<all;j++){
  if(i<nh&&j<nh&&co[i].has(j))continue;
  if(known(i,j)||known(j,i))continue;
  full[i][j]=full[j][i]=v("F:"+i+":"+j);ext[i][j]=ext[j][i]=v("E:"+i+":"+j);main.push(full[i][j],ext[i][j]);imp([ext[i][j]],[full[i][j]]);
  if(i>=nh)C([full[i][j]]);
 }
 const f=(i,j)=>full[i][j],e=(i,j)=>ext[i][j],ii=(i,j)=>I[i][j];
 let chords=[];for(let a=0;a<L;a++){I[a]=Array(L).fill(0);for(let b=0;b<a;b++)if(occ[a]<nh&&occ[b]<nh&&occ[a]!==occ[b]&&physM[occ[a]]!==occ[b]){I[a][b]=I[b][a]=v("I:"+a+":"+b);main.push(I[a][b]);chords.push([a,b]);}}
 // All occurrence-indexed gate-free exterior exclusions, using one actual relation for repeated labels.
 for(let a=0;a<L;a++)if(ordinary(a))for(let d of [-1,1])for(let k=1;k<L;k++){
  let b=(a+d*k+L)%L,u=e(occ[a],occ[b]);if(u)C([-u]);if(gate[b])break;
 }
 for(let i=0;i<nh;i++)if(physM[i]>i){let j=physM[i];C([e(i,j)]);for(let r=0;r<all;r++)imp([f(r,i),f(r,j)],[]);for(let r=0;r<all;r++)for(let z=0;z<all;z++){imp([f(r,i),f(j,z)],[f(r,z)]);imp([f(r,j),f(i,z)],[f(r,z)]);imp([e(r,i),e(j,z)],[e(r,z)]);imp([e(r,j),e(i,z)],[e(r,z)]);}}
 // Known direct requirements and exact whole-word relations when all actual contacts are visible.
 for(let a=nh;a<all;a++){
  for(let h of req[a])for(let k of req[a])if(h!==k&&physM[h]>=0){let z=f(physM[h],k);if(z)C([-z]);}
  for(let j=0;j<all;j++)if(j!==a){
   for(let h of req[a]){imp([f(h,j)],[f(a,j)]);imp([e(h,j)],[e(a,j)]);}
   if(kind[a]==="S"||req[a].size===3){imp([f(a,j)],[...req[a]].map(h=>f(h,j)));imp([e(a,j)],[...req[a]].map(h=>e(h,j)));}
  }
 }
 // Exterior alternating route constraint only for four distinct actual endpoints. All signed crossings concatenate the original route subpaths.
 for(let a=0;a<L;a++)for(let b=a+1;b<L;b++)for(let c=b+1;c<L;c++)for(let d=c+1;d<L;d++){
  let [i,j,k,l]=[occ[a],occ[c],occ[b],occ[d]];if(new Set([i,j,k,l]).size!==4)continue;
  if(e(i,j)&&e(k,l))for(let u of [e(i,k),e(j,l)])for(let w of [e(i,l),e(j,k)])imp([e(i,j),e(k,l)],[u,w]);
 }
 for(let [a,b] of chords){
  let i=occ[a],j=occ[b],v0=ii(a,b);
  if(ordinary(a)||ordinary(b))imp([v0,f(i,j)],[]);
  for(let [c,d] of chords)if(new Set([i,j,occ[c],occ[d]]).size===4&&alt(a,b,c,d))imp([v0,ii(c,d)],[]);
  for(let r=0;r<all;r++){imp([v0,f(r,i),f(r,j)],[]);for(let z=0;z<all;z++){imp([v0,f(r,i),f(j,z)],[f(r,z)]);imp([v0,f(r,j),f(i,z)],[f(r,z)]);}}
  for(let a0=nh;a0<all;a0++)for(let h of req[a0])for(let k of req[a0])if(h!==k){if(k===i)imp([v0,f(h,j)],[]);if(k===j)imp([v0,f(h,i)],[]);}
 }
 let Yowner=new Map();
 for(let t=0;t<nTok;t++)if(s[t]==="A"){
  let y=v("Y:"+t);main.push(y);Y.push(y);let a=occ[O[t]];if(!Yowner.has(a))Yowner.set(a,[]);Yowner.get(a).push(y);
  for(let [hi,ki,nb] of [[H[t],H[(t+1)%nTok],O[(t+nTok-1)%nTok]],[H[(t+1)%nTok],H[t],O[(t+1)%nTok]]])if(ordinary(hi)){
   if(nb===undefined||occ[nb]===a)throw Error("bad W neighbor "+s+" "+g.lab);
   C([y,f(occ[ki],occ[nb])]);
  }
 }
 for(let ys of Yowner.values())for(let i=0;i<ys.length;i++)for(let j=i+1;j<ys.length;j++)C([-ys[i],-ys[j]]);
 function comb(z,j,L0){if(L0.length===maxElig+1){C(L0.map(x=>-x));return;}for(let i=j;i<z.length;i++)comb(z,i+1,L0.concat(z[i]));}if(Y.length>maxElig)comb(Y,0,[]);
 // Actual interior first-entry chord is tied to its specific face occurrence; repeated physical endpoints elsewhere cause no additional artificial crossing constraints.
 const witness=new Map();
 for(let i=0;i<all;i++)for(let j=0;j<all;j++)if(i!==j&&f(i,j)){
  let ch=[];for(let [a,b] of chords)for(let [h,l] of [[a,b],[b,a]])if(e(i,occ[h])&&f(occ[l],j)){
   let tt=[e(i,occ[h]),ii(h,l),f(occ[l],j)].sort((a,b)=>a-b),key=tt.join(",");let z=witness.get(key);if(!z){z=v("W:"+key);witness.set(key,z);for(let u of tt)C([-z,u]);}ch.push(z);
  }
  C([-f(i,j),e(i,j),...ch]);
 }
 let nodes=0,model=null,lim=false;
 function rec(A){if(model||lim)return;if(++nodes>limit){lim=true;return;}while(true){let change=false;for(let L0 of cl){let u=0,last=0,sat=false;for(let x of L0){let r=A[Math.abs(x)];if(r===(x>0?1:-1)){sat=true;break;}if(r===0){u++;last=x;}}if(sat)continue;if(u===0)return;if(u===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
  let scores=new Float64Array(vars+1),any=false;for(let L0 of cl){let u=[],sat=false;for(let x of L0){let r=A[Math.abs(x)];if(r===(x>0?1:-1)){sat=true;break;}if(r===0)u.push(x);}if(sat)continue;any=true;let w=1/u.length;for(let x of u)scores[Math.abs(x)]+=w;}if(!any){model=main.filter(x=>A[x]===1).map(x=>meta[x]);return;}
  let z=0;for(let x of main)if(scores[x]>(scores[z]||0))z=x;if(!z)for(let x=1;x<=vars;x++)if(scores[x]>(scores[z]||0))z=x;if(!z)throw Error("solver missing variable");for(let d of [-1,1]){let B=A.slice();B[z]=d;rec(B);}
 }
 rec(new Int8Array(vars+1));return {s,lab:lab.slice(),nh,nt,maxElig,vars,clauses:cl.length,nodes,surv:model!==null,lim,ms:Date.now()-pre,model};
}
return {solve};
})();

const order=[0,1,2,3,4,5],summary=[],records=[];for(const i of order){let a={i,shapes:result.shapes[i].length,nc:0,models:0,simple:0,non:0,nodes:0,surv:0,lim:0,maxVars:0,maxClauses:0};for(const s of result.shapes[i]){let z=result.enumerate(s);a.nc+=z.nc;for(const g of z.out){let y=relation.solve(g,result.spec[i].w-2,15000);records.push([i,y.s,y.lab,y.nh,y.nt,y.maxElig,y.vars,y.clauses,y.nodes,Number(y.surv),Number(y.lim)]);a.models++;if(new Set(g.lab).size===g.lab.length)a.simple++;else a.non++;a.nodes+=y.nodes;a.maxVars=Math.max(a.maxVars,y.vars);a.maxClauses=Math.max(a.maxClauses,y.clauses);a.surv+=Number(y.surv);a.lim+=Number(y.lim);}}summary.push(a);}
console.log(JSON.stringify({summary,records}));
if(summary.some(x=>x.surv||x.lim))process.exitCode=1;
