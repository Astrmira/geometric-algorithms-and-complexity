// Node 18+, no dependencies. All predicates and coordinates are exact BigInt.
const Z=BigInt, bi=a=>a.map(Z), sgn=x=>x<0n?-1:x>0n?1:0;
function fail(s){throw Error(s)}
let assertions=0;
function ok(b,s){assertions++;if(!b)fail(s)}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
function* comb(n,k,l=0,arr=[]){if(!k){yield arr;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...arr,i]);}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function det4(a,b,c,d){let f=0n;for(let j=0;j<4;j++){const r=[b,c,d].map(p=>p.filter((_,i)=>i!==j));f+=(j%2?-1n:1n)*a[j]*det3(...r)}return f}
function hplane(a,b,c,d){return Array.from({length:5},(_,j)=>{let r=[a,b,c,d].map(p=>p.filter((_,i)=>i!==j));return (j%2?-1n:1n)*det4(...r)})}
function facets4(P){
 const F=new Map();
 for(const ids of comb(P.length,4)){
  let n=hplane(...ids.map(i=>P[i])); if(!n.some(x=>x!==0n))continue;
  let z=[],s=0,bad=false;for(let i=0;i<P.length;i++){
   let v=sgn(dot(n,P[i]));if(!v)z.push(i);else if(!s)s=v;else if(v!==s){bad=true;break}
  }if(!bad&&s){if(s>0)n=n.map(x=>-x); F.set(z.join(","),{z,n});}
 }return [...F.values()];
}
function tangentFaceSheets(U){
 const n=U.length,lo=new Set,hi=new Set;let facetSets=[],dims=0;
 const add=(E,i,j)=>E.add(key(i,j));
 if(n>1){dims=1;let norm=null;for(const t of comb(n,3)){const w=cross(sub(U[t[1]],U[t[0]]),sub(U[t[2]],U[t[0]]));if(w.some(x=>x!==0n)){norm=w;dims=2; if(U.some(u=>dot(w,sub(u,U[t[0]]))!==0n))dims=3;break}}
  if(dims===1){let k=U[0].findIndex((x,i)=>x!==U[1][i]);let ord=U.map((u,i)=>i).sort((a,b)=>sgn(U[a][k]-U[b][k]));ord.slice(1).forEach((i,j)=>add(lo,ord[j],i));add(hi,ord[0],ord[n-1]);}
  else if(dims===2){facetSets.push(U.map((_,i)=>i))}
  else{
   let uniq=new Map;for(const [a,b,c] of comb(n,3)){
    const w=cross(sub(U[b],U[a]),sub(U[c],U[a]));if(!w.some(x=>x!==0n))continue;
    const S=U.map(v=>sgn(dot(w,sub(v,U[a])))); if(S.includes(-1)&&S.includes(1))continue;
    let f=S.flatMap((v,i)=>v?[]:[i]);uniq.set(f.join(","),f)
   }facetSets=[...uniq.values()];
  }
 }
 for(const F of facetSets){
  let xy=null;
  function ori(i,j,k){let [x,y]=xy;return (U[j][x]-U[i][x])*(U[k][y]-U[i][y])-(U[j][y]-U[i][y])*(U[k][x]-U[i][x])}
  for(const p of [[0,1],[0,2],[1,2]]){xy=p;if([...comb(F.length,3)].some(t=>ori(...t.map(i=>F[i]))!==0n))break}
  const z=U.map(u=>dot(u,u));
  for(const t of comb(F.length,3)){
   let [a,b,c]=t.map(i=>F[i]);if(ori(a,b,c)<0n)[b,c]=[c,b];let o=ori(a,b,c);if(!o)continue;
   let lower=true,upper=true;
   for(const d of F){if(d===a||d===b||d===c)continue;
    let co=[[a,-ori(d,b,c)],[b,-ori(a,d,c)],[c,-ori(a,b,d)],[d,o]];
    let w=co.reduce((s,[i,k])=>s+k*z[i],0n);
    if(w===0n)w=co.sort((x,y)=>x[0]-y[0]).find(e=>e[1]!==0n)[1]; // symbolic epsilon^(index+1)
    if(w<0n)lower=false;if(w>0n)upper=false;
   }
   for(const [i,j] of [[a,b],[b,c],[c,a]]){if(lower)add(lo,i,j);if(upper)add(hi,i,j)}
  }
 }
 return {dims,facetSets,lo,hi};
}
function edgeInside(E,ids){return [...comb(ids.length,2)].some(([i,j])=>E.has(key(ids[i],ids[j])))}
function greedy(E,n){ // deletion + extension
 let M=Array.from({length:n},()=>new Set);for(const s of E){let [x,y]=s.split(",").map(Number);M[x].add(y);M[y].add(x)}
 let S=new Set(Array.from({length:n},(_,i)=>i)),R=[],dmax=0;
 while(S.size){let best=-1,bd=Infinity;for(const x of S){let d=[...M[x]].filter(y=>S.has(y)).length;if(d<bd){bd=d;best=x}}dmax=Math.max(dmax,bd);S.delete(best);R.push(best)}
 const c=Array(n).fill(-1);for(const x of R.reverse()){let v=0;while([...M[x]].some(y=>c[y]===v))v++;c[x]=v}return {c,dmax};
}
const axis=(k,sg)=>[...Array.from({length:4},(_,j)=>j===k?Z(sg):0n),1n];
function axisChart(k,sg,u,d){let un=dot(u,u),q=d*d+un,ii=0;return [...Array.from({length:4},(_,j)=>j===k?Z(sg)*(d*d-un):2n*d*u[ii++]),q]}
const coordMacro=(q,d)=>axisChart(0,1,bi(q),Z(d));
const axes=[0,1,2,3].flatMap(k=>[axis(k,1),axis(k,-1)]);
const Hcross=[[0,2],[0,3],[1,2],[1,3]];
const Hcap=[[1,3],[2,4]];
const caps=[axis(0,1),coordMacro([0,1,-1],2),coordMacro([0,-1,-1],2),coordMacro([1,0,-2],8),coordMacro([-1,0,-2],8)];
function run(name,macro,h,active,d,origin,wantFar){
 const nodes=[],owner=[],inside=[],L=[],Uall=[];
 for(let i=0;i<macro.length;i++){const us=(active[i]||[[0,0,0]]).map(bi); Uall.push(us);const local=tangentFaceSheets(us);L.push(local);
  us.forEach((u,j)=>{const p=active[i]?axisChart(macro===axes?i>>1:0,macro===axes&&i%2?-1:1,u,Z(d)):macro[i];nodes.push(p);owner.push(i);inside.push(j);
    ok(dot(p.slice(0,4),p.slice(0,4))===p[4]*p[4],"sphere");});
 }
 const HF=new Set(h.map(([a,b])=>key(a,b))),mc=greedy(HF,macro.length);
 const old=facets4(macro);for(const f of old)ok(f.z.length===4&&edgeInside(HF,f.z),"macro facet not covered");
 const color=L.map((l,i)=>{const E=origin?l.lo:new Set([...l.lo,...l.hi]);let g=greedy(E,Uall[i].length);ok(g.dmax<=(origin?5:11),"sheet degeneracy");return g.c;});
 let f=facets4(nodes),crossfac=0,rep=0,anyHiOnly=0,anyLoOnly=0,limit2=0;
 let neg=0,pos=0,singletons=0,more=0,farWitness=false;
 for(const q of f){
  let groups=new Map;for(const k of q.z){let i=owner[k];if(!groups.has(i))groups.set(i,[]);groups.get(i).push(inside[k])}
  if(groups.size<2)continue;
  crossfac++;if(q.z.length>4)more++;
  let colors=new Set(q.z.map(k=>mc.c[owner[k]]+":"+color[owner[k]][inside[k]]));
  ok(colors.size>=2,"monochromatic true facet");
  let repeated=false;
  for(const [i,ids] of groups){
   if(ids.length<2)continue;repeated=true;rep++;const l=L[i];
   if(l.dims>=3)ok(l.facetSets.some(F=>ids.every(j=>F.includes(j))),"first-order common face missing at tested scale");
   const a=edgeInside(l.lo,ids),b=edgeInside(l.hi,ids);
   ok(a||b,"no local sheet witness");if(origin)ok(a,"positive support but no lower edge");if(!a&&b)anyHiOnly++;if(!b&&a)anyLoOnly++;
   const n=q.n;const p=macro[i],h=-n[4];let S=dot(n.slice(0,4),p.slice(0,4))+h*p[4];if(S>0n){pos++;ok(a,"nearest sign")}if(S<0n){neg++;ok(b,"farthest sign")}
   if(wantFar&&i===0&&ids.length===2&&ids.includes(0)&&ids.includes(1)&&groups.has(1)&&groups.has(2)&&!edgeInside(HF,[...groups.keys()])){
    ok(!a&&b&&S<0n,"literal upper-only witness");farWitness=true;
   }
   if(l.dims===1&&ids.length===2)limit2++;
  }
  if(!repeated){singletons++;ok(edgeInside(HF,[...groups.keys()]),"transversal old edge")}
 }
 if(wantFar)ok(farWitness,"special upper-only tetrahedron missing");
 return {name,macro:macro.length,fine:nodes.length,old_facets:old.length,actual_facets:f.length,cross:crossfac,nonsimp_cross:more,transversal:singletons,repeated_macro_events:rep,positive:pos,negative:neg,lower_only:anyLoOnly,upper_only:anyHiOnly,one_dim_pairs:limit2,local_dim:L.filter(q=>q.dims).map(q=>q.dims),sheet_edges:L.map(q=>[q.lo.size,q.hi.size]).filter(x=>x[0]),far_witness:farWitness};
}
const cube=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)cube.push([x,y,z]);
const slab=[];for(let x=-2;x<=2;x++)for(let y=-1;y<=1;y++)slab.push([x,y,1]);
const line=[-6,-4,-2,-1,1,2,6].map(t=>[t,1,2]);
const capvel=[[4,0,0],[-4,0,0],[0,2,0],[0,-2,0],[2,1,0],[2,-1,0],[-2,1,0],[-2,-1,0],[0,0,0],[1,0,0],[-1,0,0],[0,0,-2]];
const banks=[
 run("central_cube",axes,Hcross,{0:cube},256,true,false),
 run("offset_line_and_plane",axes,Hcross,{0:line,2:slab},256,true,false),
 run("offcenter_farthest_diameter",caps,Hcap,{0:capvel},256,false,true),
 run("offcenter_farthest_replication",caps,Hcap,{0:capvel},2048,false,true),
];
for(const b of banks)console.log(JSON.stringify(b));console.log(JSON.stringify({assertions}));