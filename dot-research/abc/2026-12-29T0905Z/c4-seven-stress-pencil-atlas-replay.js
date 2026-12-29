"use strict";

function scanAll(atlas){
let tris=[];for(let c=2;c<7;c++)for(let a=0;a<c-1;a++)for(let b=a+1;b<c;b++)tris.push([a,b,c]);
const idx=new Map(tris.map((t,i)=>[t.join(""),i]));
const pop=m=>m.toString(2).replaceAll("0","").length;
const bits=m=>[0,1,2,3,4,5,6].filter(i=>m>>i&1);
const comb=(a,k)=>k===0?[[]]:a.flatMap((v,i)=>comb(a.slice(i+1),k-1).map(t=>[v,...t]));
const all=[0,1,2,3,4,5,6];
function scan(at){
 const code=BigInt(at.rep[0])+(BigInt(at.rep[1])<<20n);
 const sg=(a,b,c)=>{const p=[a,b,c];let inv=+(a>b)+ +(a>c)+ +(b>c);return (Number(code>>BigInt(idx.get(p.sort((a,b)=>a-b).join("")))&1n)*2-1)*(inv%2?-1:1)};
 const inside=(p,a,b,c)=>{const s=sg(a,b,c);return sg(a,b,p)===s&&sg(b,c,p)===s&&sg(c,a,p)===s};
 const proper=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&sg(a,b,c)!==sg(a,b,d)&&sg(c,d,a)!==sg(c,d,b);
 let sup=[];for(let m=0;m<128;m++)if(pop(m)>=4){let v=bits(m),good=true;for(const t of comb(v,3))for(let p=0;p<7;p++)if(!t.includes(p)&&inside(p,...t))good=false;if(good){let he=comb(v,2).filter(([a,b])=>v.filter(c=>c!==a&&c!==b).every((c,_,xs)=>sg(a,b,c)===sg(a,b,xs[0])));if(v.length!==4)throw Error("5 face");sup.push({m,v,he})}}
 const compatible=(A,B)=>{let inter=bits(A.m&B.m);if(inter.length>2)return false;if(inter.length===2){let [a,b]=inter;let av=A.v.filter(c=>c!==a&&c!==b),bv=B.v.filter(c=>c!==a&&c!==b);let sa=sg(a,b,av[0]);if(!av.every(c=>sg(a,b,c)===sa)||!bv.every(c=>sg(a,b,c)===-sa))return false}if(A.he.some(e=>B.he.some(f=>proper(...e,...f))))return false;return true};
 const tangentCompatible=(p,A,B,oppositeSide)=>{let a=A.v.filter(i=>i!==p),b=B.v.filter(i=>i!==p),union=[...new Set(a.concat(b))];for(let q of union)for(let side of [1,-1]){const ss=i=>i===q?side:sg(p,q,i);if(a.every(i=>ss(i)===ss(a[0]))&&b.every(i=>ss(i)===ss(b[0]))&&((ss(a[0])!==ss(b[0]))===oppositeSide))return true}return false};
 let G=new Map();for(let q of comb(all,4)){let [a,b,c,d]=q;for(let [e,f] of [[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]])if(proper(...e,...f)){let x=e.join(""),y=f.join("");if(!G.has(x))G.set(x,[]);if(!G.has(y))G.set(y,[]);G.get(x).push(y);G.get(y).push(x)}}
 let cc=new Map(),parts=[];for(const k of G.keys())if(!cc.has(k)){let id=parts.length,verts=[];cc.set(k,[id,0]);let todo=[k];while(todo.length){let v=todo.pop();verts.push(v);for(let w of G.get(v)){if(!cc.has(w)){cc.set(w,[id,cc.get(v)[1]^1]);todo.push(w)}else if(cc.get(w)[1]===cc.get(v)[1])throw Error("nonbip")}}parts.push(verts)}
 const familyFor=(S)=>{let fam=[];function rec(xs,start){fam.push(xs);if(xs.length===4)return;for(let i=start;i<S.length;i++)if(xs.every(T=>compatible(T,S[i])))rec(xs.concat([S[i]]),i+1)}rec([],0);return fam};
 let out={j:at.j,canon:at.canon,sup:sup.length,numColors:2**(parts.length-1),basic:0,valid:0,byF:{},colors:[],examples:[]};
 for(let mask=0;mask<2**(parts.length-1);mask++){
 let own=[[],[]];for(let [k,[i,c]] of cc){let bit=i===0?0:(mask>>(i-1))&1;own[c^bit].push([...k].map(Number))}
 let allowed=own.map(O=>sup.filter(S=>!S.he.some(e=>O.some(f=>proper(...e,...f)))));let [FA,FB]=allowed.map(familyFor);let valid=0,basic=0,byF={};
 for(let A of FA)for(let B of FB){
 let R=A.concat(B),k=R.length;if(k<4)continue;let loads=Array(7).fill(0);for(let S of R)for(let v of S.v)loads[v]++;if(loads.includes(1))continue;let ok=true,ok2=true;
 for(let x=0;x<k;x++)for(let y=x+1;y<k;y++){let S=R[x],T=R[y],inter=bits(S.m&T.m),ts=inter.filter(v=>loads[v]===2),t=ts.length;if(x<A.length&&y<A.length||x>=A.length&&y>=A.length){if(t&&(inter.length!==1))ok=false}else if(inter.length+t>4)ok=false;
 if(t>=2||ts.some(p=>{let mx=x<A.length?0:1,my=y<A.length?0:1;let wins=(F,m)=>own[m].some(e=>e.includes(p)&&e.every(q=>F.v.includes(q))&&!F.he.some(h=>h[0]===e[0]&&h[1]===e[1]));return !tangentCompatible(p,S,T,wins(S,mx)===wins(T,my));}))ok2=false;
 }
 if(!ok)continue;basic++;if(!ok2)continue;
 let equilibrium=true;
 for(let p=0;p<7;p++)if(loads[p]>=2){
  const incident=[];
  for(let x=0;x<R.length;x++)if(R[x].v.includes(p)){
   let F=R[x],m=x<A.length?0:1;
   let win=own[m].some(e=>e.includes(p)&&e.every(q=>F.v.includes(q))&&!F.he.some(h=>h[0]===e[0]&&h[1]===e[1]));
   let rays=F.v.filter(q=>q!==p).map(q=>[q,win?1:-1]);incident.push(rays)
  }
  const cr=(a,b)=>a[0]===b[0]?0:sg(p,a[0],b[0])*a[1]*b[1];
  let cones=incident.map(rays=>{for(let u of rays)for(let v of rays)if(cr(u,v)>0&&rays.every(w=>cr(u,w)>=0&&cr(w,v)>=0))return [u,v];throw Error("no cone")});
  if(incident.flat().some(w=>cones.every(([u,v])=>cr(u,w)>=0&&cr(w,v)>=0))) {equilibrium=false;break}
 }
 if(!equilibrium)continue;
 const impossiblePencil=T=>{
  for(const [U,V,W] of comb(T,3)){
   const pairs=[bits(U.m&V.m),bits(V.m&W.m),bits(W.m&U.m)];
   if(pairs.some(x=>x.length!==2)||new Set(pairs.flat()).size!==6)continue;
   const O=all.find(i=>!pairs.flat().includes(i));
   for(let mask=0;mask<8;mask++){
    const outer=pairs.map((p,i)=>p[(mask>>i)&1]),inner=pairs.map((p,i)=>p[1-((mask>>i)&1)]);
    if(!inside(O,...outer)||!inner.every(p=>inside(p,...outer)))continue;
    const signs=outer.map((p,i)=>sg(O,inner[i],p));
    if(signs.every(x=>x===signs[0]))return true;
   }
  }
  return false;
 };
 if(impossiblePencil(A)||impossiblePencil(B))continue;
 valid++;byF[k]=(byF[k]||0)+1;out.byF[k]=(out.byF[k]||0)+1;out.examples.push([mask,A.map(S=>S.m),B.map(S=>S.m),loads])
 }
 out.basic+=basic;out.valid+=valid;out.colors.push({mask,allowed:allowed.map(x=>x.length),basic,valid,byF})
 }return out;
}let res=atlas.map(scan);return res;
}
const ATLAS=[{"j":0,"canon":"33813248","rep":[15,31744]},{"j":1,"canon":"33800252","rep":[15,32191]},{"j":2,"canon":"33800254","rep":[15,32255]},{"j":3,"canon":"33786912","rep":[31,24576]},{"j":4,"canon":"34071040","rep":[31,28672]},{"j":5,"canon":"34075392","rep":[31,31744]},{"j":6,"canon":"34047479","rep":[31,32027]},{"j":7,"canon":"34062392","rep":[31,32031]},{"j":8,"canon":"33785077","rep":[63,24576]},{"j":9,"canon":"34571260","rep":[63,28672]},{"j":10,"canon":"34062398","rep":[127,24576]},{"j":11,"canon":"34062398","rep":[127,32031]},{"j":12,"canon":"34586680","rep":[127,32255]},{"j":13,"canon":"34571260","rep":[142,32767]},{"j":14,"canon":"33800252","rep":[174,30720]},{"j":15,"canon":"34062392","rep":[174,31136]},{"j":16,"canon":"34047479","rep":[174,31152]},{"j":17,"canon":"33786912","rep":[174,31163]},{"j":18,"canon":"34071040","rep":[174,31167]},{"j":19,"canon":"34075392","rep":[174,31231]},{"j":20,"canon":"33800254","rep":[190,30720]},{"j":21,"canon":"35619836","rep":[254,31231]},{"j":22,"canon":"34046974","rep":[254,32767]},{"j":23,"canon":"33785077","rep":[396,32240]},{"j":24,"canon":"33785335","rep":[396,32254]},{"j":25,"canon":"34586680","rep":[396,32255]},{"j":26,"canon":"34046974","rep":[428,31200]},{"j":27,"canon":"33791040","rep":[428,31216]},{"j":28,"canon":"50577470","rep":[508,31231]},{"j":29,"canon":"50577470","rep":[511,24576]},{"j":30,"canon":"35619836","rep":[881,28671]}];
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(scanAll(ATLAS),null,2));
