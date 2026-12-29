import { readFileSync } from "node:fs";
const seed=JSON.parse(readFileSync(new URL("./seed.json",import.meta.url),"utf8"));
// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}



const table=[0,17,30,27],profiles=[];
for(let r=0;r<4;r++){let P=[];for(let e=0;e<=4;e++)for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3;d++)for(let h=0;h<=3;h++){
 if(mod(e-r,2)||mod(3*r+36+7*e-2*(5*a+4*b+3*c+2*d+h),12))continue;let loss=7*e+10*(a+h)+16*(b+d)+18*c;if(loss>table[r])continue;
 let blocked=false;if(r===2&&e===0){let exceptional=a+b+d+h;blocked=exceptional===0||exceptional===2;}if(r===3&&e===1&&a+b+c+h===0&&d===1)blocked=true;
 P.push({loss,profile:[e,a,b,c,d,h],blocked});}
 P.sort((x,y)=>x.loss-y.loss);ok(P.filter(x=>!x.blocked).every(x=>x.loss>=table[r])&&P.some(x=>!x.blocked&&x.loss===table[r]),"complete arithmetic/color exclusion table");profiles.push({r,candidates:P});}
const pop=x=>x.toString(2).split('1').length-1,enc=a=>a.reduce((s,x,i)=>s+x*4**i,0);
function vectors(m,z){ok(Number.isInteger(z)&&z>=0&&z<2**(2*m),"band mask");let a=Array(m).fill(0),b=a.slice();for(let i=0;i<m;i++){if(z&(1<<(2*i))){a[i]++;a[(i+1)%m]++;b[i]++;}if(z&(1<<(2*i+1))){a[(i+1)%m]++;b[i]++;b[(i+1)%m]++;}}return[a,b]}
let pumps=0,transitions=0;
for(let p of seed.pumps){let B=p.width===5?seed.leftBands:seed.midBands,c=vectors(p.width,B[p.i-1])[1].map(x=>3-x);ok(enc(c)===p.state&&vectors(p.width,B[p.i])[0].every((v,i)=>v===c[i]),"initial/end continuation");let sel=0;for(let z of p.masks){let[a,b]=vectors(p.width,z);ok(a.every((v,i)=>v===c[i])&&b.every(x=>x<=3),"legal pump");c=b.map(x=>3-x);sel+=pop(z);transitions++}ok(enc(c)===p.state&&sel===p.width*p.masks.length&&p.step===2*(sel+p.width*p.masks.length),"closed pump");pumps++;}
function build(a,b,c){let H=[],S=[],n=0,pL=n++,pR=n++,ids=m=>Array.from({length:m},()=>n++),pumps=seed.pumps;
 let left=seed.leftBands.slice(),mid=seed.midBands.slice(),right=seed.rightBands.slice();
 left.splice(1,0,...Array.from({length:a},()=>pumps[0].masks).flat(),...Array.from({length:b},()=>pumps[1].masks).flat());mid.splice(1,0,...Array.from({length:c},()=>pumps[2].masks).flat());
 let L=Array.from({length:left.length+1},()=>ids(5)),C=Array.from({length:mid.length+1},()=>ids(6)),R=Array.from({length:right.length+1},()=>ids(5));
 function face(t,use){H.push(t);S.push(Boolean(use))}
 function cap(p,r,z){for(let i=0;i<r.length;i++)face([p,r[i],r[(i+1)%r.length]],z&(1<<i))}
 function band(A,B,z){ok(A.length===B.length,"ordinary width");let m=A.length;for(let i=0;i<m;i++){face([A[i],A[(i+1)%m],B[i]],z&(1<<(2*i)));face([A[(i+1)%m],B[i],B[(i+1)%m]],z&(1<<(2*i+1)))}}
 function transition(A,B){let m=A.length,h=B.length,i=0,j=0,V=new Set();ok(pop(seed.transitionWord)===m,"transition count");for(let t=0;t<m+h;t++){let k=i+","+j;ok(!V.has(k),"distinct cross edge");V.add(k);
 if(seed.transitionWord&(1<<t)){face([A[i],A[(i+1)%m],B[j]],seed.transitionMask&(1<<t));i=(i+1)%m}else{face([A[i],B[j],B[(j+1)%h]],seed.transitionMask&(1<<t));j=(j+1)%h}}ok(i===0&&j===0,"transition closure")}
 cap(pL,L[0],seed.leftCap);cap(pR,R[0],seed.rightCap);left.forEach((z,i)=>band(L[i],L[i+1],z));mid.forEach((z,i)=>band(C[i],C[i+1],z));right.forEach((z,i)=>band(R[i],R[i+1],z));transition(L.at(-1),C[0]);transition(R.at(-1),seed.rightBoundaryPermutation.map(i=>C.at(-1)[i]));
 let E=edgeMap(H);ok(E.size===3*n-6&&H.length===2*n-4&&[...E.values()].every(t=>t.length===2),"core sphere");dual(orient(H));let coreN=n,F=[];
 for(let j=0;j<H.length;j++){let[a,b,c]=H[j];if(S[j]){let v=n++;F.push([a,b,v],[b,c,v],[c,a,v]);}else F.push(H[j]);}
 let {adj}=graph(F);ok([...adj.keys()].every(i=>adj.get(i).size===(i<coreN?9:3)),"core final equality degrees");ok(F.length===268+40*a+100*b+288*c,"pump face count");
 return{F,pL,ring0:L[0][0],firstInserted:coreN};}
function inspect(F,k,brute){F=orient(F);let{E,V,adj}=graph(F);ok(F.length===k&&V.length-E.size+F.length===2&&[...E.values()].every(t=>t.length===2),"sphere Euler");dual(F);mapChecks++;
 if(brute){for(let i=0;i<V.length;i++){ok(connected(adj,new Set([V[i]])),"one cut");cutChecks++;for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"two cut");cutChecks++;}}}
 const ds=V.map(v=>adj.get(v).size);ok(ds.every(d=>d>=3&&d<=9),"cap9");let d=[3,4,5,6,7,8,9].map(x=>ds.filter(v=>v===x).length),e=F.reduce((s,t)=>s+t.length-3,0),loss=7*e+10*(d[1]+d[5])+16*(d[2]+d[4])+18*d[3];ok(loss===table[k%4],"minimum loss");
 let W=0;for(let i=0;i<F.length;i++){let S=new Set(F[i]);for(let j=i+1;j<F.length;j++){if(F[j].some(x=>S.has(x)))W++;pairChecks++;}}
 ok(W===(33*k-108-loss)/4&&2*W===ds.reduce((s,v)=>s+v*(v-2),0),"cofacial objective");return{k,vertices:V.length,degreeHistogram:d,excess:e,loss,W};}
function subdivide(F){let P=dual(F),i=P.findIndex(t=>t.length===3),u=P[i][0],v=P[i][1],j=P.findIndex((t,k)=>k!==i&&t.some((x,p)=>ek(x,t[(p+1)%t.length])===ek(u,v)));
 ok(j>=0&&P[j].length===9,"triangle nonagon edge");let z=1+Math.max(...P.flat());for(let x of [i,j]){let t=P[x],p=t.findIndex((x,y)=>ek(x,t[(y+1)%t.length])===ek(u,v));t.splice(p+1,0,z)}
 let T=P[j],p=T.indexOf(z);T=T.slice(p).concat(T.slice(0,p));P[j]=T.slice(0,3);P.push(T.slice(2).concat([z]));ok(P[j].length===3&&P.at(-1).length===9,"nonagon split");return dual(P);}
function deleteEdge(F,u,v){let{adj}=graph(F),hit=F.map((t,j)=>t.includes(u)&&t.includes(v)?j:-1).filter(j=>j>=0);ok(hit.length===2&&adj.get(u).size===9&&adj.get(v).size===9,"regular edge");let[a,b]=hit.map(j=>F[j].find(x=>x!==u&&x!==v));ok(!adj.get(a).has(b),"opposites nonadjacent");return F.filter((_,j)=>!hit.includes(j)).concat([[u,a,v,b]])}
function removeDegree3(F,v){let N=[...new Set(F.filter(t=>t.includes(v)).flat().filter(x=>x!==v))];ok(N.length===3&&!F.some(t=>tk(t)===tk(N)),"replace inserted triangle");return F.filter(t=>!t.includes(v)).concat([N]);}
let variants=[];for(let[a,b,c]of[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,1]]){let{F,pL,ring0,firstInserted}=build(a,b,c),k=F.length,brute=!a&&!b&&!c;variants.push({a,b,c,records:[inspect(F,k,brute),inspect(removeDegree3(F,firstInserted),k-2,brute),inspect(deleteEdge(F,pL,ring0),k-1,brute),inspect(subdivide(F),k+1,brute)]});}
let reps=Array(10).fill(Infinity);for(let b=0;b<2;b++)for(let c=0;c<5;c++){let v=25*b+72*c;reps[v%10]=Math.min(reps[v%10],v)}ok(reps.every(Number.isFinite),"all residues");let conductor=Math.max(...reps)-9;ok(conductor===304,"conductor");let coverageChecks=0;
for(let k=1482;k<=6000;k++){let u=mod(k,4),base=k+(u===2?2:u===3?1:u===1?-1:0),t=(base-268)/4;ok(Number.isInteger(t)&&t>=reps[t%10]&&(t-reps[t%10])%10===0,"coverage");coverageChecks++;}
console.log(JSON.stringify({profiles,pumps,transitions,mapChecks,cutChecks,pairChecks,reps,conductor,coverageChecks,variants},null,2));