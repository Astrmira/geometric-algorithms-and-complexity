'use strict';
// Standalone: common-guard candidate blocks on segment/triangle/polygon query cells.
// Original integer coordinates, per-vertex rational radii, exact rational queries.
const bi=BigInt,sg=x=>x<0n?-1:x>0n?1:0;
function leExpanded(y,x,r,d){let v=d*d*(y-x)-4n*r*r;return v<=0n||v*v<=16n*r*r*d*d*x;}
function chartAt(P,v,r,d){
 let val=P.map(p=>p.reduce((s,a,h)=>s+(a-v[h])**2n,0n)),ord=P.map((_,i)=>i).sort((a,b)=>sg(val[a]-val[b])||a-b),groups=[],grp=Array(P.length),start=0,e=0;
 for(let w=0;w<ord.length;){let y=val[ord[w]];start=w;while(w<ord.length&&val[ord[w]]===y)grp[ord[w++]]=groups.length;
 while(e<ord.length&&leExpanded(val[ord[e]],y,r,d))e++;
 groups.push({a:start,b:w,e,rr:y});}
 return{ord,grp,groups,val};}
function make(P0,V0,radii,k){
 let P=P0.map(p=>p.map(bi)),V=V0.map(v=>v.map(bi));if(!P.length||!V.length||V.length!==radii.length||!Number.isInteger(k)||k<1||k>P.length)throw Error('bad sizes');
 if(P.concat(V).some(p=>p.length!==P[0].length))throw Error('wrong dimensions');
 let R=radii.map(z=>[bi(z[0]),bi(z[1])]);if(R.some(([r,d])=>r<0n||d<=0n))throw Error('bad radius');
 let rows=V.map((v,j)=>chartAt(P,v,...R[j]));return{P,V,R,k,rows};}
function finish(T,G){
 let cuts=T.rows.map(z=>G.reduce((n,i)=>Math.max(n,z.grp[i]),-1)),set=new Set;
 for(let v=0;v<T.rows.length;v++){let r=T.rows[v],n=r.groups[cuts[v]].e;for(let j=0;j<n;j++)set.add(r.ord[j]);}
 return{guards:G,ids:[...set].sort((a,b)=>a-b),cuts,perVertex:cuts.map((g,j)=>T.rows[j].groups[g].e)};}
function minimax(T){
 let scores=T.P.map((_,i)=>T.rows.reduce((z,r)=>Math.max(z,r.groups[r.grp[i]].e),0));
 let ids=T.P.map((_,i)=>i).sort((a,b)=>scores[a]-scores[b]||a-b),B=scores[ids[T.k-1]],G=ids.slice(0,T.k);
 return {...finish(T,G),maxFootprint:B};}
function bestSegment(T){
 if(T.rows.length!==2)throw Error('segment only');let [l,r]=T.rows,n=T.P.length,a1=-1,b1=r.groups.length-1,
 nt=l.groups.length,hits=0,rCount=Array(r.groups.length).fill(0),inL=Array(n).fill(false),inR=Array(n).fill(true),esz=n,lp=0,rp=n,best=n+1,out=null;
 for(let a=0;a<nt;a++){let g=l.groups[a];for(let u=g.a;u<g.b;u++){let id=l.ord[u],br=r.grp[id];rCount[br]++;if(br<=b1)hits++;}
 while(lp<g.e){let id=l.ord[lp++];if(!inR[id])esz++;inL[id]=true;}
 if(hits<T.k)continue;
 while(b1>0&&hits-rCount[b1]>=T.k){hits-=rCount[b1--];}
 let to=r.groups[b1].e;while(rp>to){let id=r.ord[--rp];if(!inL[id])esz--;inR[id]=false;}
 if(esz<best){best=esz;out=[a,b1];} }
 if(!out)throw Error('missing feasible full balls');
 let G=[];for(let i=0;i<n&&G.length<T.k;i++)if(l.grp[i]<=out[0]&&r.grp[i]<=out[1])G.push(i);
 let block=finish(T,G);if(block.ids.length!==best)throw Error('optimizer mismatch');
 return{...block,optimalUnion:best};}
function query(T,block,qNum,den,weights){
 let q=qNum.map(bi),m=bi(den),W=weights.map(bi),D=T.P[0].length;
 if(q.length!==D||m<=0n||W.length!==T.V.length||W.some(x=>x<0n))throw Error('bad query/witness');
 let tot=W.reduce((s,x)=>s+x,0n);if(!tot)throw Error('empty convex combination');
 let B=Array(D).fill(0n),rr=0n,rd=1n;
 for(let v=0;v<W.length;v++){for(let j=0;j<D;j++)B[j]+=T.V[v][j]*W[v];let [r,d]=T.R[v];rr=rr*d+W[v]*r*rd;rd*=d;}
 let d2=q.reduce((s,x,j)=>s+(x*tot-B[j]*m)**2n,0n);
 // After multiplying squared inequality by (m*tot*rd)^2, tot cancels on RHS.
 if(d2*rd*rd>m*m*rr*rr)return{certified:false,ids:null,reads:0};
 let vals=new Map(block.ids.map(i=>[i,T.P[i].reduce((s,x,j)=>s+(q[j]-m*x)**2n,0n)]));
 let out=block.ids.slice().sort((a,b)=>sg(vals.get(a)-vals.get(b))||a-b).slice(0,T.k);
 return{certified:true,ids:out,reads:vals.size};}
function prune(T,block){
 let keep=[],discard=[],pairs=0;
 for(let j of block.ids){let better=[];
  for(let i of block.ids){if(i===j)continue;let d2=T.P[i].reduce((s,x,h)=>s+(x-T.P[j][h])**2n,0n),dominates=true;pairs++;
   for(let v=0;v<T.rows.length;v++){let delta=T.rows[v].val[j]-T.rows[v].val[i],[r,d]=T.R[v];
    if(delta<0n){dominates=false;break;}let c=sg(d*d*delta*delta-4n*r*r*d2);
    if(c<0||!c&&i>j){dominates=false;break;}}
   if(dominates)better.push(i);if(better.length===T.k)break;
  }if(better.length===T.k)discard.push({id:j,dominators:better});else keep.push(j);}
 return{...block,ids:keep,discard,testedPairs:pairs};
}
module.exports={make,minimax,bestSegment,query,finish,prune,leExpanded};