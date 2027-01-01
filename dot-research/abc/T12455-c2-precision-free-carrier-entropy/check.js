"use strict";
const K=64,s=25,M=18,r=800,shift=1500,pointMap=new Map(),points=[],cols=[],groups=[];
let out={balls:M,colors:K,supports:0,distinctPoints:0,actualBallSigns:0,pairOverlapChecks:0,robustDeletionChecks:0,eligibleMarks:0,separatorChecks:0,balancedNodes:0,referenceTriples:0,crossColorChecks:0,sharedCrossMarks:0};
function xy(g){return [(2*(g%8)-7)*6,(2*Math.floor(g/8)-7)*6];}
function pt(x,y,z){let key=[x,y,z].join(",");if(pointMap.has(key))return pointMap.get(key);let id=points.length;pointMap.set(key,id);points.push({x,y,z});return id;}
function marker(i,g){let [x,y]=xy(g);return pt(x,y,i*shift+shift/2);}
for(let i=0;i<M;i++){
 let S=new Set(),B=[];groups.push(B);
 for(let g=0;g<K;g++){
  const [x,y]=xy(g),P=[],eligible=[];
  for(let dx of [-2,2])for(let dy of [-2,2])for(let dz=-2;dz<=2;dz++)P.push(pt(x+dx,y+dy,i*shift+dz));
  let slots=5;
  if(i>0&&g===(i-1)%K){let v=marker(i-1,g);P.push(v);eligible.push(v);slots--;}
  if(i<M-1&&g===i%K){let v=marker(i,g);P.push(v);eligible.push(v);slots--;}
  for(let z=0;z<slots;z++){let v=pt(x,y,i*shift+10+z);P.push(v);eligible.push(v);}
  if(P.length!==s||new Set(P).size!==s||eligible.length!==5)throw Error("support cardinality");
  for(let v of P){if(S.has(v))throw Error("disjoint colors");S.add(v);}
  B.push({P,eligible,x,y});out.supports+=P.length;out.eligibleMarks+=eligible.length;
  // Exhaust all deletions of at most two supports; all four projected corners remain.
  for(let a=-1;a<s;a++)for(let b=-1;b<a;b++){
   let corners=new Set();for(let h=0;h<s;h++)if(h!==a&&h!==b){
    const p=points[P[h]];if(Math.abs(p.x-x)===2&&Math.abs(p.y-y)===2)corners.add([p.x-x,p.y-y].join(","));
   }
   if(corners.size!==4)throw Error("robust cell");out.robustDeletionChecks++;
  }
  for(let h=0;h<s;h++){
   if(P.filter((_,j)=>j!==h).length!==s-1)throw Error("single deletion");
  }
 }
 cols.push(S);
}
out.distinctPoints=points.length;
for(let i=0;i<M;i++)for(let p=0;p<points.length;p++){
 const a=points[p],inside=a.x*a.x+a.y*a.y+(a.z-i*shift)**2<r*r;
 if(inside!==cols[i].has(p))throw Error("actual sphere mismatch");out.actualBallSigns++;
}
for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
 const shared=[...cols[i]].filter(p=>cols[j].has(p));
 if(shared.length!==(j===i+1?1:0))throw Error("overlap");out.pairOverlapChecks++;
 const A=(i+j)*shift/2;
 for(const p of cols[i])if(!cols[j].has(p)&&points[p].z>=A)throw Error("separator I");else out.separatorChecks++;
 for(const p of cols[j])if(!cols[i].has(p)&&points[p].z<=A)throw Error("separator J");else out.separatorChecks++;
}
function node(a,b){
 if(b-a<6)return;out.balancedNodes++;
 const t=Math.floor((a+b)/2),B=t-2,C=t-1,D=t,E=t+1;
 if(B<a||E>=b)return;
 const U=(D+E-B-C)*shift/2;if(U<=0)throw Error("fixed difference");out.referenceTriples+=2*K;
 for(let L=a;L<B;L++)for(let R=E+1;R<b;R++)for(let g=0;g<K;g++){
  out.crossColorChecks++;
  let shared=groups[L][g].eligible.filter(p=>groups[R][g].eligible.includes(p));
  for(let p of shared){
   out.sharedCrossMarks++;
   const endpoint=cols[B].has(p)||cols[E].has(p);
   const bad1=groups[B][g].P.filter(v=>cols[L].has(v)||cols[C].has(v)).length>2;
   const bad2=groups[E][g].P.filter(v=>cols[D].has(v)||cols[R].has(v)).length>2;
   const fixed=groups[C][g].P.filter(v=>cols[B].has(v)||cols[D].has(v)).length>2
         ||groups[D][g].P.filter(v=>cols[C].has(v)||cols[E].has(v)).length>2;
   if(!endpoint&&!bad1&&!bad2&&!fixed)throw Error("nonexception cross");
  }
 }
 node(a,t);node(t,b);
}
node(0,M);
console.log(JSON.stringify(out,null,2));
