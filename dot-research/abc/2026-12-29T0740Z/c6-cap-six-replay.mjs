// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}
function inspect(F,want,brute=true){F=orient(F);let {E,V,adj}=graph(F);ok([...E.values()].every(t=>t.length===2)&&V.length-E.size+F.length===2,"sphere Euler");dual(F);mapChecks++;
 if(brute){ok(connected(adj,new Set()),"connected");for(let i=0;i<V.length;i++){ok(connected(adj,new Set([V[i]])),"one cut");cutChecks++;for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"two cut");cutChecks++;}}}
 let d=V.map(v=>adj.get(v).size);ok(d.every(x=>x>=3&&x<=6),"cap-six degree");
 let excess=F.reduce((s,t)=>s+t.length-3,0),N=d.filter(x=>x===4||x===5).length,half=d.reduce((s,x)=>s+x*(x-2),0)/2;
 let W=0;for(let i=0;i<F.length;i++){let S=new Set(F[i]);for(let j=i+1;j<F.length;j++){pairChecks++;if(F[j].some(x=>S.has(x)))W++;}}
 ok(W===half&&W===6*F.length-18-excess-N&&W===want,"cofacial count");
 return{n:V.length,k:F.length,E:excess,N,W,degreeHistogram:[3,4,5,6].map(k=>d.filter(x=>x===k).length),faceHistogram:F.reduce((o,t)=>(o[t.length]=(o[t.length]||0)+1,o),{}),F};}
function torus(I,a=1){let M=2*I,red=(x,y)=>{let v=mod(y,2);return[mod(x-(y-v)*a,M),v]},id=(x,y)=>{let [u,v]=red(x,y);return v*M+u},orb=(x,y)=>Math.min(id(x,y),id(-x,-y));let keys=new Map(),C=[],faces=new Map();
for(let y=0;y<2;y++)for(let x=0;x<M;x++){let z=orb(x,y);if(!keys.has(z)){keys.set(z,C.length);C.push([z%M,Math.floor(z/M)])}}
 const v=(x,y)=>keys.get(orb(x,y));
 for(let y=0;y<2;y++)for(let x=0;x<M;x++)for(let t of[[v(x,y),v(x+1,y),v(x,y+1)],[v(x+1,y),v(x,y+1),v(x+1,y+1)]]){ok(new Set(t).size===3,"quotient triangle");faces.set(tk(t),t)}
 return{C,F:[...faces.values()],v};}
function mergeAcross(F,u,v){let hit=F.map((t,i)=>t.includes(u)&&t.includes(v)?i:-1).filter(i=>i>=0);ok(hit.length===2,"merge edge");let[a,b]=hit.map(i=>F[i].find(x=>x!==u&&x!==v));return F.filter((_,i)=>!hit.includes(i)).concat([[u,a,v,b]])}
function removeBranch(F,v){let C=[...new Set(F.filter(t=>t.includes(v)).flat().filter(x=>x!==v))];ok(C.length===3,"degree-three branch");return F.filter(t=>!t.includes(v)).concat([C])}
function bg(F){let P=dual(F),A=P.findIndex(t=>t.length===3);let T=P[A],u=T[0],v=T[1],H=P.findIndex((t,i)=>i!==A&&t.includes(u)&&t.includes(v)&&t.some((x,j)=>ek(x,t[(j+1)%t.length])===ek(u,v)));
 ok(H>=0&&P[H].length===6,"triangle hex");let w=Math.max(...P.flat())+1;
 for(const i of[A,H]){let t=P[i],j=t.findIndex((x,k)=>ek(x,t[(k+1)%t.length])===ek(u,v));t.splice(j+1,0,w)}
 let z=P[H],j=z.indexOf(w);z=z.slice(j).concat(z.slice(0,j));P[H]=z.slice(0,3);P.push(z.slice(2).concat([w]));ok(P[H].length===3&&P.at(-1).length===6,"split heptagon");return dual(P)}
function pyramid(n){let F=[Array.from({length:n-1},(_,i)=>i)];for(let i=0;i<n-1;i++)F.push([n-1,i,(i+1)%(n-1)]);return dual(F)}
let tetra=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],small=[];
small.push(inspect(tetra,6));small.push(inspect(pyramid(5),10));small.push(inspect(dual([[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[0,2,5,3]]),15));small.push(inspect(pyramid(7),21));
let F=tetra.filter(t=>tk(t)!=="0,1,2"&&tk(t)!=="0,1,3").concat([[0,1,4],[1,2,4],[0,2,4],[0,1,5],[1,3,5],[0,3,5]]);small.push(inspect(F,26));
F=[[0,1,2],[0,2,3,4],[0,4,5],...Array.from({length:6},(_,i)=>[6,i,(i+1)%6])];small.push(inspect(F,32)); 
let families=[],diskFixtures=[];for(let I=3;I<=32;I++){let{F,v}=torus(I),k=4*I;
 let records=[inspect(F,6*k-18,I<=12),inspect(removeBranch(F,v(0,0)),6*(k-2)-21,I<=12),inspect(mergeAcross(F,v(1,0),v(0,1)),6*(k-1)-21,I<=12),inspect(bg(F),6*(k+1)-20,I<=12)];families.push({I,records:records.map(({F,...x})=>x)});if(I<=9)diskFixtures.push(records[3].F)}
// Cyclic triple cover by cutting along an edge path. The DSU glues oriented triangle corners.
function path(F,a,bset){let{adj}=graph(F),q=[a],p=new Map([[a,null]]);for(let j=0;j<q.length;j++){let v=q[j];if(bset.has(v)){let out=[];while(v!==null){out.push(v);v=p.get(v)}return out.reverse()}for(let x of adj.get(v))if(!p.has(x)){p.set(x,v);q.push(x)}}throw Error("no path")}
function cover(F,P,closed){F=orient(F);ok(F.every(t=>t.length===3),"triangle cover");let E=edgeMap(F),cut=new Map(P.slice(1).map((b,i)=>[ek(P[i],b),[P[i],b]]));
 let n=F.length*9,dsu=Array.from({length:n},(_,i)=>i),find=x=>{while(x!==dsu[x]){dsu[x]=dsu[dsu[x]];x=dsu[x]}return x},join=(x,y)=>{x=find(x);y=find(y);if(x!==y)dsu[x]=y};
 const slot=(f,s,v)=>9*f+3*s+F[f].indexOf(v);
 for(let [k,e]of E){if(e.length===1)continue;let[f,g]=e,shift=0;if(cut.has(k)){let[a,b]=cut.get(k);shift=f.a===a&&f.b===b?1:-1;}for(let s=0;s<3;s++)for(let v of[f.a,f.b])join(slot(f.i,s,v),slot(g.i,mod(s+shift,3),v))}
 let keys=new Map(),L=[],original=[],representatives=[];for(let f=0;f<F.length;f++)for(let s=0;s<3;s++){let t=F[f].map(v=>{let r=find(slot(f,s,v));if(!keys.has(r)){keys.set(r,keys.size);original.push(v);representatives.push([f,s,v])}else ok(original[keys.get(r)]===v,"base vertex invariant");return keys.get(r)});L.push(t)}
 const {E:EE,V,adj}=graph(L);ok(V.length-EE.size+L.length===(closed?2:1),"cover Euler");ok(L.length===3*F.length,"3 faces");let deck=representatives.map(([f,s,v])=>keys.get(find(slot(f,mod(s+1,3),v))));ok(new Set(deck).size===V.length,"deck permutation");
 let bE=[...EE.values()].filter(e=>e.length===1),bV=new Set(bE.flat().flatMap(e=>[e.a,e.b]));
 for(let v of V)if(!bV.has(v))ok(adj.get(v).size%3===0,"interior degrees divisible by3");
 // Propagate color by the unique missing color, using faces and oriented edge incidences.
 let c=new Map(L[0].map((v,i)=>[v,i])),S=new Set([0]),queue=[0];
 for(let j=0;j<queue.length;j++){let i=queue[j],t=L[i],used=t.map(v=>c.get(v));ok(used.every(x=>x!==undefined)&&new Set(used).size===3,"proper face");let missing=[0,1,2,3].find(x=>!used.includes(x));
  for(let z=0;z<3;z++){let e=EE.get(ek(t[z],t[(z+1)%3]));if(e.length===1)continue;let k=e.find(a=>a.i!==i).i,w=L[k].find(x=>!t.includes(x));ok(w!==undefined,"opposite vertex");if(c.has(w))ok(c.get(w)===missing,"trivial monodromy");else c.set(w,missing);if(!S.has(k)){S.add(k);queue.push(k)}}}
 ok(queue.length===L.length&&c.size===V.length,"global coloring");let missing=[0,0,0,0];for(let t of L){let g=t.map(v=>c.get(v));missing[[0,1,2,3].find(x=>!g.includes(x))]++}
 let perm=[0,1,2,3].map(i=>c.get(deck[V.find(v=>c.get(v)===i)]));ok(V.every(v=>perm[c.get(v)]===c.get(deck[v])),"deck color permutation");
 coverFaces+=L.length;coverEdges+=EE.size;
 if(closed){ok(!bV.size&&missing.every(x=>x===missing[0]),"sphere counts");let fix=V.filter(v=>deck[v]===v);ok(fix.length===2&&c.get(fix[0])===c.get(fix[1])&&perm.filter((v,i)=>v===i).length===1,"branched fixed color");return{vertices:V.length,faces:L.length,missing,deckColors:perm,fixedColors:fix.map(v=>c.get(v))}}
 else {ok(bV.size===12&&bE.length===12,"boundary cover");let B=[0,0,0,0];for(let v of bV)B[c.get(v)]++;let m=B.indexOf(0),s=missing[(m+1)%4];ok(B.filter(x=>x===4).length===3&&missing[m]===s-4&&missing.every((x,i)=>i===m||x===s),"disk missing-color formula");return{vertices:V.length,faces:L.length,missing,boundaryColors:B,deckColors:perm}}}
const sphereFixture=[[0,1,2],[0,1,5],[0,2,4],[2,1,6],[3,1,6],[3,0,7],[1,3,5],[3,0,5],[4,2,7],[6,3,2],[0,4,7],[3,2,7]];
let{V,adj}=graph(sphereFixture),ex=V.filter(v=>adj.get(v).size%3);ok(ex.length===2&&!adj.get(ex[0]).has(ex[1]),"sphere fixture");let coverResults=[{sphere:cover(sphereFixture,path(sphereFixture,ex[0],new Set([ex[1]])),true)}];
for(let F of diskFixtures){let Q=F.find(t=>t.length===4),D=F.filter(t=>t.length===3),{V,adj}=graph(D),b=new Set(Q),w=V.find(v=>!b.has(v)&&adj.get(v).size%3);ok(w!==undefined,"disk branch");coverResults.push({disk:cover(D,path(D,w,b),false)})}
console.log(JSON.stringify({mapChecks,cutChecks,pairChecks,coverFaces,coverEdges,small:small.map(({F,...x})=>x),selectedFamilySummaries:families.filter(x=>[3,4,5,12,32].includes(x.I)),coverResults},null,2));