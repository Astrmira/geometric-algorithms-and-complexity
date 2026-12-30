
'use strict';
const assert=require('node:assert/strict');
const key=(a,b)=>a<b?a+','+b:b+','+a;
function reach(A,s){let Q=[s],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of A[Q[i]])if(!S.has(v)){S.add(v);Q.push(v);}return S;}
const stats={stocks:0,oldTerminals:0,physicalEdges:0,rotDarts:0,faces:0,oldPairs:0,demandEdges:0,assignedTransitions:0,productiveSCCs:0,privatePairs:0,bankTransitions:0,splitNonempty:0,uniqueStocks:0,forcedMatchingEdges:0};
function build(r,sizes,mode){
 let oldColor=[],oldRun=[];for(let i=0;i<r;i++)for(let side=0;side<2;side++)for(let k=0;k<sizes[2*i+side];k++){oldColor.push(side);oldRun.push(i);}
 const n=oldColor.length,N=2*n,rot=Array.from({length:2*N},()=>[]),E=new Set,W=[],oldExpected=new Set,inside=Array.from({length:N},()=>[]),outside=inside.map(()=>[]),coordFace=[];
 function edge(a,b){let e=key(a,b);assert(!E.has(e));E.add(e);}
 function wire(a,b){W.push([a,b]);}
 for(let i=0;i<N;i++){let j=(i+1)%N;edge(i,j);oldExpected.add(key(i,j));wire(2*i,2*j);edge(i,N+i);rot[N+i]=[i];}
 let t=0;
 for(let f of [0,1]){

  if(mode===5){
   let h=f===0?Math.ceil(r/2):Math.floor(r/2);if(!h)continue;
   let q0=t;t+=h;let start=rot.length;for(let j=0;j<2*h;j++)rot.push([]);for(let j=0;j<h;j++)coordFace[q0+j]=f;
   function group(color,index){return Array.from({length:n},(_,i)=>i).filter(i=>oldColor[i]===color&&oldRun[i]===index).map(i=>2*i);}
   for(let j=0;j<2*h;j++){
    let d=Math.floor(j/2),u=start+j;
    if(j+1<2*h){edge(u,u+1);if(j%2===1)wire(2*(N+q0)+j,2*(N+q0)+j+1);}
    let input=f===0?(j%2===1):(j%2===0),l=f===0?d:d+1;
    let bot,top;if(input){let a=(d+1)%r,b=(r-d)%r;bot=group(0,a);top=a===b?[]:group(0,b);}else if(l===0){bot=group(1,0);top=[];}else{let a=l,b=(r-l)%r;bot=group(1,a);top=a===b?[]:group(1,b);}
    for(let a of [...bot,...top]){edge(u,a);wire(2*a,2*(N+q0)+j);(f===0?inside:outside)[a].push(u);}
    let R=[...(j+1<2*h?[u+1]:[]),...top,...(j>0?[u-1]:[]),...bot];rot[u]=f===0?R:R.slice().reverse();
   }
   continue;
  }

  let select=i=>mode===0?f===0:mode===1?i%2===f:mode===2?(i<Math.ceil(r/2)?0:1)===f:((i+Math.floor(i/2))%2===f);
  let L=Array.from({length:n},(_,i)=>i).filter(i=>mode===4?(f===0||oldColor[i]===0&&oldRun[i]>0||oldColor[i]===1&&oldRun[i]<r-1):(oldColor[i]===1||select(oldRun[i])));
  if(!L.some(i=>oldColor[i]===0))continue;
  if(mode!==4){let s=L.findIndex((v,i)=>oldColor[v]===0&&oldColor[L[(i+L.length-1)%L.length]]===1);assert(s>=0);L=L.slice(s).concat(L.slice(0,s));}
  let groups=[];
  for(let i of L){if(!groups.length||oldColor[groups.at(-1)[0]]!==oldColor[i])groups.push([]);groups.at(-1).push(i);}
  assert(groups.length%2===0&&groups.length/2===(mode===4?(r-f):Array.from({length:r},(_,i)=>i).filter(select).length));
  let h=groups.length/2,q0=t;t+=h;let start=rot.length;
  for(let j=0;j<2*h;j++)rot.push([]);
  for(let j=0;j<h;j++)coordFace[q0+j]=f;
  for(let j=0;j<2*h;j++){
   let u=start+j,v=start+(j+1)%(2*h);
   if(j%2===0){edge(u,v);}else if(h>=2&&(mode!==4||j+1<2*h)){edge(u,v);wire(2*(N+q0)+j,2*(N+q0)+((j+1)%(2*h)));}
   const fan=groups[j].map(i=>2*i);for(let a of fan){edge(u,a);wire(2*a,2*(N+q0)+j);(f===0?inside:outside)[a].push(u);}
   let R=h===1?[start+(j^1),...fan]:[...(mode!==4||j+1<2*h?[v]:[]),...(mode!==4||j>0?[start+(j-1+2*h)%(2*h)]:[]),...fan];
   rot[u]=f===0?R:R.slice().reverse();
  }
 }
 assert.equal(t,mode===4?2*r-1:r);
 if(inside.some(a=>a.length)&&outside.some(a=>a.length))stats.splitNonempty++;
 for(let a=0;a<N;a++){let prev=(a+N-1)%N,next=(a+1)%N;rot[a]=[next,...inside[a],prev,N+a,...outside[a]];}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(oldColor[i]!==oldColor[j])oldExpected.add(key(2*i,2*j));
 // Physical sphere verification including all old matching leaves and rim.
 const V=rot.length,seen=new Set;let F=0,sum=0;
 for(let i=0;i<V;i++){assert.equal(new Set(rot[i]).size,rot[i].length);sum+=rot[i].length;for(let j of rot[i])assert(E.has(key(i,j))&&rot[j].includes(i));}
 assert.equal(sum,2*E.size);
 for(let i=0;i<V;i++)for(let j of rot[i]){let a=i,b=j;if(seen.has(a+','+b))continue;F++;do{assert(!seen.has(a+','+b));seen.add(a+','+b);let R=rot[b],k=R.indexOf(a);[a,b]=[b,R[(k+R.length-1)%R.length]];}while(a!==i||b!==j);}
 assert.equal(seen.size,2*E.size);assert.equal(V-E.size+F,2);
 const Q=[0],vis=new Set(Q);for(let u of Q)for(let v of rot[u])if(!vis.has(v)){vis.add(v);Q.push(v);}assert.equal(vis.size,V);
 // Exact old projection and independently computed productive A->B SCCs.
 const G=Array.from({length:2*(N+t)},()=>[]),I=G.map(()=>[]);
 for(let[u,v] of W){G[u].push(v^1);G[v].push(u^1);I[v^1].push(u);I[u^1].push(v);}
 const oldReach=new Map,actual=new Set,AR=new Map,BR=new Map;
 for(let a=0;a<N;a++){let R=reach(G,2*a);oldReach.set(a,R);assert(!R.has(2*a+1));for(let b=a+1;b<N;b++)if(R.has(2*b+1))actual.add(key(a,b));if(a%2===0&&oldColor[a/2]===0)AR.set(a,R);if(a%2===0&&oldColor[a/2]===1)BR.set(a,reach(I,2*a+1));}
 assert.deepEqual(actual,oldExpected);
 const Qs=[];for(let p=0;p<t;p++){let L=[];for(let s of[0,1]){let v=2*(N+p)+s;if([...AR.values()].some(R=>R.has(v))&&[...BR.values()].some(R=>R.has(v)))L.push(v);}assert.equal(L.length,1);Qs.push(L[0]);}
 const component=[],hit=new Set(),rootSCC=new Map;
 for(let a of Qs)if(!hit.has(a)){let R=reach(G,a),S=reach(I,a),Q=Qs.filter(v=>R.has(v)&&S.has(v));let id=component.length;for(let v of Q){assert(!hit.has(v));hit.add(v);rootSCC.set(v,id);}
  let A=[...AR].flatMap(([u,R])=>R.has(a)?[u/2]:[]),B=[...BR].flatMap(([u,R])=>R.has(a)?[u/2]:[]),Aset=new Set(A),Bset=new Set(B),order=Array.from({length:n},(_,i)=>i).filter(i=>Aset.has(i)||Bset.has(i)).map(i=>+Bset.has(i));let changes=order.reduce((a,b,i)=>a+ +(b!==order[(i+1)%order.length]),0);
  assert(changes<=2*Q.length);let faces=new Set(Q.map(v=>coordFace[(v>>1)-N]));assert.equal(faces.size,1);component.push({Aset,Bset,changes,q:Q.length,assigned:0});stats.productiveSCCs++;stats.bankTransitions+=changes;
 }
 for(let i=0;i<n;i++){let j=(i+1)%n;if(oldColor[i]===oldColor[j])continue;let a=oldColor[i]===0?i:j,b=oldColor[i]===1?i:j;let C=component.find(c=>c.Aset.has(a)&&c.Bset.has(b));assert(C);C.assigned++;stats.assignedTransitions++;}
 for(let C of component)assert(C.assigned<=C.changes);assert.equal(component.reduce((s,c)=>s+c.assigned,0),2*r);assert.equal(component.reduce((s,c)=>s+c.q,0),t);
 if(mode>=4){const alive=Array(V).fill(true),Gphys=rot.map(x=>new Set(x));let k=0;while(k<V/2){let u=Gphys.findIndex((x,i)=>alive[i]&&x.size===1);assert(u>=0,'forced matching not unique');let v=[...Gphys[u]][0];assert(alive[v]);for(let w of Gphys[u])Gphys[w].delete(u);for(let w of Gphys[v])Gphys[w].delete(v);Gphys[u].clear();Gphys[v].clear();alive[u]=alive[v]=false;k++;}assert(alive.every(x=>!x));stats.uniqueStocks++;stats.forcedMatchingEdges+=k;}
 stats.stocks++;stats.oldTerminals+=n;stats.physicalEdges+=E.size;stats.rotDarts+=seen.size;stats.faces+=F;stats.oldPairs+=N*(N-1)/2;stats.demandEdges+=oldExpected.size;stats.privatePairs+=t;
 return{r,n,mode,cost:t,SCC:component.length,runCharge:component.map(c=>({q:c.q,changes:c.changes,assigned:c.assigned}))};
}
const rows=[];for(let r=1;r<=40;r++){let sizes=Array.from({length:2*r},(_,i)=>1+((i*7+r*3)%4));for(let mode=0;mode<6;mode++)rows.push(build(r,sizes,mode));}
console.log(JSON.stringify({stats,rows:rows.map(x=>({r:x.r,n:x.n,mode:x.mode,cost:x.cost,SCC:x.SCC,bankTransitions:x.runCharge.reduce((s,c)=>s+c.changes,0),assigned:x.runCharge.reduce((s,c)=>s+c.assigned,0)}))}));
