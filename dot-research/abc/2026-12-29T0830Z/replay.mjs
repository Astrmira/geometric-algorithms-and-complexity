import { readFileSync } from "node:fs";
const seeds=JSON.parse(readFileSync(new URL("./seeds.json",import.meta.url),"utf8"));
// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}


const table=[8,6,12,18,0,14,12,14,8,18],profiles=[];
for(let r=0;r<10;r++){let min=Infinity,sol=[];for(let e=0;e<6;e++)for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=0;d<6;d++){
 if(mod(e-r,2)||mod(r+16+3*e-4*a-3*b-2*c-d,5))continue;let loss=6*e+8*(a+d)+12*(b+c);if(loss<min){min=loss;sol=[]}if(loss===min)sol.push([e,a,b,c,d]);}
 ok(min===table[r]&&sol.length===1,"integer minimum");profiles.push({r,loss:min,profile:sol[0]});}
const pop=x=>x.toString(2).split('1').length-1,encode=a=>a.reduce((s,x,i)=>s+x*4**i,0);
function vectors(m,z){ok(Number.isInteger(z)&&z>=0&&z<2**(2*m),"band mask");let a=Array(m).fill(0),b=a.slice();for(let i=0;i<m;i++){if(z&(1<<(2*i))){a[i]++;a[(i+1)%m]++;b[i]++;}if(z&(1<<(2*i+1))){a[(i+1)%m]++;b[i]++;b[(i+1)%m]++;}}return[a,b]}
let pumps=0,transitions=0;
function checkPump(m,base,p){ok(p.i>=1&&p.i<base.length,"interior insertion");let c=vectors(m,base[p.i-1])[1].map(x=>2-x);ok(c.every(x=>x>=0&&x<=2)&&encode(c)===p.state,"initial state");let A=vectors(m,base[p.i])[0];ok(A.every((x,i)=>x===c[i]),"original continuation");let selected=0;pumps++;
 for(let z of p.masks){let[a,b]=vectors(m,z);ok(a.every((v,i)=>v===c[i])&&b.every(v=>v<=2),"legal transition");c=b.map(x=>2-x);selected+=pop(z);transitions++;}
 ok(encode(c)===p.state,"closed state");ok(selected===2*p.masks.length*m/3,"new selection count");return 2*(m*p.masks.length+selected);}
function expand(B,p,num){let A=B.slice();for(let j=0;j<num;j++)A.splice(p.i,0,...p.masks);return A}
function build(seed,pa,pb,step1,step2){let H=[],select=[],n=0;const newIds=m=>Array.from({length:m},()=>n++),poleL=n++,poleR=n++,[m,h]=seed.widths;
 let a=expand(seed.leftBands,seed.pumpLeft,pa),b=expand(seed.rightBands,seed.pumpRight,pb);
 let left=Array.from({length:a.length+1},()=>newIds(m)),right=Array.from({length:b.length+1},()=>newIds(h));
 function face(t,use){H.push(t);select.push(Boolean(use))}
 function cap(p,Q,z){let m=Q.length;ok(z<2**m,"cap mask");for(let i=0;i<m;i++)face([p,Q[i],Q[(i+1)%m]],z&(1<<i))}
 function band(A,B,z){let m=A.length;ok(B.length===m,"width");for(let i=0;i<m;i++){face([A[i],A[(i+1)%m],B[i]],z&(1<<(2*i)));face([A[(i+1)%m],B[i],B[(i+1)%m]],z&(1<<(2*i+1)));}}
 cap(poleL,left[0],seed.leftCap);cap(poleR,right.at(-1),seed.rightCap);
 for(let i=0;i<a.length;i++)band(left[i],left[i+1],a[i]);for(let i=0;i<b.length;i++)band(right[i],right[i+1],b[i]);
 let A=left.at(-1),B=right[0],x=0,y=0,seen=new Set();ok(pop(seed.transitionWord)===m&&seed.transitionWord<2**(m+h),"transition word");
 for(let j=0;j<m+h;j++){let key=x+","+y;ok(!seen.has(key),"cross edge distinct");seen.add(key);
 if(seed.transitionWord&(1<<j)){face([A[x],A[(x+1)%m],B[y]],seed.transition&(1<<j));x=(x+1)%m}
 else {face([A[x],B[y],B[(y+1)%h]],seed.transition&(1<<j));y=(y+1)%h}}
 ok(x===0&&y===0,"transition closure");
 const E=edgeMap(H);ok(E.size===3*n-6&&H.length===2*n-4&&[...E.values()].every(t=>t.length===2),"core sphere");dual(orient(H));
 let coreN=n,F=[];for(let j=0;j<H.length;j++){let [a,b,c]=H[j];if(select[j]){let v=n++;F.push([a,b,v],[b,c,v],[c,a,v])}else F.push(H[j])}
 let {adj}=graph(F);for(let i=0;i<n;i++){let d=i===poleL?seed.pole:i===left[0][0]?seed.ring0:i===left[0][1]?seed.ring1:i<coreN?8:3;ok(adj.get(i).size===d,"requested degree: "+[seed.residue,i,d,adj.get(i).size]);}
 if(seed.delete!=="none"){let u=seed.delete==="pole"?poleL:left[0][0],v=seed.delete==="pole"?left[0][0]:left[0][1],hit=F.map((t,j)=>t.includes(u)&&t.includes(v)?j:-1).filter(j=>j>=0);ok(hit.length===2,"deletion edge");let[a,b]=hit.map(j=>F[j].find(x=>x!==u&&x!==v));ok(!adj.get(a).has(b),"opposites nonadjacent");F=F.filter((_,j)=>!hit.includes(j)).concat([[u,a,v,b]]);}
 ok(F.length===seed.k+step1*pa+step2*pb,"pump size");return F;}
function inspect(F,k,base){F=orient(F);let{E,V,adj}=graph(F);ok(F.length===k&&V.length-E.size+F.length===2&&[...E.values()].every(t=>t.length===2),"sphere Euler");dual(F);mapChecks++;
 if(base){for(let i=0;i<V.length;i++){ok(connected(adj,new Set([V[i]])),"one cut");cutChecks++;for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"two cut");cutChecks++;}}}
 const ds=V.map(v=>adj.get(v).size);ok(ds.every(d=>d>=3&&d<=8),"vertex cap");let d=[3,4,5,6,7,8].map(x=>ds.filter(v=>v===x).length),e=F.reduce((s,t)=>s+t.length-3,0),loss=6*e+8*(d[1]+d[4])+12*(d[2]+d[3]);ok(loss===table[k%10],"minimum loss");
 let W=0;for(let i=0;i<F.length;i++){let S=new Set(F[i]);for(let j=i+1;j<F.length;j++){if(F[j].some(x=>S.has(x)))W++;pairChecks++;}}
 ok(W===(30*k-96-loss)/4&&2*W===ds.reduce((s,v)=>s+v*(v-2),0),"cofacial objective");return{k,vertices:V.length,degreeHistogram:d,excess:e,loss,W};}
function subdivide(F){let P=dual(F),i=P.findIndex(t=>t.length===3),u=P[i][0],v=P[i][1],j=P.findIndex((t,k)=>k!==i&&t.some((x,p)=>ek(x,t[(p+1)%t.length])===ek(u,v)));
 ok(j>=0&&P[j].length===8,"triangle octagon edge");let z=1+Math.max(...P.flat());for(let x of [i,j]){let t=P[x],p=t.findIndex((x,y)=>ek(x,t[(y+1)%t.length])===ek(u,v));t.splice(p+1,0,z)}
 let T=P[j],p=T.indexOf(z);T=T.slice(p).concat(T.slice(0,p));P[j]=T.slice(0,3);P.push(T.slice(2).concat([z]));ok(P[j].length===3&&P.at(-1).length===8,"octagon split");return dual(P);}
let categories=[],records=[],derived=[];
for(let row of seeds){let[m,h]=row.widths,step1=checkPump(m,row.leftBands,row.pumpLeft),step2=checkPump(h,row.rightBands,row.pumpRight);ok((m===3&&step1===30&&step2===40)||(m===4&&step1===40&&step2===100),"step sizes");categories.push({k:row.k,steps:[step1,step2]});let rec={residue:row.residue,modulus:row.modulus,results:[]};
for(let[a,b]of[[0,0],[1,0],[0,1],[1,1],[2,2]]){let F=build(row,a,b,step1,step2),k=row.k+step1*a+step2*b;rec.results.push({a,b,...inspect(F,k,a===0&&b===0)});if(row.k%10===4){let R=subdivide(F);derived.push({source:row.k,a,b,...inspect(R,k+1,a===0&&b===0)});}}
 records.push(rec);if(row.k%10===4)categories.push({k:row.k+1,steps:[step1,step2]});}
let coverageChecks=0;for(let k=206;k<=5000;k++){let okk=false;for(let c of categories){for(let a=0;a*c.steps[0]<=k-c.k;a++)if((k-c.k-a*c.steps[0])%c.steps[1]===0){okk=true;break}if(okk)break}ok(okk,"coverage");coverageChecks++;}
console.log(JSON.stringify({profiles,categories,pumps,transitions,mapChecks,cutChecks,pairChecks,coverageChecks,baseRecords:records.map(x=>({residue:x.residue,modulus:x.modulus,base:x.results[0],twicePumped:x.results.at(-1)})),derivedBase:derived.filter(x=>x.a===0&&x.b===0)},null,2));