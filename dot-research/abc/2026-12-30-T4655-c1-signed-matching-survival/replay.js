'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},ones=n=>(1n<<BigInt(n))-1n,bit=(x,r)=>Number(x>>BigInt(r-1)&1n);
function bank(k,m,j,nmarks,seed){
 const a=k+2*m,b=k+m,D=2**(a-j),E=a+k-j,NE=1<<E;assert(E<30);
 const ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},beta=Array.from({length:k+1},()=>Array.from({length:m+1},()=>ri(2)));
 let labels=[],uniq=new Set(),marked=Array.from({length:k+1},()=>new Set()),blocked=Array.from({length:k+1},()=>new Set());
 const set=(x,r,v)=>v?x|(1n<<BigInt(r-1)):x&~(1n<<BigInt(r-1));
 function gkey(i,S,T){return String(S>>BigInt(i+2*j))+"/"+String(T&ones(i+j-1));}
 function bkey(i,S,T){return String(S>>BigInt(i+2*j-1))+"/"+String(T&ones(i+j));}
 for(let t=0;t<nmarks;t++){
  let i=1+ri(k),U=BigInt(ri(1<<a))&~ones(i-1),W=BigInt(ri(1<<(i+m)));
  for(let h=0;h<=m;h++)W=set(W,i+h,bit(U,i+2*h)^beta[i][h]);
  let s=i+":"+U+":"+W;if(uniq.has(s))continue;uniq.add(s);labels.push({i,U,W});
  marked[i].add(bkey(i,U,W));blocked[i].add(gkey(i,U,W));
 }
 let weight=0n,bSum=0n,hSum=0n,legalPaths=0,heavyAvoid=0,heavyAll=0,maxB=0,rawAvoid=0,counts=new Map(),state=Array.from({length:k+1},()=>new Array(D).fill(0n));
 let eta=0.25,threshold=Math.ceil((.5-eta)*k),Bmax=8*labels.length/D,event=0,eventCount=0;
 for(let z=0;z<NE;z++){
  let S=BigInt(z%(1<<(a-2*j)))<<BigInt(2*j),T=BigInt(z>>(a-2*j)),B=0,H=0,legal=true,direct=true,states=[];
  for(let i=1;i<=k;i++){
   let l=bit(S,i+2*j)^bit(T,i+j),hit=l===beta[i][j],bad=blocked[i].has(gkey(i,S,T));
   if(hit)H++;
   if(bad){B++;if(hit)legal=false;}
   if(hit&&marked[i].has(bkey(i,S,T)))direct=false;
   // fixed state index concatenates the current suffix and preceding prefix
   let u=S>>BigInt(i+2*j-1),v=T&ones(i+j-1),idx=Number((u<<BigInt(i+j-1))|v);
   assert(idx<D);states.push(idx);
  }
  if(H>=threshold)heavyAll++;
  if(direct){rawAvoid++;if(H>=threshold)heavyAvoid++;}
  // Check literal marks, not just block key equality.
  let literal=labels.every(p=>(p.U>>BigInt(p.i+2*j-1))!==(S>>BigInt(p.i+2*j-1))||(p.W&ones(p.i+j))!==(T&ones(p.i+j)));
  assert(literal===direct,"actual selected marks");if(!legal)continue;
  assert(direct,"path avoids every mark");legalPaths++;maxB=Math.max(maxB,B);
  let w=1n<<BigInt(B);weight+=w;bSum+=w*BigInt(B);hSum+=w*BigInt(H);
  for(let i=0;i<k;i++)state[i+1][states[i]]+=w;
  let key=B+":"+H;counts.set(key,(counts.get(key)||0n)+w);
  if(H>=threshold&&B<=Bmax){event+=Number(w);eventCount++;}
 }
 assert(weight===BigInt(NE),"probability total");
 let sb=blocked.reduce((s,c)=>s+c.size,0),expectedNumerator=BigInt(2*sb)*BigInt(NE/D);
 assert(bSum===expectedNumerator,"uniform bad-step expectation");
 assert(2n*hSum===BigInt(k)*weight-bSum,"martingale first moment");
 for(let i=1;i<=k;i++)for(let x of state[i])assert(x===BigInt(NE/D),"uniform left state");
 const heavyWeightedSum=[...counts].filter(([key,w])=>Number(key.split(":")[1])>=threshold).reduce((x,[key,w])=>x+w,0n);
 return{k,m,j,marks:labels.length,D,E,queries:NE,blockedGroups:sb,legalPaths,rawAvoid,heavyAll,heavyAvoid,maxB,bSum:String(bSum),hSum:String(hSum),stateChecks:k*D,heavyWeightedSum:String(heavyWeightedSum),event,eventCount,weight:String(weight)};
}
const banks=[[2,2,0,0,15],[3,2,1,1,42],[4,2,0,4,29],[4,2,2,5,61],[5,1,0,8,70],[5,2,1,12,81],[6,2,2,25,193],[7,1,1,20,303]].map(x=>bank(...x));
let result={banks,totalQueries:banks.reduce((s,b)=>s+b.queries,0),legalPaths:banks.reduce((s,b)=>s+b.legalPaths,0),stateChecks:banks.reduce((s,b)=>s+b.stateChecks,0),heavyAvoid:banks.reduce((s,b)=>s+b.heavyAvoid,0)};
console.log(JSON.stringify(result,null,2));