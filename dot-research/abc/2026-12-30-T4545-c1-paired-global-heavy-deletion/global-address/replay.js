'use strict';
const C={"k":14,"m":8,"a":30,"b":22,"labels":[{"i":1,"u":"748776219","w":"405"},{"i":1,"u":"748773691","w":"405"},{"i":14,"u":"748773376","w":"3553685"},{"i":4,"u":"748780640","w":"405"},{"i":13,"u":"748777472","w":"555413"},{"i":10,"u":"748777472","w":"100757"},{"i":9,"u":"748768000","w":"6549"}],"queries":[{"mask":0,"j":0,"s":"520","t":"0"},{"mask":1,"j":0,"s":"748776219","t":"3"},{"mask":2,"j":0,"s":"748773691","t":"3"},{"mask":3,"j":6,"s":"748773376","t":"21"},{"mask":4,"j":0,"s":"748773376","t":"14741"},{"mask":5,"j":0,"s":"748776219","t":"14741"},{"mask":6,"j":0,"s":"748773691","t":"14741"},{"mask":7,"j":8,"s":"748748800","t":"3553685"},{"mask":8,"j":0,"s":"748780640","t":"5"},{"mask":9,"j":5,"s":"748775424","t":"917"},{"mask":10,"j":5,"s":"748773376","t":"917"},{"mask":11,"j":6,"s":"748773376","t":"1429"},{"mask":12,"j":5,"s":"748774400","t":"407957"},{"mask":13,"j":5,"s":"748775424","t":"407957"},{"mask":14,"j":5,"s":"748773376","t":"407957"},{"mask":15,"j":6,"s":"748773376","t":"407957"},{"mask":16,"j":0,"s":"748777984","t":"6549"},{"mask":17,"j":1,"s":"748776216","t":"31125"},{"mask":18,"j":1,"s":"748773688","t":"31125"},{"mask":19,"j":8,"s":"748748800","t":"555413"},{"mask":20,"j":0,"s":"748777984","t":"14741"},{"mask":21,"j":1,"s":"748776216","t":"14741"},{"mask":22,"j":1,"s":"748773688","t":"14741"},{"mask":104,"j":3,"s":"748780544","t":"2453"},{"mask":24,"j":0,"s":"748780640","t":"6549"},{"mask":25,"j":5,"s":"748775424","t":"31125"},{"mask":26,"j":5,"s":"748773376","t":"31125"},{"mask":27,"j":6,"s":"748773376","t":"31125"},{"mask":28,"j":0,"s":"748780640","t":"14741"},{"mask":98,"j":3,"s":"748773632","t":"2453"},{"mask":97,"j":3,"s":"748776192","t":"2453"},{"mask":96,"j":3,"s":"748765760","t":"2453"},{"mask":32,"j":0,"s":"748777472","t":"1429"},{"mask":33,"j":2,"s":"748776208","t":"2453"},{"mask":34,"j":2,"s":"748773680","t":"2453"},{"mask":35,"j":8,"s":"748748800","t":"100757"},{"mask":36,"j":2,"s":"748773504","t":"14741"},{"mask":37,"j":2,"s":"748776208","t":"14741"},{"mask":38,"j":2,"s":"748773680","t":"14741"},{"mask":88,"j":3,"s":"748780544","t":"31125"},{"mask":40,"j":2,"s":"748780544","t":"2453"},{"mask":41,"j":5,"s":"748775424","t":"2453"},{"mask":42,"j":5,"s":"748773376","t":"2453"},{"mask":84,"j":1,"s":"748767232","t":"14741"},{"mask":44,"j":2,"s":"748780544","t":"14741"},{"mask":82,"j":3,"s":"748773632","t":"31125"},{"mask":81,"j":3,"s":"748776192","t":"31125"},{"mask":80,"j":1,"s":"748767232","t":"31125"},{"mask":48,"j":0,"s":"748777472","t":"6549"},{"mask":49,"j":2,"s":"748776208","t":"31125"},{"mask":50,"j":2,"s":"748773680","t":"31125"},{"mask":76,"j":3,"s":"748780544","t":"14741"},{"mask":52,"j":0,"s":"748777472","t":"14741"},{"mask":74,"j":5,"s":"748773376","t":"6549"},{"mask":73,"j":5,"s":"748775424","t":"6549"},{"mask":72,"j":3,"s":"748780544","t":"6549"},{"mask":56,"j":2,"s":"748780544","t":"31125"},{"mask":70,"j":3,"s":"748773632","t":"14741"},{"mask":69,"j":3,"s":"748776192","t":"14741"},{"mask":68,"j":2,"s":"748765184","t":"14741"},{"mask":67,"j":8,"s":"748748800","t":"6549"},{"mask":66,"j":3,"s":"748773632","t":"6549"},{"mask":65,"j":3,"s":"748776192","t":"6549"},{"mask":64,"j":0,"s":"748768000","t":"405"}]};
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},ones=n=>(1n<<BigInt(n))-1n,bit=(x,r)=>(x>>BigInt(r-1))&1n;
const sb=(x,r,v)=>v?x|(1n<<BigInt(r-1)):x&~(1n<<BigInt(r-1));let seed=207714,ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
const res={banks:[],constraintEdges:0,rankChecks:0,labelImageRankChecks:0,queryImageRankChecks:0,flips:0,legalPairChecks:0,signChecks:0,distinctnessChecks:0,uniformFiberChecks:0,maxLabelCodim:0,maxQueryCodim:0};
function bank(k,m,c,j0,number,exhaust){
 const a=k+2*m,b=k+m,par=Array.from({length:a+b},(_,i)=>i),root=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;},join=(x,y)=>{x=root(x);y=root(y);if(x!==y)par[y]=x;};
 let E=new Set();for(let x of C.labels)for(let h=j0;h<=j0+8;h++){let u=c+x.i+2*h-1,w=a+c+x.i+h-1;join(u,w);E.add(u+':'+w);}
 let roots=[...new Set(par.map((_,i)=>root(i)))],ids=par.map((_,i)=>roots.indexOf(root(i))),dim=roots.length;assert(a+b-dim===44,'flip rank');res.constraintEdges+=E.size;res.rankChecks++;
 let labels=C.labels.map(x=>({i:c+x.i,u:BigInt(x.u)<<BigInt(c+2*j0),w:BigInt(x.w)<<BigInt(c+j0)}));
 for(let x of labels)for(let h=0;h<=m;h++){if(h<j0)x.u=sb(x.u,x.i+2*h,bit(x.w,x.i+h));else if(h>j0+8)x.w=sb(x.w,x.i+h,bit(x.u,x.i+2*h));else assert(bit(x.u,x.i+2*h)===bit(x.w,x.i+h));}
 let queries=C.queries.map(x=>({j:j0+x.j,s:BigInt(x.s)<<BigInt(c+2*j0),t:BigInt(x.t)<<BigInt(c+j0),mask:x.mask}));
 const labelFree=x=>{let I=[];for(let r=x.i;r<=a;r++){let h=(r-x.i)/2;I.push(Number.isInteger(h)&&h<j0?a+x.i+h-1:r-1);}for(let r=1;r<x.i;r++)I.push(a+r-1);assert(I.length===a&&new Set(I).size===a);return I;};
 const effective=j=>[...Array.from({length:a-2*j},(_,z)=>2*j+z),...Array.from({length:k+j},(_,z)=>a+z)];
 const ranksL=labels.map(x=>new Set(labelFree(x).map(i=>ids[i])).size);
 const ranksQ=queries.map(x=>new Set(effective(x.j).map(i=>ids[i])).size);
 for(let r of ranksL){assert(a-r<=44);res.labelImageRankChecks++;res.maxLabelCodim=Math.max(res.maxLabelCodim,a-r);}
 for(let i=0;i<ranksQ.length;i++){let q=effective(queries[i].j).length-ranksQ[i];assert(q<=44);res.queryImageRankChecks++;res.maxQueryCodim=Math.max(res.maxQueryCodim,q);}
 let Lf=labels.map(()=>new Map()),Qf=queries.map(()=>new Map());
 for(let iter=0;iter<number;iter++){
  let V=roots.map((_,i)=>exhaust?((iter>>i)&1):ri(2)),alpha=0n,beta=0n;for(let i=0;i<a+b;i++)if(V[ids[i]]){if(i<a)alpha|=1n<<BigInt(i);else beta|=1n<<BigInt(i-a);}
  let P=labels.map(x=>{let u=x.u,w=x.w;
   for(let r=x.i;r<=a;r++){let h=(r-x.i)/2,f=Number.isInteger(h)&&h<j0?bit(beta,x.i+h):bit(alpha,r);u=sb(u,r,bit(u,r)^f);}
   for(let r=1;r<x.i;r++)w=sb(w,r,bit(w,r)^bit(beta,r));
   for(let h=0;h<=m;h++){w=sb(w,x.i+h,bit(u,x.i+2*h));res.legalPairChecks++;}
   assert(!(u&ones(x.i-1))&&!(w>>BigInt(x.i+m)));return{i:x.i,u,w};});
  assert(new Set(P.map(x=>[x.i,x.u,x.w].join(':'))).size===7);res.distinctnessChecks++;
  let T=queries.map(x=>({...x,s:x.s^alpha,t:x.t^beta}));
  for(let q of T){let mask=0;for(let z=0;z<7;z++){let x=P[z],hit=(x.u>>BigInt(x.i+2*q.j-1))===(q.s>>BigInt(x.i+2*q.j-1))&&(x.w&ones(x.i+q.j))===(q.t&ones(x.i+q.j));if(hit)mask|=1<<z;res.signChecks++;}assert(mask===q.mask,'flip signs');}
  if(exhaust){
   for(let i=0;i<7;i++){let s=[P[i].u,P[i].w].join(':');Lf[i].set(s,1+(Lf[i].get(s)||0));}
   for(let i=0;i<T.length;i++){let x=T[i],s=[x.s>>BigInt(2*x.j),x.t&ones(k+x.j)].join(':');Qf[i].set(s,1+(Qf[i].get(s)||0));}
  }res.flips++;
 }
 if(exhaust){for(let i=0;i<7;i++){let z=Lf[i];assert(z.size===2**ranksL[i]&&[...z.values()].every(v=>v===number/z.size),'uniform layer fiber');res.uniformFiberChecks++;}for(let i=0;i<Qf.length;i++){let z=Qf[i];assert(z.size===2**ranksQ[i]&&[...z.values()].every(v=>v===number/z.size),'uniform query fiber');res.uniformFiberChecks++;}}
 res.banks.push({k,m,c,j0,dim,flips:number,labelCodims:ranksL.map(r=>a-r),effectiveQueryCodims:[...new Set(ranksQ.map((r,i)=>effective(queries[i].j).length-r))]});
}
bank(14,8,0,0,256,true);bank(25,17,4,6,500,false);bank(32,24,15,12,500,false);
console.log(JSON.stringify(res,null,2));