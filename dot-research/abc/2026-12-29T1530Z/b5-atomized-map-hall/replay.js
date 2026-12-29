"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);},ek=(a,b)=>a<b?a+","+b:b+","+a;
let seed=982143;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const S={randomForests:0,smallComponents:0,atomTrials:0,saturatedTrials:0,saturatedGapChoices:0,distinctSectorPositions:0,leftSectorConflictChecks:0,rightSectorConflictChecks:0,compatibleOutsiderPairs:0,sharedGapDoubleConflictObstructions:0,shrinkingSectorCases:0,threeHubCases:0,strictSpareChecks:0};
for(let t=2;t<=14;t++)for(let it=0;it<230;it++){
 let V=2*t,D=Array.from({length:V},()=>[]),edge=(a,b)=>{D[a].push(b^1);D[b].push(a^1);};
 for(let i=1;i<t;i++)if(rnd(5)!==0)edge(2*i+rnd(2),2*rnd(i)+rnd(2));
 let marked=[...Array(V).keys()].filter(()=>rnd(3)!==0),F=Array.from({length:V},()=>new Set()),PP=new Map();S.randomForests++;
 for(let p of marked){let q=[p^1],par=new Map([[p^1,-1]]);for(let i=0;i<q.length;i++)for(let v of D[q[i]])if(!par.has(v)){par.set(v,q[i]);q.push(v);}ck(!par.has(p),"forced sign");
  for(let r of marked)if(p<r&&par.has(r)){F[p].add(r);F[r].add(p);let s=[];for(let x=r;x!==-1;x=par.get(x))s.push(x);s.reverse();let pp=[p,p^1];for(let j=1;j<s.length;j++)pp.push(s[j]^1,s[j]);PP.set(ek(p,r),pp);}
 }
 let left=new Set(marked);
 while(left.size){
  let Q=[left.values().next().value];left.delete(Q[0]);for(let j=0;j<Q.length;j++)for(let x of F[Q[j]])if(left.delete(x))Q.push(x);
  if(Q.length<2||Q.length>8)continue;S.smallComponents++;
  let QS=new Set(Q),A=Array.from({length:V},()=>new Set());
  for(let p of Q)for(let r of F[p])if(p<r){let P=PP.get(ek(p,r));for(let i=0;i+1<P.length;i++){A[P[i]].add(P[i+1]);A[P[i+1]].add(P[i]);}}
  let nodes=[...Array(V).keys()].filter(x=>A[x].size),m=nodes.reduce((z,x)=>z+A[x].size,0)/2;ck(m===nodes.length-1,"not route tree");
  for(let trial=0;trial<4;trial++){
   let rt=A.map(a=>sh([...a])),u=nodes[0],v=rt[u][0],first=u+">"+v,darts=[];
   do{darts.push([u,v]);let w=rt[v][(rt[v].indexOf(u)+1)%rt[v].length];u=v;v=w;ck(darts.length<=2*m,"contour");}while(u+">"+v!==first);
   let slots=darts.map(([p])=>QS.has(p)?rnd(3):0);
   for(let p of Q)if(!darts.some(([x],j)=>x===p&&slots[j])){let j=darts.findIndex(([x])=>x===p);slots[j]=1+rnd(2);}
   let ev=[],B=[],X=[];
   for(let j=0;j<darts.length;j++){
    let p=darts[j][0];
    if(QS.has(p)){
     for(let k=0;k<=slots[j];k++){X.push(ev.length);ev.push({type:"x",p});if(k<slots[j]){B.push(ev.length);ev.push({type:"b",p});}}
    }ev.push({type:"d",edge:darts[j]});
   }
   let off=rnd(B.length),R=B.slice(off).concat(B.slice(0,off)),atoms=[[]],last=atoms[0];
   for(let j of R){let p=ev[j].p;if(last.length&&(last.some(k=>ev[k].p===p||F[p].has(ev[k].p))||rnd(3)===0)){last=[];atoms.push(last);}last.push(j);}
   if(atoms.length<3)continue;S.atomTrials++;
   let n=atoms.length,idx=new Map(Q.map((p,i)=>[p,i])),owner=new Map();
   for(let i=0;i<n;i++)for(let j of atoms[i])owner.set(j,i);
   let cand=atoms.map((a,i)=>a.flatMap(j=>atoms[(i+1)%n].filter(k=>F[ev[j].p].has(ev[k].p)).map(k=>({j,k,p:ev[j].p,q:ev[k].p}))));
   let full=(1<<Q.length)-1,memo=new Set(),sol=[];
   function seek(i,P,R){
    if(i===n)return P===full&&R===full;
    if(n-i<Q.length-P.toString(2).split("1").length+1)return false;
    let key=i+","+P+","+R;if(memo.has(key))return false;memo.add(key);
    for(let c of cand[i]){let a=1<<idx.get(c.p),b=1<<idx.get(c.q);if(!(P&a)&&!(R&b)){sol[i]=c;if(seek(i+1,P|a,R|b))return true;}}
    sol[i]=null;return seek(i+1,P,R);
   }
   if(!seek(0,0,0))continue;S.saturatedTrials++;
   ck(sol.filter(Boolean).length===Q.length,"wrong saturation");S.saturatedGapChoices+=Q.length;
   function getd(a,b,p){let L=[];for(let j=a;j!==b;j=(j+1)%ev.length)if(ev[j].type==="d"&&ek(...ev[j].edge)===ek(p,p^1))L.push(j);return L;}
   let out=new Map(),inc=new Map();
   for(let i=0;i<n;i++){let c=sol[i];if(!c)continue;ck(!out.has(c.p)&&!inc.has(c.q),"reused endpoint");out.set(c.p,i);inc.set(c.q,i);
    let O=getd(c.j,c.k,c.p),I=getd(c.j,c.k,c.q);ck(O.length===1&&I.length===1,"matching direction count");ck(ev[O[0]].edge[0]===c.p&&ev[I[0]].edge[1]===c.q,"matching dart direction");
   }
   const sector=new Map();
   for(let j of X){
    let a=(j+ev.length-1)%ev.length;while(ev[a].type!=="b")a=(a+ev.length-1)%ev.length;
    let b=(j+1)%ev.length;while(ev[b].type!=="b")b=(b+1)%ev.length;
    let U=owner.get(a),W=owner.get(b),p=ev[j].p;if(U===W)continue;ck(W===(U+1)%n,"nonadjacent atoms");S.distinctSectorPositions++;
    let l=false,r=false;
    for(let z of atoms[U])if(F[p].has(ev[z].p)){
     l=true;S.leftSectorConflictChecks++;let I=getd(z,j,p);ck(I.length===1&&ev[I[0]].edge[1]===p,"left entrant dart");
     let i=inc.get(p);ck(i===U&&sol[i].q===p&&getd(sol[i].j,sol[i].k,p).includes(I[0]),"left conflict not charged to A->B");
    }
    for(let z of atoms[W])if(F[p].has(ev[z].p)){
     r=true;S.rightSectorConflictChecks++;let O=getd(j,z,p);ck(O.length===1&&ev[O[0]].edge[0]===p,"right exiting dart");
     let i=out.get(p);ck(i===U&&sol[i].p===p&&getd(sol[i].j,sol[i].k,p).includes(O[0]),"right conflict not charged to A->B");
    }
    let key=a+","+b;if(!sector.has(key))sector.set(key,[]);sector.get(key).push({p,l,r});
   }
   for(let L of sector.values())for(let a of L)for(let b of L){if(F[a.p].has(b.p)){if(a.l&&b.r)S.sharedGapDoubleConflictObstructions++;continue;}S.compatibleOutsiderPairs++;ck(!a.l||!b.r,"feasible outsider conflicts both sector endpoints");}
  }
 }
}
// Finite linear arc shrinking: previous left endpoint a=0 is a neighbor
// of g'; its cyclic wrap sector necessarily contains that endpoint.
for(let n=3;n<=12;n++)for(let mask=1;mask<(1<<(n-1));mask++){
 let A=[0,...[...Array(n-1).keys()].filter(i=>mask>>i&1).map(i=>i+1)];
 for(let j=0;j<A.length;j++){let a=A[j],b=A[(j+1)%A.length];if(a===0||b===0)continue;ck(a<b&&b-a+1<n,"not strict subarc");S.shrinkingSectorCases++;}
}
// Three-main-hub counts: within-bundle failures L, two exterior hexes with
// d D-insertions; each hex has ext charges+aux literals at least three.
for(let A=2;A<=7;A++)for(let B=2;B<=7;B++)for(let C=2;C<=7;C++)for(let d=0;d<=2;d++){
 let n=A+B+C+d,m=A+B+C-3;
 for(let L=0;L<=m;L++)for(let t0=0;t0<=3;t0++)for(let t1=0;t1<=3;t1++){
  if(d>=1&&t0!==3||d===2&&t1!==3)continue;
  let auxMin=t=>t===3?0:t===0?3:2,Qmain=m-L+t0+t1,Qaux=2*L+auxMin(t0)+auxMin(t1);
  ck(Qmain+Qaux-n>=3-d+L,"three-hub spare");S.threeHubCases++;if(3-d+L>0)S.strictSpareChecks++;
 }
}
console.log(JSON.stringify(S,null,2));