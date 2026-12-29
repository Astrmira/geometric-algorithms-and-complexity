"use strict";
function audit(S){
 const P=S.P.map(p=>p.map(BigInt)),n=P.length,all=(1<<n)-1,N=P.map(p=>p.reduce((a,b)=>a+b*b,0n)),X=P.map(p=>[1n,...p]);
 const ok=(b,msg)=>{if(!b)throw Error(S.key+" "+msg)};
 const cmp=(a,b)=>a-b,sort=x=>[...x].sort(cmp),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),size=m=>{let r=0;for(;m;m&=m-1)r++;return r},ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i));
 const list=Array.from({length:5},()=>[]);for(let m=1;m<=all;m++){let k=size(m);if(k<=4)list[k].push(m)}
 const faces=(m,k)=>list[k].filter(x=>(x&m)===x);
 // Independent Laplace determinants and Cramer affine interpolation (not lifted 5-row circuit enumeration).
 function det(rows){if(rows.length===1)return rows[0][0];let d=0n;for(let j=0;j<rows.length;j++)d+=(j&1?-1n:1n)*rows[0][j]*det(rows.slice(1).map(r=>r.filter((_,i)=>i!==j)));return d}
 function cramer(M,target){let D=det(M);ok(D!==0n,"affine rank");let Z=M[0].map((_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?target[i]:x))));if(D<0n){D=-D;Z=Z.map(x=>-x)}return [D,Z]}
 function ev(Z,p){return p.reduce((z,x,j)=>z+x*Z[j],0n)}
 const spheres=new Map(),traces=new Map(),tetra=new Set;let rawComparisons=0,strictComparisons=0;
 for(let m of list[4]){
  let I=ids(m),M=I.map(i=>X[i]),[D,Z]=cramer(M,I.map(i=>N[i])),values=X.map((p,i)=>ev(Z,p)-D*N[i]),pos=0,ties=0;
  values.forEach((x,i)=>{rawComparisons++;if(x>0n)pos|=1<<i;else if(!x)ties|=1<<i});
  ok(ties===m,"unexpected sphere tie");spheres.set(m,pos);if(!pos)tetra.add(m);
  if(size(pos)>3)continue;
  for(let b=m;;b=(b-1)&m){
   let T=pos|b;if((size(T)===2||size(T)===3)&&!traces.has(T)){
    let [D2,W]=cramer(M,I.map(i=>T&(1<<i)?1n:-1n));ok(D===D2,"correction determinant");
    let K=1n;for(let p of X){let a=ev(W,p);if(a<0n)a=-a;if(K<=a)K=a+1n}
    let Q=Z.map((z,j)=>K*z+W[j]),E=K*D;
    ok(Q.slice(1).reduce((sum,x)=>sum+x*x,0n)+4n*E*Q[0]>0n,"positive radius squared");
    for(let i=0;i<n;i++){let val=ev(Q,X[i])-E*N[i];strictComparisons++;ok((T&(1<<i))?val>0n:val<0n,"bad explicit sphere");}
    traces.set(T,m);
   }
   if(!b)break;
  }
 }
 const edgeSet=T=>new Set([...T].flatMap(t=>faces(t,2))),E=edgeSet(tetra),pair=[...traces.keys()].filter(m=>size(m)===2),trip=[...traces.keys()].filter(m=>size(m)===3),path=[],clique=[];
 ok(same(sort(tetra),sort(S.full)),"full tetra inventory");
 ok(same(sort(E),sort(pair))&&E.size===S.edgeCount,"pair inventory");
 for(let m of trip){let e=faces(m,2).filter(x=>E.has(x)).length;ok(e===2||e===3,"triple disconnect");(e===2?path:clique).push(m)}
 ok(trip.length===S.triples&&path.length===S.paths&&clique.length===S.clique,"triple counts");
 ok(same(sort(new Set([...tetra].flatMap(t=>faces(t,3)))),sort(clique)),"Delaunay clique traces");
 const hull=new Set;for(let m of list[3]){let I=ids(m),sgn=[];for(let j=0;j<n;j++)if(!(m&(1<<j))){let v=det([...I,j].map(i=>X[i]));ok(v!==0n,"coplanarity");sgn.push(v>0n)}
 if(sgn.every(s=>s===sgn[0]))for(let i of I)hull.add(i)}
 ok(same(sort(hull),S.hull),"hull");
 function faceCounts(T){let M=new Map();for(let t of T)for(let f of faces(t,3))M.set(f,(M.get(f)||0)+1);return M}
 let cavity=0,completion=0,edgeChecks=0,separatorChecks=0;
 for(let v=0;v<n;v++)if(!hull.has(v)){
  let R=S.interior.find(x=>x.v===v);ok(!!R,"missing interior");
  let bit=1<<v,star=[...tetra].filter(t=>t&bit),link=star.map(t=>t^bit),L=edgeSet(link),V=ids(link.reduce((a,b)=>a|b,0)),deg=V.map(i=>[i,[...L].filter(e=>e&(1<<i)).length]),n3=deg.filter(x=>x[1]===3).length,n4=deg.filter(x=>x[1]===4).length,min=Math.min(...deg.map(x=>x[1])),d=V.length;
  let after=[...spheres].filter(([m,p])=>!(m&bit)&&!(p&~bit)).map(x=>x[0]);let F=after.filter(t=>!tetra.has(t));let G=faceCounts(F),boundary=[...G].filter(x=>x[1]===1).map(x=>x[0]),inside=[...G].filter(x=>x[1]===2).map(x=>x[0]),newE=[...edgeSet(after)].filter(e=>!E.has(e)),c=newE.length;
  let complete=path.filter(m=>(m&bit)&&!E.has(m^bit)).map(m=>m^bit);
  ok(after.length>=tetra.size-star.length&&[...tetra].filter(t=>!(t&bit)).every(t=>after.includes(t)),"outside tetra survival");
  ok(same(sort(complete),sort(newE))&&same(sort(newE),sort(R.newEdges)),"pair completion");completion+=c;
  ok(same(sort(boundary),sort(link))&&same(sort(link),sort(R.link))&&same(sort(F),sort(R.newTmask)),"fill and link");
  const degree=F.map(t=>inside.filter(f=>(t&f)===f).length),leaves=degree.filter(e=>e===1).length;let q=size(newE.reduce((a,b)=>a|b,0)),s=0;for(let i=0;i<c;i++)for(let j=0;j<i;j++)if(newE[i]&newE[j])s++;
  let sigma=list[3].filter(t=>faces(t,2).every(e=>L.has(e))&&!link.includes(t)).length,sf=inside.filter(t=>faces(t,2).every(e=>L.has(e))).length;
  let rank=inside.length-F.length+1,dualType=null;if(c===2&&min>=4)dualType=["dumbbell","figure-eight","theta"][F.filter(t=>newE.every(e=>(t&e)===e)).length];
  for(let [key,value] of Object.entries({d,c,min,degrees:deg,n3,n4,q,s,sigma,sf,dualType,oldStar:star.length,newT:F.length,internal:inside.length,dualRank:rank,leaves}))ok(same(R[key],value),"stat "+key);
  ok(rank===c&&F.length===d-3+c&&inside.length===d-4+2*c,"Euler");
  ok(sf<=sigma&&d-n3-n4<=q+2*s+3*sf&&q+2*s<=(c?c*c+1:0),"separator and endpoint bound");separatorChecks++;
  for(let e of newE){let sub=F.filter(t=>(t&e)===e),subFaces=faceCounts(sub),A=[...subFaces].filter(([f,z])=>z===1&&G.get(f)===2).length,k=sub.length;
   let r=R.edgeStats.find(z=>z.e===e);ok(!!r&&r.k===k&&r.A===A,"edge star counts");ok(k<=2*A+n4&&A<=2*c-2+n3,"edge star inequalities");edgeChecks++;
  }
  ok(c>2||min<=4,"rank2 small degree");if(c===0)ok(min<=3,"stacked");if(c===1&&min>=4)ok(n4>=d-2,"suspension");cavity++;
 }
 ok(cavity===S.interior.length,"interior count");
 return {key:S.key,spheres:spheres.size,rawComparisons,traces:traces.size,strictComparisons,cavity,completion,edgeChecks,separatorChecks};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),data=JSON.parse(fs.readFileSync(process.argv[2]||"certificate.json","utf8"));console.log(JSON.stringify(data.map(audit),null,2));}