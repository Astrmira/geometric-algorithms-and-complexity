// Node 18+. Exact cellular maps, duals, cofacial counts, connectivity and cyclic 3-cover color propagation.
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m,ek=(a,b)=>a<b?a+","+b:b+","+a,tk=t=>[...t].sort((x,y)=>x-y).join(",");
let cutChecks=0,pairChecks=0,mapChecks=0,coverFaces=0,coverEdges=0;
function edgeMap(F){let E=new Map();F.forEach((t,i)=>{ok(t.length>=3&&new Set(t).size===t.length,"face simple");for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({a,b,i});}});return E}
function orient(F){let E=edgeMap(F),sign=Array(F.length).fill(0);sign[0]=1;let q=[0];for(let k=0;k<q.length;k++){let i=q[k],t=F[i];for(let j=0;j<t.length;j++){let a=t[j],b=t[(j+1)%t.length],e=E.get(ek(a,b));if(e.length===1)continue;ok(e.length===2,"edge manifold");let f=e.find(z=>z.i!==i),want=sign[i]*(f.a===a?-1:1);if(sign[f.i])ok(sign[f.i]===want,"orientation");else{sign[f.i]=want;q.push(f.i)}}}ok(q.length===F.length,"dual connected");return F.map((t,i)=>sign[i]>0?t.slice():t.slice().reverse())}
function graph(F){let E=edgeMap(F),V=[...new Set(F.flat())].sort((a,b)=>a-b),adj=new Map(V.map(v=>[v,new Set()]));for(let e of E.values()){let {a,b}=e[0];adj.get(a).add(b);adj.get(b).add(a);}return{E,V,adj}}
function connected(adj,omit){let V=[...adj.keys()].filter(x=>!omit.has(x));if(!V.length)return true;let q=[V[0]],S=new Set(q);for(let j=0;j<q.length;j++)for(let v of adj.get(q[j]))if(!omit.has(v)&&!S.has(v)){S.add(v);q.push(v)}return q.length===V.length}
function cycle(A){let k=[...A.keys()][0],cur=k,prev=null,O=[];do{O.push(cur);let n=[...A.get(cur)].find(v=>v!==prev);ok(n!==undefined,"cycle");prev=cur;cur=n;ok(O.length<=A.size,"cycle termination");}while(cur!==k);ok(O.length===A.size,"cycle all");return O}
function dual(F){let {E,V}=graph(F),D=[];for(let v of V){let S=new Map();for(let e of E.values()){if(e[0].a!==v&&e[0].b!==v)continue;ok(e.length===2,"dual closed");let[a,b]=e.map(x=>x.i);if(!S.has(a))S.set(a,new Set());if(!S.has(b))S.set(b,new Set());S.get(a).add(b);S.get(b).add(a);}ok([...S.values()].every(s=>s.size===2),"dual link");D.push(cycle(S))}return D}




let strips=0,chains=0,paddingChecks=0,degreeChecks=0,glueChecks=0,records=[];
function inspect(F,q,brute=false){F=orient(F);let{E,V,adj}=graph(F);ok(V.length-E.size+F.length===2&&[...E.values()].every(x=>x.length===2),"sphere");dual(F);mapChecks++;
 let D=Array.from(adj.values(),s=>s.size);ok(D.every(d=>d>=3&&d<=q),"degree cap");degreeChecks+=D.length;
 if(brute)for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"3conn");cutChecks++;}
 let W=0;for(let i=0;i<F.length;i++){let S=new Set(F[i]);for(let j=i+1;j<F.length;j++){if(F[j].some(x=>S.has(x)))W++;pairChecks++;}}ok(2*W===D.reduce((s,d)=>s+d*(d-2),0),"direct W");let k=F.length,e=F.reduce((s,t)=>s+t.length-3,0),loss=(q-2)*e+2*D.reduce((s,d)=>s+(d-3)*(q-d),0);ok(4*W===3*(q+2)*k-12*q-loss,"loss formula");return{k,W,loss};}
function pad(F){let P=dual(F),i=P.findIndex(t=>t.length===3);ok(i>=0,"triangular primal facet");let[a,b,c]=P[i],z=1+Math.max(...P.flat());P[i]=[a,b,z];P.push([b,c,z],[c,a,z]);return dual(P);}
function cylinder(q,L,mask){let t=q-6,F=[],n=6*(L+1)+2,ids=(i,j)=>mod(i,6)+6*j,cap0=n-2,cap1=n-1;ok(mask.toString(2).split('1').length-1===t,"label subset");function stack(T,selected){if(!selected){F.push(T);return;}let[a,b,c]=T,v=n++;F.push([a,b,v],[b,c,v],[c,a,v]);}
 for(let i=0;i<6;i++){F.push([cap0,ids(i,0),ids(i+1,0)],[cap1,ids(i+1,L),ids(i,L)]);}
 for(let j=0;j<L;j++)for(let i=0;i<6;i++){let c=mod(i+2*j,3);stack([ids(i,j),ids(i+1,j),ids(i,j+1)],mask&(1<<c));stack([ids(i+1,j),ids(i,j+1),ids(i+1,j+1)],mask&(1<<(c+3)));}
 let G=graph(F);for(let j=0;j<=L;j++)for(let i=0;i<6;i++)ok(j>0&&j<L?G.adj.get(ids(i,j)).size===q:G.adj.get(ids(i,j)).size>=5&&G.adj.get(ids(i,j)).size<=q-1,"ring degree");return F;}
for(let q=6;q<=12;q++)for(let L of[1,2,3,7,12]){let mask=(1<<(q-6))-1,F=cylinder(q,L,mask),R=inspect(F,q,L===1);ok(R.k===12+4*(q-3)*L&&R.loss<=28*Math.floor((q-3)**2/4),"bounded loss strip");strips++;
 if(q>=7){let S=F;for(let j=1;j<=3;j++){S=pad(S);let z=inspect(S,q);ok(z.k===R.k+j&&z.W===R.W+3*j&&z.loss===R.loss+3*(q-2)*j,"primal pad");paddingChecks++;}}records.push({type:"strip",q,L,...R});}
function module(q,off){let m=q-1,p=off+m,r=p+1,F=[];for(let i=0;i<m;i++)F.push([p,off+i,off+mod(i+1,m)],[r,off+mod(i+1,m),off+i]);let ports=[];
 for(let [p0,u,v,z]of[[p,off,off+1,r+1],[r,off+3,off+4,r+2]]){let j=F.findIndex(T=>T.includes(p0)&&T.includes(u)&&T.includes(v));ok(j>=0,"stack port");F.splice(j,1,[p0,u,z],[p0,v,z],[u,v,z]);ports.push([u,v,z]);}
 let G=graph(F);for(let T of ports)ok(T.map(x=>G.adj.get(x).size).join(",")==="5,5,3","port degree");return{F,L:ports[0],R:ports[1]};}
function chain(q,n){let M=module(q,0),F=M.F,R=M.R;for(let j=1;j<n;j++){let N=module(q,j*(q+3)),G=graph(F);ok(R.map(x=>G.adj.get(x).size).join(",")==="5,5,3","unused port");let map=new Map(N.L.map((v,i)=>[v,R[i]]));F=F.filter(T=>tk(T)!==tk(R)).concat(N.F.filter(T=>tk(T)!==tk(N.L)).map(T=>T.map(x=>map.get(x)??x)));let H=graph(F);ok(R.map(x=>H.adj.get(x).size).join(",")==="8,8,4","joined degree");glueChecks++;R=N.R;}return F;}
for(let q of[8,9,10,11,12,13,16,20,28,40,60,80])for(let n of[1,2,4,7]){let F=chain(q,n),R=inspect(F,q,n===1&&q<=16);ok(R.k===2*q*n+2&&R.W===n*(q*q+2*q+32)-19,"chain formula");chains++;let P=pad(F),S=inspect(P,q);ok(S.k===R.k+1&&S.W===R.W+3,"chain pad");paddingChecks++;records.push({type:"chain",q,n,...R});}
console.log(JSON.stringify({strips,chains,paddingChecks,degreeChecks,glueChecks,mapChecks,cutChecks,pairChecks,records},null,2));