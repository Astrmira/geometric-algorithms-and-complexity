'use strict';
function assert(v,m){if(!v)throw Error(m);}
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,r)=>a.map(x=>x*r);
const ds=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2n,0n);
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const sgn=x=>x>0n?1:x<0n?-1:0;
function proper(a,b,c,d){return sgn(orient(a,b,c))*sgn(orient(a,b,d))<0&&sgn(orient(c,d,a))*sgn(orient(c,d,b))<0;}
function between(a,b,c){return ds(a,c)+ds(b,c)<=ds(a,b)&&orient(a,b,c)===0n;}
function meet(a,b,c,d){return proper(a,b,c,d)||between(a,b,c)||between(a,b,d)||between(c,d,a)||between(c,d,b);}
function inTri(p,T){let s=T.map((x,i)=>sgn(orient(x,T[(i+1)%3],p)));return s.every(x=>x>=0)||s.every(x=>x<=0);}
function inPoly(p,P){if(P.length===1)return ds(p,P[0])===0n;if(P.length===2)return between(P[0],P[1],p);let s=P.map((x,i)=>sgn(orient(x,P[(i+1)%P.length],p)));return s.every(x=>x>=0)||s.every(x=>x<=0);}
function hull(P){let a=P.slice().sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:x[1]<y[1]?-1:x[1]>y[1]?1:0);a=a.filter((p,i)=>!i||ds(p,a[i-1]));if(a.length<3)return a;const part=xs=>{let t=[];for(let p of xs){while(t.length>=2&&orient(t[t.length-2],t[t.length-1],p)<=0n)t.pop();t.push(p)}return t;};let l=part(a),u=part(a.slice().reverse());return l.slice(0,-1).concat(u.slice(0,-1));}
function intersect(A,B){if(A.some(p=>inPoly(p,B))||B.some(p=>inPoly(p,A)))return true;for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)if(meet(A[i],A[(i+1)%A.length],B[j],B[(j+1)%B.length]))return true;return false;}
function nearest(P){const arrows=[];for(let i=0;i<P.length;i++){let k=-1,l=null,tie=false;for(let j=0;j<P.length;j++)if(i!==j){let v=ds(P[i],P[j]);if(l===null||v<l){k=j;l=v;tie=false;}else if(v===l)tie=true;}if(tie||!l)return null;arrows.push([k,i]);}const seen=new Set(),F=[];for(const[a,b]of arrows){let key=Math.min(a,b)+','+Math.max(a,b);if(!seen.has(key)){seen.add(key);F.push([a,b]);}}return {arrows,F};}
function nocol(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(orient(P[i],P[j],P[k])===0n)return false;return true;}
function rootBound(L,A,B,factor){let f=BigInt(factor);let r=L-f*f*(A+B);return r<=0n||r*r<=4n*f**4n*A*B;}
let seed=170122;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function randomStock(n,d){return Array.from({length:n},()=>Array.from({length:d},()=>BigInt((rnd()>>>8)%501-250)));}
function controls(){
 let stocks=0,edgePairs=0,pointPairs=0,patches=0,patchPairs=0,chainOverlap=0,sameOverlap=0,maxRat=[0n,1n];
 for(let d of [2,3,4])for(let i=0;i<130;i++){
  const P=randomStock(6+i%6,d),a=nearest(P);if(!a||(d===2&&!nocol(P)))continue;stocks++;
  for(let k=0;k<a.F.length;k++)for(let l=k+1;l<a.F.length;l++){
   const[i,j]=a.F[k],[r,s]=a.F[l];if(j===r||j===s||s===i||s===j)continue;
   edgePairs++;
   for(let x=0;x<=8;x++)for(let y=0;y<=8;y++){
    let p=add(mul(P[i],BigInt(8-x)),mul(P[j],BigInt(x))),q=add(mul(P[r],BigInt(8-y)),mul(P[s],BigInt(y))),D=ds(p,q),A=ds(p,mul(P[i],8n)),C=ds(q,mul(P[r],8n)),M=A>C?A:C;
    assert(M<=9n*D,'proximity 3delta violation');pointPairs++;
    if(D&&M*maxRat[1]>maxRat[0]*D)maxRat=[M,D];
   }
  }
  if(d!==2)continue;
  const T=[];
  for(const[a0,b0]of a.F)for(let x=0;x<P.length;x++)for(let y=x+1;y<P.length;y++)if(proper(P[a0],P[b0],P[x],P[y])){
   const D=ds(P[x],P[y]);assert(ds(P[x],P[a0])<D&&ds(P[y],P[a0])<D,'nearest crossing base bound');
   T.push({a:a0,b:b0,x,y,D,T:[P[x],P[a0],P[b0]]});
   T.push({a:a0,b:b0,x:y,y:x,D,T:[P[y],P[a0],P[b0]]});
  }
  patches+=T.length;
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(intersect(T[i].T,T[j].T)){
   const u=T[i],v=T[j];patchPairs++;if(u.a===v.b||u.b===v.a)chainOverlap++;if(u.a===v.a&&u.b===v.b)sameOverlap++;
   assert(rootBound(ds(P[u.x],P[v.x]),u.D,v.D,8),'patch anchor bound');
  }
 }
 return {stocks,edgePairs,pointPairs,patches,patchPairs,chainOverlap,sameOverlap,maxSquaredRatio:maxRat.map(String)};
}
function explicit(){
 let P=[[-100000,0],[-10000000,1000000],[100000,0],[10000000,1000000],
 [-106099,-59390],[-93099,69310],[94099,59410],[107099,-69290],
 [0,800000],[30000,810000],[10000,807000],
 [30000000,20000000],[30010000,20020000],[41000000,20300000],[41020000,20310000]].map(x=>x.map(BigInt));
 const a=nearest(P);assert(a&&nocol(P),'explicit nearest/GP');
 const H=[[4,5],[6,7],[5,6],[8,9],[11,13]];
 for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)assert(!proper(P[H[i][0]],P[H[i][1]],P[H[j][0]],P[H[j][1]]),'H crossing');
 assert(a.arrows[1][0]===0&&a.arrows[3][0]===2,'tails wrong');
 for(const [x,y]of H)assert(!a.F.some(([u,v])=>u===x&&v===y||u===y&&v===x),'helper forced');
 const crossings=[];
 for(let j=0;j<H.length;j++)for(const[u,v]of a.F)if(proper(P[H[j][0]],P[H[j][1]],P[u],P[v]))crossings.push([j,u,v]);
 const K=hull([4,5,6,7].map(i=>P[i])),Q=hull([P[8],P[9]]);
 const L=[P[4],P[0],P[1]],R=[P[6],P[2],P[3]];
 assert(proper(P[4],P[5],P[0],P[1])&&proper(P[6],P[7],P[2],P[3]),'patch crossing');
 assert(!intersect(K,Q)&&!intersect(L,Q)&&!intersect(R,Q),'support touches Q');
 const convex=hull([...K,...L,...R]);assert(Q.every(q=>inPoly(q,convex)),'convex hull not include Q');
 assert(ds(P[11],P[13])>=ds(P[0],P[1]),'short budget insufficient');
 return {scale:100000,points:P.map(p=>p.map(String)),F:a.F,H,crossings,baseHull:K.map(p=>p.map(String)),leftPatch:L.map(p=>p.map(String)),rightPatch:R.map(p=>p.map(String)),Q:Q.map(p=>p.map(String)),combinedHull:convex.map(p=>p.map(String))};
}

function fracLess(a,b){return a[0]*b[1]<b[0]*a[1];}
function firstContact(P,F,x,y){
 let best=null;for(const[a,b]of F)if(proper(P[x],P[y],P[a],P[b])){
  let n=orient(P[a],P[b],P[x]),d=n-orient(P[a],P[b],P[y]);
  if(d<0n){n=-n;d=-d;}let t=[n,d];
  if(!best||fracLess(t,best.t))best={a,b,t};
 }return best;
}
function sweep(P,F,x,y,c,w){
 const [n,d]=c.t, X=mul(P[x],d), Q=add(mul(P[x],d-n),mul(P[y],n)),W=mul(P[w],d),T=[X,Q,W],sg=sgn(orient(X,Q,W));
 assert(sg!==0,'degenerate sweep triangle');let v=-1;
 for(let i=0;i<P.length;i++)if(i!==x&&inTri(mul(P[i],d),T)){
  if(v<0||sg*sgn(orient(P[x],P[i],P[v]))>0||(orient(P[x],P[i],P[v])===0n&&ds(P[x],P[i])<ds(P[x],P[v])))v=i;
 }
 assert(v>=0,'empty sweep triangle');
 for(let [a,b]of F)assert(!proper(P[x],P[v],P[a],P[b]),'visibility lemma fail');
 return v;
}
function solveBank(P,H,F){
 let candidates=[],rows=[],vCount=0,forcedByGuide=new Map(),origins=new Map();
 const edge=(x,y)=>{if(x>y)[x,y]=[y,x];let i=candidates.findIndex(e=>e[0]===x&&e[1]===y);if(i<0){i=candidates.length;candidates.push([x,y]);}return i;};
 const contact=[];for(const[x,y]of H)for(const[s,t]of [[x,y],[y,x]]){
  const c=firstContact(P,F,s,t);
  if(!c){contact.push({x:s,y:t,poss:[[t,t]],c:null});continue;}
  let va=sweep(P,F,s,t,c,c.a),vb=sweep(P,F,s,t,c,c.b);vCount+=2;
  contact.push({x:s,y:t,poss:[[c.a,va],[c.b,vb]],c});
 }
 for(let x=0;x<P.length;x++)for(let t=0;t<P.length;t++)if(x!==t&&!F.some(([a,b])=>a===x&&ds(P[b],P[t])<ds(P[x],P[t])||b===x&&ds(P[a],P[t])<ds(P[x],P[t]))){
  let opts=new Set(),real=[];
  for(const h of contact)if(h.x===x&&ds(P[h.y],P[t])<ds(P[x],P[t])){
   for(const[w,v]of h.poss)if(ds(P[w],P[t])<ds(P[x],P[t])){assert(ds(P[v],P[t])<ds(P[x],P[t]),'sweep not improving');let e=edge(x,v);opts.add(e);real.push(h);if(h.c){let key=e+','+x+','+t;if(!origins.has(e))origins.set(e,[]);origins.get(e).push({x,t,y:h.y,w,base:[h.c.a,h.c.b],direction:w===h.c.a?'parent':'tail'});if(h.poss.filter(([u,z])=>ds(P[u],P[t])<ds(P[x],P[t])).length===1){if(!forcedByGuide.has(e))forcedByGuide.set(e,[]);forcedByGuide.get(e).push({x,t,y:h.y,w,base:[h.c.a,h.c.b]});}}}
  }
  if(opts.size)rows.push({x,t,opts:[...opts]});
 }
 let cross=[];for(let i=0;i<candidates.length;i++)for(let j=i+1;j<candidates.length;j++)if(proper(...candidates[i].map(k=>P[k]),...candidates[j].map(k=>P[k])))cross.push([i,j]);
 const conflicts=candidates.map(()=>0n);for(const[i,j]of cross){conflicts[i]|=1n<<BigInt(j);conflicts[j]|=1n<<BigInt(i);}
 let rs=rows.map(r=>r.opts.reduce((s,i)=>s|(1n<<BigInt(i)),0n)),states=0,seen=new Set();
 function go(selected,blocked){states++;let pick=-1,least=1e9;for(let i=0;i<rs.length;i++)if(!(rs[i]&selected)){let avail=rs[i]&~blocked;if(!avail)return false;let n=0n,z=avail;while(z){z&=z-1n;n++;}if(Number(n)<least){least=Number(n);pick=i;}}
 if(pick<0)return true;let key=selected+','+blocked;if(seen.has(key))return false;seen.add(key);
 for(const i of rows[pick].opts)if(!(blocked&(1n<<BigInt(i)))&&go(selected|(1n<<BigInt(i)),blocked|conflicts[i]))return true;
 return false;
 }
 let feasible=go(0n,0n);const forcedPair=cross.find(([i,j])=>forcedByGuide.has(i)&&forcedByGuide.has(j));const forcedInfo=forcedPair?{pair:forcedPair,a:forcedByGuide.get(forcedPair[0]),b:forcedByGuide.get(forcedPair[1])}:null;let checkedOrigins=0;for(let [i,j]of cross){for(let a of origins.get(i)??[])for(let b of origins.get(j)??[]){checkedOrigins++;assert(a.base.join(',')===b.base.join(','),'different F edge crossing');assert(a.direction!==b.direction,'same sweep direction crossing');}}
 return {vCount,rows:rows.length,edgeCount:candidates.length,cross:cross.length,feasible,states,forcedInfo,checkedOrigins,case:{P:P.map(p=>p.map(String)),H,F,candidates,cross,rows}};
}
function run(){
 let banks=0,visibility=0,rows=0,cross=0,states=0,full=0,firstCross=null,failed=null,forced=null,checkedOrigins=0;
 for(let j=0;j<(typeof process!=='undefined'&&process.argv.includes('--long')?100000:3000);j++){
   let P=randomStock(6+j%9,2),a=nearest(P);if(!a||!nocol(P))continue;
   let edges=[];
   for(let x=0;x<P.length;x++)for(let y=x+1;y<P.length;y++)if(!a.F.some(([u,v])=>u===x&&v===y||u===y&&v===x))edges.push([x,y]);
   for(let i=edges.length-1;i>0;i--){let k=rnd()%(i+1);[edges[i],edges[k]]=[edges[k],edges[i]];}
   let H=[];for(let e of edges)if(H.length<2+j%9&&!H.some(f=>proper(...e.map(k=>P[k]),...f.map(k=>P[k]))))H.push(e);
   let r=solveBank(P,H,a.F);banks++;visibility+=r.vCount;rows+=r.rows;cross+=r.cross;states+=r.states;
   if(r.cross&&!firstCross)firstCross=r.case;checkedOrigins+=r.checkedOrigins;if(r.forcedInfo&&!forced){forced=r.case;forced.forcedInfo=r.forcedInfo;break;}
   if(!r.feasible){failed=r.case;break;}
 }
 return{banks,visibility,rows,cross,states,firstCross,failed,forced,checkedOrigins};
}

function explicitObstruction(){
 const P=[[0,0],[100000000,0],[-1000,1000000],[3000,-1000000],[-1000,2000000],[10000,-2000000],[-6000,1001000],[4000,2001000],[1000000000,1600000],[-1000000000,-3000000]].map(p=>p.map(BigInt));
 const a=nearest(P),H=[[2,3],[4,5]];
 assert(a&&nocol(P),'explicit GP failure');assert(!proper(...H[0].map(i=>P[i]),...H[1].map(i=>P[i])),'guides cross');
 assert(a.arrows[1][0]===0,'tail nearest');
 const details=H.map(([x,y])=>{let c=firstContact(P,a.F,x,y),t=x===2?8:9;assert(c.a===0&&c.b===1,'first contact mismatch');
 const va=sweep(P,a.F,x,y,c,c.a),vb=sweep(P,a.F,x,y,c,c.b);
 return{x,y,t,c:{...c,t:c.t.map(String)},wA:va,wB:vb,dX:ds(P[x],P[t]).toString(),dY:ds(P[y],P[t]).toString(),dA:ds(P[c.a],P[t]).toString(),dB:ds(P[c.b],P[t]).toString()};});
 let r=solveBank(P,H,a.F);assert(!r.feasible,'explicit obstruction vanished');assert(r.cross===1,'explicit cross count');
 assert(r.case.rows.some(z=>z.x===2&&z.t===8&&z.opts.length===1)&&r.case.rows.some(z=>z.x===4&&z.t===9&&z.opts.length===1),'exclusive rows absent');
 return{P:P.map(p=>p.map(String)),F:a.F,H,details,candidates:r.case.candidates,cross:r.case.cross,rows:r.case.rows,selectionFeasible:r.feasible,states:r.states};
}
function groupHullControls(){
 let banks=0,hulls=0,overlaps=0,sourceInclusions=0;
 for(let j=0;j<500;j++){
  let P=randomStock(8+j%6,2),a=nearest(P);if(!a||!nocol(P))continue;banks++;
  let all=[];for(let x=0;x<P.length;x++)for(let y=x+1;y<P.length;y++)if(!a.F.some(([u,v])=>u===x&&v===y||u===y&&v===x))all.push([x,y]);
  for(let i=all.length-1;i>0;i--){const k=rnd()%(i+1);[all[i],all[k]]=[all[k],all[i]];}
  let H=[];for(let e of all)if(H.length<5+j%8&&!H.some(f=>proper(...e.map(k=>P[k]),...f.map(k=>P[k]))))H.push(e);
  let G=new Map();
  for(let [u,v]of H)for(let [x,y]of [[u,v],[v,u]]){const c=firstContact(P,a.F,x,y);if(!c)continue;
   const key=c.a+','+c.b;let g=G.get(key);
   if(!g){g={a:c.a,b:c.b,x,D:ds(P[x],P[y]),starts:[]};G.set(key,g);}
   let D=ds(P[x],P[y]);if(D>g.D){g.D=D;g.x=x;}
   g.starts.push([x,y,c]);
  }
  let groups=[...G.values()];hulls+=groups.length;
  for(let g of groups){g.K=hull([P[g.a],P[g.b],...g.starts.map(([x,y,c])=>P[x])]);
   for(let [x,y,c]of g.starts)for(let w of [c.a,c.b]){let v=sweep(P,a.F,x,y,c,w);assert(inPoly(P[v],g.K),'sweep outside group hull');sourceInclusions++;}
  }
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
   let a=groups[i],b=groups[j];if(intersect(a.K,b.K)){overlaps++;assert(rootBound(ds(P[a.x],P[b.x]),a.D,b.D,8),'group hull overlap base bound');}
  }
 }
 return {banks,hulls,overlaps,sourceInclusions};
}
const data={random:run(),groupHull:groupHullControls(),explicit:explicitObstruction()};
if(typeof console!=='undefined')console.log(JSON.stringify(data));
data;
