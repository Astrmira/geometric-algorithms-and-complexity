'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const normV=v=>{let g=v.reduce((a,b)=>gcd(a,b),0n);return g?v.map(x=>x/g):v};
const pt=v=>{v=normV(v);assert(v[2]!==0n,'finite point');return v[2]<0n?v.map(x=>-x):v;};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const sub=(a,b)=>a.map((x,i)=>x-b[i]),key=v=>v.map(String).join(','),same=(a,b)=>key(a)===key(b);
const rat=(a,b)=>{assert(b!==0n);const g=gcd(a,b);a/=g;b/=g;if(b<0n){a=-a;b=-b;}return[a,b];};
const cmp=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t<0n?-1:t>0n?1:0;},mid=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],2n*a[1]*b[1]),xr=p=>rat(p[0],p[2]);
const square=[[-1n,-1n,1n],[1n,-1n,1n],[1n,1n,1n],[-1n,1n,1n]],edges=square.map((p,i)=>normV(cross(p,square[(i+1)%4])));
const clean=P=>{
 let Q=[];for(let p of P){p=pt(p);if(!Q.length||!same(p,Q[Q.length-1]))Q.push(p);}
 if(Q.length>1&&same(Q[0],Q[Q.length-1]))Q.pop();
 let changed=true;while(changed&&Q.length>=3){changed=false;for(let i=0;i<Q.length;i++)if(dot(cross(Q[(i+Q.length-1)%Q.length],Q[i]),Q[(i+1)%Q.length])===0n){Q.splice(i,1);changed=true;break;}}
 return Q.length>=3?Q:[];
};
function clip(P,L){let Q=[];for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length],fa=dot(L,a),fb=dot(L,b);if(fa>=0n)Q.push(a);if((fa<0n&&fb>0n)||(fa>0n&&fb<0n))Q.push(pt(cross(cross(a,b),L)));}
 return clean(Q);
}
let seed=231931,ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const res={banks:[],chartSampleBanks:0,polygonCells:0,trapezoids:0,distinctCells:0,appearanceChecks:0,overlapGroupCells:0,coincidentLineGroups:0,maxCellsPerSampleRatio:0,strictDirections:0,treePrefixTraces:0,weightedCutBanks:0,weightedCuts:0,anchorChecks:0,anchorRootChecks:0,anchorEndChecks:0,wholeMarkers:0,heavyLeafMarks:0,exactWeightedThinningChecks:0};
function makeTree(spec,nodes,leaves,par=null){
 let v={id:nodes.length,par,children:[],mask:0};nodes.push(v);
 if(typeof spec==='number'){v.label=leaves.length;v.mask=1<<v.label;v.w=spec;leaves.push(v);return v;}
 for(const [a,child] of spec){let w=makeTree(child,nodes,leaves,v);v.children.push({a:a.map(BigInt),v:w});v.mask|=w.mask;}
 return v;
}
function pairDirection(s,t){let x=s,y=t;let A=[];while(x){A.push(x);x=x.par;}while(y&&!A.includes(y))y=y.par;assert(y,'lca');let lca=y;let a=s,b=t;while(a.par!==lca)a=a.par;while(b.par!==lca)b=b.par;return sub(lca.children.find(z=>z.v===b).a,lca.children.find(z=>z.v===a).a);}
function Lof(D,axis,sign){let o=[0,1,2].filter(i=>i!==axis);return normV([D[o[0]],D[o[1]],D[axis]*BigInt(sign)]);}
const maskMass=(m,L)=>L.reduce((s,v)=>s+((m&v.mask)?v.w:0),0),pc=m=>{let k=0;while(m){m&=m-1;k++;}return k;};
function audit(spec,name){
 let nodes=[],leaves=[];let root=makeTree(spec,nodes,leaves),m=leaves.length,all=(1<<m)-1;
 const b=Math.max(...nodes.map(v=>v.children.length));
 let sumAppear=0;const W=BigInt(maskMass(all,leaves)),P1=[],P2=[];for(let S=0;S<=all;S++){let a=1n,b=1n;for(let v of leaves){let w=BigInt(v.w);if(S&v.mask){a*=2n**w-1n;b*=4n**w-3n**w;}else b*=3n**w;}P1.push(a);P2.push(b);}
 for(let axis=0;axis<3;axis++)for(let sign of [-1,1]){
  let D=leaves.map(s=>leaves.map(t=>s===t?null:Lof(pairDirection(s,t),axis,sign)));
  let states=new Map();
  function cell(s,l,r,bot,top,S){
   const id=[s,key(l),key(r),key(bot),key(top)].join(';');
   let entry=states.get(id);
   if(!entry){
    const V=[pt(cross([l[1],0n,-l[0]],bot)),pt(cross([l[1],0n,-l[0]],top)),pt(cross([r[1],0n,-r[0]],bot)),pt(cross([r[1],0n,-r[0]],top))];
    let K=0;for(let t=0;t<m;t++)if(t!==s&&V.some(p=>dot(D[s][t],p)<0n))K|=1<<t;
    const G=[1<<s];
    for(let L of [bot,top]){if(edges.some(e=>same(e,L)))continue;let g=0;for(let t=0;t<m;t++)if(t!==s&&same(D[s][t],L))g|=1<<t;assert(g,'edge group');G.push(g);}
    for(let j=0;j<2;j++){let x=j?r:l;if(abs(x[0])===x[1])continue;
     const eligible=L=>V.every(p=>dot(L,p)>=0n)&&([0,1].some(z=>dot(L,V[2*j+z])===0n&&L[0]*(z?top:bot)[1]-L[1]*(z?top:bot)[0]!==0n));
     if(edges.some(eligible))continue;let g=0;for(let t=0;t<m;t++)if(t!==s&&eligible(D[s][t]))g|=1<<t;assert(g,'event group');G.push(g);
    }
    assert(G.every(g=>!(g&K)),'conflict-group');
    if(G.some((g,i)=>G.slice(0,i).some(h=>h&g)))res.overlapGroupCells++;
    if(G.some(g=>pc(g)>1))res.coincidentLineGroups++;
    entry={K,G,patterns:new Set()};states.set(id,entry);
   }
   assert(!entry.patterns.has(S),'duplicate cell');entry.patterns.add(S);
  }
  for(let S=0;S<=all;S++){
   let num=0;res.chartSampleBanks++;
   if(!S){states.set('empty',{K:all,G:[],patterns:new Set([0])});continue;}
   for(let s=0;s<m;s++)if(S&(1<<s)){
    let P=square;for(let t=0;t<m;t++)if(t!==s&&(S&(1<<t))){P=clip(P,D[s][t]);if(!P.length)break;}
    if(!P.length)continue;res.polygonCells++;
    let X=[...new Map(P.map(p=>{let x=xr(p);return[key(x),x];})).values()].sort(cmp);
    for(let i=0;i+1<X.length;i++){
     let l=X[i],r=X[i+1],u=mid(l,r),B=[];
     for(let j=0;j<P.length;j++){let a=P[j],b=P[(j+1)%P.length],c=cmp(xr(a),u),d=cmp(xr(b),u);if(c*d<0){let L=normV(cross(a,b));assert(L[1]!==0n,'nonvertical');let Y=rat(-L[0]*u[0]-L[2]*u[1],L[1]*u[1]);B.push({L,Y});}}
     assert(B.length===2,'section edges');B.sort((a,b)=>cmp(a.Y,b.Y));assert(B[0].L[1]>0n&&B[1].L[1]<0n,'edge orientations');
     cell(s,l,r,B[0].L,B[1].L,S);num++;res.trapezoids++;
    }
   }
   assert(num<=12*pc(S)+4,'linear polygon count');res.maxCellsPerSampleRatio=Math.max(res.maxCellsPerSampleRatio,num/pc(S));
  }
  for(const E of states.values())for(let S=0;S<=all;S++){
   const pred=!(S&E.K)&&E.G.every(g=>S&g);assert(Boolean(pred)===E.patterns.has(S),'appearance mismatch '+name+' '+axis+' '+sign);res.appearanceChecks++;
  }
  for(const E of states.values()){let num1=0n,num2=0n;for(const S of E.patterns){num1+=P1[S];num2+=P2[S];}let h=BigInt(maskMass(E.K,leaves)),d=BigInt(E.G.length);assert(num1*4n**W*3n**h<=num2*2n**W*2n**(d+h),'weighted thinning comparison');res.exactWeightedThinningChecks++;}
  res.distinctCells+=states.size;
 }
 function order(v,n){if(!v.children.length)return[v.label];return v.children.slice().sort((a,b)=>{let d=dot(n,sub(a.a,b.a));return d<0n?-1:d>0n?1:0;}).flatMap(z=>order(z.v,n));}
 function allStrict(n){return nodes.every(v=>v.children.every((a,i)=>v.children.slice(0,i).every(b=>dot(n,sub(a.a,b.a))!==0n)));}
 let orderBanks=[];
 for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let z=-4;z<=4;z++){let n=[BigInt(x),BigInt(y),BigInt(z)];if(!allStrict(n))continue;let ord=nodes.map(v=>order(v,n));let ky=ord[root.id].join(',');if(orderBanks.some(q=>q.ky===ky))continue;orderBanks.push({n,ord,ky});res.strictDirections++;}
 let traces=[];
 for(const {n,ord} of orderBanks)for(const v of nodes){let A=0;for(let x of ord[v.id]){A|=1<<x;traces.push({n,ord,v,A});res.treePrefixTraces++;}}
 const total=maskMass(all,leaves);
 for(let k=1;k<=total;k++){
  let heavy=leaves.filter(v=>v.w>=k).reduce((a,v)=>a|v.mask,0),remaining=all^heavy;
  res.weightedCutBanks++;
  function decomp(P){
   let M=maskMass(P,leaves),C={P,M};if(M<k)return C;
   let ex=leaves.find(v=>(P&v.mask)&&v.w*2>M),w,W;
   if(ex){w=ex;W=ex.mask;assert(w.w<k&&M-w.w<k);}
   else{
    let opts=nodes.map(v=>({v,W:v.mask&P})).filter(q=>{let Z=maskMass(q.W,leaves);return q.W&&q.W!==P&&2*Z<=M&&2*b*Z>=M;});assert(opts.length,'balanced subtree');w=opts[0].v;W=opts[0].W;
   }
   C.w=w;C.W=W;C.rep=W&-W;C.left=decomp(W);C.right=decomp(P^W);res.weightedCuts++;return C;
  }
  let C=decomp(remaining);
  for(const t of traces){if(maskMass(t.A,leaves)<k)continue;if(t.A&heavy){res.heavyLeafMarks++;continue;}
   let Q=C;while(Q.W){let L=t.A&Q.W,R=t.A&(Q.P^Q.W);if(L&&R){if(L===Q.W){res.wholeMarkers++;break;}
      assert((t.v.mask&Q.w.mask)===Q.w.mask,'ancestor anchor');
      let ord=t.ord[Q.w.id].filter(x=>Q.W&(1<<x)),p=0;while(p<ord.length&&(L&(1<<ord[p])))p++;assert(p===pc(L),'fixed root prefix');
      let B=0,z=Q.w;while(z!==t.v){let P=z.par;assert(P,'ancestor path');let own=P.children.find(c=>c.v===z);for(const other of P.children)if(other!==own&&dot(t.n,sub(other.a,own.a))<0n)B|=other.v.mask&Q.P;z=P;}
      assert((B&(Q.P^Q.W))===R,'fixed endpoint suffix');assert(2*Math.max(maskMass(L,leaves),maskMass(R,leaves))>=k,'anchor threshold');
      res.anchorChecks++;if(maskMass(L,leaves)*2>=k)res.anchorRootChecks++;if(maskMass(R,leaves)*2>=k)res.anchorEndChecks++;break;
    }
    Q=L?Q.left:Q.right;
   }
   assert(Q.W,'heavy range did not terminate');
  }
 }
 res.banks.push({name,leaves:m,nodes:nodes.length,weight:total,orders:orderBanks.length});
}
audit([[[0,0,0],[[[1,0,0],2],[[0,1,0],7]]],[[1,1,0],[[[0,0,0],1],[[1,0,1],9],[[1,2,0],4]]],[[0,1,1],[[[0,0,0],3],[[1,1,1],13]]]],'three branches repeated constraints');
audit([[[0,0,0],8],[[1,0,0],[[[0,0,0],5],[[0,1,0],[[[0,0,0],1],[[1,1,0],[[[0,0,0],12],[[1,-1,1],[[[0,0,0],2],[[0,1,1],[[[0,0,0],9],[[1,0,1],[[[0,0,0],3],[[1,1,1],7]]]]]]]]]]]]]],'unbalanced comb');
audit([[[0,0,1],[[[0,0,0],17],[[1,2,3],1]]],[[1,0,-1],[[[0,1,2],2],[[3,2,1],11]]],[[-1,1,0],[[[0,0,0],6],[[0,1,-1],3]]]],'oblique three branches');
console.log(JSON.stringify(res,null,2));
