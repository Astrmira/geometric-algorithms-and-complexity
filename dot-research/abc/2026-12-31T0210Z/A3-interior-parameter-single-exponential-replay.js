"use strict";
// Exact finite replay of A3 paid-cap grammar. All geometric predicates BigInt;
// integer prices and counters fit exactly in JS Numbers in these finite banks.
function replay(){
const assert=(b,m="assertion")=>{if(!b)throw Error(m)};
const totals={banks:0,feasible:0,infeasible:0,brutePlaneSubsets:0,bruteNavigable:0,states:0,blocks:0,grammarNodes:0,grammarSplits:0,finiteGrammarSplits:0,emptyTriangleChecks:0,localCorners:0,recoveredFaces:0,recoveredEdges:0,recoveredDemands:0,forbiddenModes:0,requiredChecks:0,virtualModes:0,negativePurchases:0,planePrefixVisits:0,rejectedPrefixCrossings:0,rejectedClosingCrossings:0,completePlanePaths:0};
let seed=1283927;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
function permutations(a){let out=[[]];function rec(cur,rem){for(let i=0;i<rem.length;i++){let p=cur.concat(rem[i]);out.push(p);rec(p,rem.slice(0,i).concat(rem.slice(i+1)))}}rec([],a);return out}
function runBank(points,costs,req,forb,label){
 const P=points.map(p=>p.map(BigInt)),n=P.length,edgeCount=n*(n-1)/2,edges=[],eid=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){eid[i][j]=eid[j][i]=edges.length;edges.push([i,j])}
 const edge=(a,b)=>eid[a][b],bit=e=>1<<e;
 const or=(a,b,c)=> (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
 const sq=(a,b)=>{let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y};
 const cross=(a,b,c,d)=>{if(a===c||a===d||b===c||b===d)return false;return or(a,b,c)*or(a,b,d)<0n&&or(c,d,a)*or(c,d,b)<0n};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(or(i,j,k)!==0n,"non-GP "+label);
 const order=Array.from({length:n},(_,i)=>i).sort((a,b)=>P[a][0]<P[b][0]?-1:P[a][0]>P[b][0]?1:P[a][1]<P[b][1]?-1:1);
 function half(seq){let s=[];for(let a of seq){while(s.length>1&&or(s[s.length-2],s[s.length-1],a)<=0n)s.pop();s.push(a)}return s}
 const H=half(order).slice(0,-1).concat(half(order.slice().reverse()).slice(0,-1)),h=H.length,k=n-h,HS=new Set(H);
 const he=new Set(H.map((a,i)=>edge(a,H[(i+1)%h])));
 const area=D=>D.reduce((s,a,i)=>{const b=D[(i+1)%D.length];return s+P[a][0]*P[b][1]-P[a][1]*P[b][0]},0n);
 assert(area(H)>0n);
 function simple(D){if(D.length<3||new Set(D).size!==D.length||area(D)<=0n)return false;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(cross(D[i],D[(i+1)%D.length],D[j],D[(j+1)%D.length]))return false;return true}
 // Winding test at doubled rational coordinate, 0 boundary, 1 interior, -1 exterior.
 function locate2(D,x,y){let w=0;for(let i=0;i<D.length;i++){const a=P[D[i]],b=P[D[(i+1)%D.length]],ax=2n*a[0],ay=2n*a[1],bx=2n*b[0],by=2n*b[1],z=(bx-ax)*(y-ay)-(by-ay)*(x-ax);if(z===0n&&((x-ax)*(x-bx)<=0n)&&((y-ay)*(y-by)<=0n))return 0;if(ay<=y&&by>y&&z>0n)w++;if(ay>y&&by<=y&&z<0n)w--}return w?1:-1}
 const locate=(D,t)=>locate2(D,2n*P[t][0],2n*P[t][1]);
 function internalSegment(D,a,b){if(locate2(D,P[a][0]+P[b][0],P[a][1]+P[b][1])!==1)return false;for(let i=0;i<D.length;i++)if(cross(a,b,D[i],D[(i+1)%D.length]))return false;return true}
 function canonical(D){let at=D.indexOf(Math.min(...D));return D.slice(at).concat(D.slice(0,at)).join(",")}
 // Direct strict navigation oracle; each ordered demand represented as bit mask.
 const rows=[];for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let mask=0;for(let u=0;u<n;u++)if(u!==s&&sq(u,t)<sq(s,t))mask|=bit(edge(s,u));assert(mask!==0);rows.push(mask)}
 const trueNav=mask=>rows.every(r=>r&mask);
 // Independent angle order / intervals, exact orientation and true row rays.
 const orderR=[],rank=[],intervals=[];
 for(let s=0;s<n;s++){
   const halfp=u=>{let x=P[u][0]-P[s][0],y=P[u][1]-P[s][1];return y>0n||y===0n&&x>=0n?0:1};
   let a=Array.from({length:n},(_,i)=>i).filter(i=>i!==s).sort((u,v)=>halfp(u)-halfp(v)||(or(s,u,v)>0n?-1:1));
   if(HS.has(s)){let succ=H[(H.indexOf(s)+1)%h],i=a.indexOf(succ);a=a.slice(i).concat(a.slice(0,i));assert(a[a.length-1]===H[(H.indexOf(s)+h-1)%h])}
   orderR[s]=a;rank[s]=Array(n).fill(-1);a.forEach((u,i)=>rank[s][u]=i);
   intervals[s]=[];
   for(let t=0;t<n;t++)if(t!==s){let r=a.filter(u=>sq(u,t)<sq(s,t)).sort((u,v)=>or(s,u,v)>0n?-1:1);
     let l=rank[s][r[0]],z=rank[s][r[r.length-1]],span=(z-l+n-1)%(n-1);
     if(HS.has(s))assert(z>=l);
     intervals[s].push([l,span])
   }
 }
 const corner=(s,prev,next,prevPaid,nextPaid)=>{
   totals.localCorners++;if(prev===next||prev===s||next===s)return false;
   let l=rank[s][next],r=rank[s][prev],d=n-1;
   if(HS.has(s)){if(!nextPaid){assert(next===H[(H.indexOf(s)+1)%h],"virtual outgoing hull");l=-1}if(!prevPaid){assert(prev===H[(H.indexOf(s)+h-1)%h],"virtual incoming hull");r=d}
     if(r<=l)return false;return intervals[s].every(([a,z])=>!(a>l&&a+z<r));
   }
   assert(prevPaid&&nextPaid);if(r<=l)r+=d;
   return intervals[s].every(([a,z])=>{while(a<=l)a+=d;return !(a+z<r)})
 };
 const empty=Array.from({length:n},()=>Array.from({length:n},()=>Array(n).fill(false)));
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)if(or(a,b,c)>0n){totals.emptyTriangleChecks++;empty[a][b][c]=!P.some((p,t)=>t!==a&&t!==b&&t!==c&&or(a,b,t)>0n&&or(b,c,t)>0n&&or(c,a,t)>0n)}
 // Brute-force all noncrossing permitted edge subsets, independent of DP.
 const conflict=edges.map(([a,b])=>edges.reduce((m,[c,d],i)=>cross(a,b,c,d)?m|bit(i):m,0));
 let brute={val:Infinity,mask:0},bp0=totals.brutePlaneSubsets,bn0=totals.bruteNavigable;
 function bruteRec(i,mask,blocked,val){
   if(i===edgeCount){totals.brutePlaneSubsets++;if((mask&req)!==req)return;if(trueNav(mask)){totals.bruteNavigable++;if(val<brute.val)brute={val,mask}}return}
   const b=bit(i);if(!(req&b))bruteRec(i+1,mask,blocked,val);
   if(!(forb&b)&&!(blocked&b))bruteRec(i+1,mask|b,blocked|conflict[i],val+costs[i])
 }
 bruteRec(0,0,0,0);
 const bonus=2*costs.reduce((s,x)=>s+Math.abs(x),0)+1,w=costs.map((x,e)=>x-((req&bit(e))?bonus:0));
 const memo=new Map(),stateSeen0=totals.states,splits0=totals.grammarSplits;
 function checkState(D){
   assert(simple(D),"bad state "+D);let hullVertices=D.filter(v=>HS.has(v)),numHullSides=D.filter((a,i)=>he.has(edge(a,D[(i+1)%D.length]))).length;
   if(numHullSides===h)assert(D.length===h&&hullVertices.length===h);
   else if(numHullSides===0)assert(hullVertices.length<=1,"two isolated hull vertices");
   else {assert(numHullSides===hullVertices.length-1);let transitions=D.filter((a,i)=>he.has(edge(a,D[(i+1)%D.length]))&&!he.has(edge(D[(i+D.length-1)%D.length],a))).length;assert(transitions===1)}
 }
 function solve(D){
   const key=canonical(D);if(memo.has(key))return memo.get(key);totals.states++;checkState(D);
   let ar=area(D),B=D.length,root=B===h&&D.every(v=>HS.has(v));
   let close=root?B-1:D.findIndex((a,i)=>!he.has(edge(a,D[(i+1)%B])));
   assert(close>=0);D=D.slice(close+1).concat(D.slice(0,close+1));const eclose=edge(D[B-1],D[0]);
   let paidBoundary=0;for(let i=0;i<B;i++){let e=edge(D[i],D[(i+1)%B]);if(!he.has(e))paidBoundary|=bit(e)}
   if(paidBoundary&forb){let z={val:Infinity,mask:0};memo.set(key,z);return z}
   const I=Array.from({length:n},(_,i)=>i).filter(i=>locate(D,i)===1);assert(I.every(i=>!HS.has(i)));
   const blocks=Array.from({length:B},()=>[]);
   // Enumerate only geometrically plane prefixes. A crossing closing edge
   // rejects the present complete path but does NOT prune later extensions.
   function planePerms(s,t){
      let out=[];
      function rec(path,rem){
         totals.planePrefixVisits++;let last=path.at(-1);
         const crosses=u=>path.slice(1).some((b,i)=>cross(last,u,path[i],b));
         if(crosses(t))totals.rejectedClosingCrossings++;
         else {out.push(path.slice(1));totals.completePlanePaths++}
         for(let i=0;i<rem.length;i++){
           const u=rem[i];if(crosses(u)){totals.rejectedPrefixCrossings++;continue}
           rec(path.concat(u),rem.slice(0,i).concat(rem.slice(i+1)))
         }
      }
      rec([s],I);
      return out
   }
   for(let i=0;i<B-1;i++)for(let j=i+1;j<B;j++){
      for(let R of planePerms(D[i],D[j])){
        let path=[D[i],...R,D[j]],internalMask=R.reduce((m,a)=>m|(1<<a),0);
        if(R.length===0&&j===i+1){let e=edge(D[i],D[j]);if(he.has(e)){blocks[i].push({j,path,mask:0,modes:[false],val:0,bought:0,child:null});totals.virtualModes++;if(!(forb&bit(e)))blocks[i].push({j,path,mask:0,modes:[true],val:w[e],bought:bit(e),child:null});else totals.forbiddenModes++}
          else {assert(paidBoundary&bit(e));blocks[i].push({j,path,mask:0,modes:[true],val:0,bought:bit(e),child:null})}continue
        }
        let newEdges=0,val=0,ok=true;for(let l=0;l<path.length-1;l++){let a=path[l],b=path[l+1],e=edge(a,b);if(forb&bit(e)||!internalSegment(D,a,b)){ok=false;break}newEdges|=bit(e);val+=w[e]}
        if(!ok)continue;
        let C=D.slice(i,j+1).concat(R.slice().reverse());
        if(!simple(C)||area(C)>=ar)continue;
        let cc=solve(C);if(!Number.isFinite(cc.val))continue;
        blocks[i].push({j,path,mask:internalMask,modes:path.slice(1).map(()=>true),val:val+cc.val,bought:newEdges|cc.mask,child:C});
      }
   }
   totals.blocks+=blocks.reduce((s,a)=>s+a.length,0);
   // Each raw node stores its site, incoming/outgoing raw arcs.
   let raw=[],rawArcs=[],bases=Array.from({length:B},()=>new Map());
   function node(label){raw.push({label,out:[],ins:[]});return raw.length-1}
   function base(i,M){if(!bases[i].has(M))bases[i].set(M,node(D[i]));return bases[i].get(M)}
   function arc(a,b,paid,wgt,bought,block){let id=rawArcs.length;rawArcs.push({a,b,paid,wgt,bought,block});raw[a].out.push(id);raw[b].ins.push(id);return id}
   const startRaw=base(0,0);
   for(let i=0;i<B-1;i++)for(let [M,a] of bases[i])for(let bl of blocks[i])if(!(M&bl.mask)){
      let cur=a,dest=base(bl.j,M|bl.mask);
      for(let p=1;p<bl.path.length;p++){
         let next=p===bl.path.length-1?dest:node(bl.path[p]);
         arc(cur,next,bl.modes[p-1],p===1?bl.val:0,p===1?bl.bought:0,p===1?bl:null);cur=next
      }
   }
   const endsRaw=new Set(bases[B-1].values());let best={val:Infinity,mask:0};
   for(let closePaid of (root?[false,true]:[true])){
      if(closePaid&&forb&bit(eclose))continue;
      // Line states 0 is start; others raw arc id+1. Build local filter.
      let cand=[{label:D[0],out:[],in:[],arc:null}].concat(rawArcs.map(a=>({label:raw[a.b].label,out:[],in:[],arc:a})));
      function link(a,b){cand[a].out.push(b);cand[b].in.push(a)}
      for(let id of raw[startRaw].out){let a=rawArcs[id];if(corner(D[0],D[B-1],raw[a.b].label,closePaid,a.paid))link(0,id+1)}
      let ends=new Set();
      for(let i=0;i<rawArcs.length;i++){
         const a=rawArcs[i],s=raw[a.b].label,prev=raw[a.a].label;
         for(let id of raw[a.b].out){let z=rawArcs[id];if(corner(s,prev,raw[z.b].label,a.paid,z.paid))link(i+1,id+1)}
         if(endsRaw.has(a.b)&&corner(s,prev,D[0],a.paid,closePaid))ends.add(i+1)
      }
      // Reachability trimming, then exact topological order.
      let fw=new Set([0]),stack=[0];while(stack.length){for(let b of cand[stack.pop()].out)if(!fw.has(b)){fw.add(b);stack.push(b)}}
      let bw=new Set(ends),q=[...ends];while(q.length){for(let a of cand[q.pop()].in)if(!bw.has(a)){bw.add(a);q.push(a)}}
      if(!bw.has(0))continue;
      let keep=new Set([...fw].filter(x=>bw.has(x))),deg=new Map([...keep].map(a=>[a,cand[a].in.filter(b=>keep.has(b)).length])),ready=[...keep].filter(a=>deg.get(a)===0),top=[];
      while(ready.length){let a=ready.pop();top.push(a);for(let b of cand[a].out)if(keep.has(b)){let x=deg.get(b)-1;deg.set(b,x);if(!x)ready.push(b)}}
      assert(top.length===keep.size&&top[0]===0);
      const L=top.length,ind=new Map(top.map((a,i)=>[a,i])),lab=top.map(a=>cand[a].label);totals.grammarNodes+=L;
      const dp=Array.from({length:L},()=>new Float64Array(L).fill(Infinity)),choice=Array.from({length:L},()=>new Int32Array(L).fill(-2));
      for(let i=0;i<L;i++)for(let a of cand[top[i]].out)if(ind.has(a)){let j=ind.get(a);dp[i][j]=cand[a].arc.wgt;choice[i][j]=-1}
      for(let span=2;span<L;span++)for(let i=0;i+span<L;i++){let j=i+span;
         for(let m=i+1;m<j;m++){totals.grammarSplits++;if(!Number.isFinite(dp[i][m])||!Number.isFinite(dp[m][j])||!empty[lab[i]][lab[m]][lab[j]])continue;totals.finiteGrammarSplits++;let val=dp[i][m]+dp[m][j];if(val<dp[i][j]){dp[i][j]=val;choice[i][j]=m}}
      }
      let v=Infinity,ee=-1,mm=-1;
      for(let end of ends)if(ind.has(end)){let j=ind.get(end);for(let m=1;m<j;m++)if(empty[lab[0]][lab[m]][lab[j]]){let val=dp[0][m]+dp[m][j]+(root&&closePaid?w[eclose]:0);if(val<v){v=val;ee=j;mm=m}}}
      if(v>=best.val)continue;
      let mask=paidBoundary|(closePaid?bit(eclose):0),path=[D[0]],caps=[],tri=[];
      function recover(i,j){let m=choice[i][j];if(m===-1){const a=cand[top[j]].arc;mask|=a.bought;path.push(lab[j]);if(a.block&&a.block.child)caps.push(a.block.child);return}assert(m>=0);tri.push([lab[i],lab[m],lab[j]]);recover(i,m);recover(m,j)}
      tri.push([lab[0],lab[mm],lab[ee]]);recover(0,mm);recover(mm,ee);
      assert(simple(path),"parsed face not simple "+path);assert(path.at(-1)===D[B-1]);totals.recoveredFaces++;
      // Independent positive-area coverage / cap-edge crossing control on recovered face.
      let pieces=[...caps,...tri];assert(pieces.reduce((s,C)=>s+area(C),0n)===ar,"area mismatch");
      for(let a=0;a<pieces.length;a++)for(let b=a+1;b<pieces.length;b++){
        const A=pieces[a],B2=pieces[b];for(let i=0;i<A.length;i++)for(let j=0;j<B2.length;j++)assert(!cross(A[i],A[(i+1)%A.length],B2[j],B2[(j+1)%B2.length]),"piece crossing")
        for(let t of A)if(!B2.includes(t))assert(locate(B2,t)!==1,"piece vertex inclusion");
        for(let t of B2)if(!A.includes(t))assert(locate(A,t)!==1,"piece vertex inclusion")
      }
      for(let i=0;i<n;i++)if(locate(D,i)===1&&!path.includes(i))assert(caps.filter(C=>locate(C,i)===1).length===1,"unaccounted interior site");
      let check=0;for(let e=0;e<edgeCount;e++)if((mask&bit(e))&&!(paidBoundary&bit(e)))check+=w[e];assert(check===v,"state objective mismatch");
      for(let e=0;e<edgeCount;e++)if(mask&bit(e))assert(!(conflict[e]&mask)&&!(forb&bit(e)),"state nonplane or forbidden");
      best={val:v,mask};
   }
   memo.set(key,best);return best
 }
 let result=solve(H),val=Infinity;
 if(Number.isFinite(result.val)&&(result.mask&req)===req){
   val=0;assert(trueNav(result.mask),"angular grammar graph fails true navigation "+label);
   for(let e=0;e<edgeCount;e++)if(result.mask&bit(e)){assert(!(conflict[e]&result.mask)&&!(forb&bit(e)));val+=costs[e];totals.recoveredEdges++;if(costs[e]<0)totals.negativePurchases++}
   totals.recoveredDemands+=rows.length;totals.feasible++;
 }else totals.infeasible++;
 totals.requiredChecks+=req?1:0;
 assert(val===brute.val,"optimum mismatch "+JSON.stringify({label,points,costs,req,forb,brute:brute.val,dp:val}));
 totals.banks++;
 return {label,points,h,k,costs,req,forb,optimal:Number.isFinite(val)?val:null,mask:Number.isFinite(val)?result.mask:null,brutePlaneSubsets:totals.brutePlaneSubsets-bp0,bruteNavigable:totals.bruteNavigable-bn0,states:totals.states-stateSeen0,grammarSplits:totals.grammarSplits-splits0}
}
const hulls=[
 [[0,0],[41,0],[50,36],[19,61],[-11,27]],
 [[0,0],[40,0],[42,41],[1,39]],
 [[0,0],[30,0],[52,19],[43,49],[14,59],[-12,31]],
 [[0,0],[40,0],[5,43]],
 [[0,0],[40,0],[40,40],[0,40]]
];
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const banks=[];
function make(hi,k,caseNo,mode){
 let H=hulls[hi],P=H.map(p=>p.slice());while(P.length<H.length+k){let p=[rand(55)-5,rand(55)];if(!H.every((a,i)=>orient(a,H[(i+1)%H.length],p)>0))continue;let good=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(!orient(P[i],P[j],p))good=false;if(good)P.push(p)}
 const n=P.length,E=n*(n-1)/2;
 let costs=Array.from({length:E},()=>mode===0?1+rand(10):mode===1?rand(21)-10:mode===2?-(1+rand(10)):rand(17)-5),req=0,forb=0;
 if(mode===3){for(let i=0;i<E;i++){let r=rand(11);if(r===0)req|=1<<i;else if(r===1||r===2)forb|=1<<i}}
 banks.push(runBank(P,costs,req,forb,"h"+hi+"k"+k+"c"+caseNo+"m"+mode))
}
for(let hi=0;hi<hulls.length;hi++)for(let k=0;k<=Math.min(3,7-hulls[hi].length);k++)for(let mode=0;mode<4;mode++)make(hi,k,0,mode);
// Additional 8-site controls (at most 28 bit positions).
for(let hi of [0,1,3,4])for(let mode of [0,1,3])make(hi,8-hulls[hi].length,1,mode);
return {totals,banks};
}
if(typeof module!=="undefined")module.exports=replay;
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));