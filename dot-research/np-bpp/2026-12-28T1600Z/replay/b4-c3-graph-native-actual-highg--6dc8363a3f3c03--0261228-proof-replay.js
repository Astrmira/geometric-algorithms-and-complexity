// Predeclared abstract incidence-tree switch controls. No raw inventory.
// Each nonprivate group has 2 or3 row owners; fill each row to 3 choices.
"use strict";
function build(n,nonprivate){
 const groups=nonprivate.map(a=>a.slice()),g0=groups.length,by=Array.from({length:n},()=>[]);
 for(let i=0;i<g0;i++){const g=groups[i];if(g.length<2||g.length>3||new Set(g).size!==g.length)throw Error("group");for(const r of g)by[r].push(i);}
 const deg=by.map(a=>a.length);if(deg.some(d=>d<1||d>3))throw Error("row degree");
 const parent=Array.from({length:n+g0},(_,i)=>i),find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
 for(let g=0;g<g0;g++)for(const r of groups[g]){const a=find(r),b=find(n+g);if(a===b)throw Error("cycle");parent[a]=b;}
 if(new Set(parent.map((_,i)=>find(i))).size!==1)throw Error("not connected");
 const n1=deg.filter(x=>x===1).length,n3=deg.filter(x=>x===3).length,g3=groups.filter(g=>g.length===3).length;
 if(n1!==n3+g3+2)throw Error("leaf identity");
 for(let r=0;r<n;r++)while(by[r].length<3){by[r].push(groups.length);groups.push([r]);}
 const priv=by.map(a=>a.filter(g=>g>=g0));
 const legal=z=>z.length===n&&z.every((g,r)=>by[r].includes(g))&&groups.every((a,g)=>a.every(r=>z[r]===g)||a.every(r=>z[r]!==g));
 return {n,groups,g0,by,deg,n1,n3,g3,priv,legal};
}
function analyze(B,z,checkCube){
 if(!B.legal(z))throw Error("illegal");
 const {n,groups,g0,deg,priv,n1}=B,S=[...new Set(z)],sel=new Set(S);
 const F=[],badGroups=[];
 let A=0,T=0,L=0;
 for(const g of S){
  const R=groups[g],hard=R.filter(r=>deg[r]===3).length;
  if(g<g0&&hard===0)F.push({ids:[g],moves:R.map(r=>[r,priv[r][0]])});
  else if(g>=g0&&priv[R[0]].some(p=>p!==g))F.push({ids:[g],moves:[[R[0],priv[R[0]].find(p=>p!==g)]]});
  else if(g<g0&&hard>0){badGroups.push(g);if(hard>=2)A++;T+=R.filter(r=>deg[r]===2).length;L+=R.filter(r=>deg[r]===1).length;}
 }
 if(n1-L>3*F.length||T+2*A+2>3*F.length||F.length===0)throw Error("leaf charging");
 let U=0,Bad=0;const good=[];
 for(let g=0;g<g0;g++)if(!sel.has(g)){
  U++;const R=groups[g],ids=R.map(r=>z[r]);
  if(new Set(ids).size!==ids.length)throw Error("two incidence");
  let bad=0;const moves=[];
  for(const r of R){const old=groups[z[r]];if(old.some(o=>o!==r&&deg[o]===3)){bad++;continue;}
   moves.push([r,g]);for(const o of old)if(o!==r)moves.push([o,priv[o][0]]);
  }
  Bad+=bad;if(!bad)good.push({ids,moves});
 }
 if(2*U<S.length-1||Bad>T+6*A||Bad>9*F.length||good.length<U-Bad)throw Error("port charging");
 function apply(sw,z0){const w=z0.slice(),seen=new Set();for(const [i,j] of sw.moves){if(seen.has(i)||j===undefined)throw Error("switch");seen.add(i);w[i]=j;}if(!B.legal(w))throw Error("switch not legal");return w;}
 for(const sw of [...F,...good])apply(sw,z);
 const chosen=[],used=new Set();
 for(const sw of good)if(sw.ids.every(x=>!used.has(x))){chosen.push(sw);for(const x of sw.ids)used.add(x);}
 if(16*chosen.length<good.length)throw Error("greedy count");
 const family=F.length>=n/108||n<12?F:chosen;
 if(384*family.length<n)throw Error("cube dimension");
 const touched=new Set();for(const a of family)for(const [i,v] of a.moves){if(touched.has(i))throw Error("disjoint");touched.add(i);}
 if(checkCube&&family.length<=12)for(let mask=0;mask<(1<<family.length);mask++){
  let w=z.slice();for(let i=0;i<family.length;i++)if(mask&(1<<i))w=apply(family[i],w);
 }
 // Apply ALL selected independent flips simultaneously even when huge.
 let all=z.slice();for(const sw of family)all=apply(sw,all);
 return {F:F.length,A,T,Bad,U,good:good.length,greedy:chosen.length,dim:family.length,usedGood:family===chosen};
}
function cater(m){
 const a=[];for(let i=0;i<m-1;i++)a.push([i,i+1]);for(let i=0;i<m;i++)a.push([i,m+i]);a.push([0,2*m],[m-1,2*m+1]);return a;
}
const specs=[
 ["path6",6,Array.from({length:5},(_,i)=>[i,i+1])],
 ["star4",4,[[0,1],[0,2],[0,3]]],
 ["triple-chain7",7,[[0,1,2],[2,3,4],[4,5,6]]],
 ["caterpillar8",8,cater(3)]
];
const out=[];
for(const [name,n,G] of specs){
 const B=build(n,G);let tuples=0,minF=Infinity,maxBad=0,minDim=Infinity,maxGood=0;
 function rec(z){if(z.length===n){if(B.legal(z)){tuples++;const r=analyze(B,z,true);minF=Math.min(minF,r.F);maxBad=Math.max(maxBad,r.Bad);minDim=Math.min(minDim,r.dim);maxGood=Math.max(maxGood,r.good);}return;}
  for(const g of B.by[z.length])rec([...z,g]);
 }rec([]);
 out.push({name,n,tuples,totalAssignments:3**n,minF,maxBad,minCubeDimension:minDim,maxGoodUnselected:maxGood});
}
{
 const m=300,n=2*m+2,B=build(n,cater(m));
 const z=Array(n).fill(-1);
 for(let i=0;i<m;i++){const g=m-1+i;z[i]=g;z[m+i]=g;}
 z[2*m]=B.priv[2*m][0];z[2*m+1]=B.priv[2*m+1][0];
 const r=analyze(B,z,false);
 if(r.F!==2||!r.usedGood)throw Error("large branch");
 out.push({name:"caterpillar602-center-leaf-cover",n,...r});
}
console.log(JSON.stringify(out,null,2));