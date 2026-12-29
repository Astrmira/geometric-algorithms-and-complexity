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




const table=[12,28,24,28,0,20,24,32,12,8,20,32,20,20],profiles=[];
let pc=0,transitions=0,coverage=0,iface=0;
for(let r=0;r<14;r++){let P=[];for(let e=0;e<=4;e++)for(let a=0;a<=2;a++)for(let b=0;b<=1;b++)for(let c=0;c<=1;c++)for(let d=0;d<=1;d++)for(let f=0;f<=1;f++)for(let h=0;h<=2;h++){
 let loss=8*e+12*(a+h)+20*(b+f)+24*(c+d);if(loss>table[r]||mod(e-r,2)||mod(2*r+20+4*e-(6*a+5*b+4*c+3*d+2*f+h),7))continue;
 P.push({loss,profile:[e,a,b,c,d,f,h]});}
 ok(P.length===1&&P[0].loss===table[r],"unique arithmetic minimum "+r);profiles.push({r,...P[0]});}
const pop=x=>x.toString(2).split('1').length-1,enc=a=>a.reduce((s,x,i)=>s+x*5**i,0),same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function vectors(m,z){ok(Number.isInteger(z)&&z>=0&&z<2**(2*m),"band mask");let a=Array(m).fill(0),b=a.slice();for(let i=0;i<m;i++){if(z&(1<<(2*i))){a[i]++;a[(i+1)%m]++;b[i]++;}if(z&(1<<(2*i+1))){a[(i+1)%m]++;b[i]++;b[(i+1)%m]++;}}return[a,b]}
function pump(p,m,c){ok(p&&p.masks.length&&enc(c)===p.state&&c.every(x=>x>=1&&x<=3),"entry state");let sel=0;for(let z of p.masks){let[a,b]=vectors(m,z);ok(same(a,c),"pump transition");c=b.map(x=>4-x);ok(c.every(x=>x>=1&&x<=3),"legal state");sel+=pop(z);transitions++}ok(enc(c)===p.state&&3*sel===4*m*p.masks.length&&p.step===2*(sel+m*p.masks.length),"cycle and increment");pc++;}
function build(seed,a,b){let H=[],S=[],n=0,target=new Map();const fresh=(d=10)=>{let v=n++;target.set(v,d);return v},ids=(m,d=10)=>Array.from({length:m},()=>fresh(d));
 function face(t,use){H.push(t);S.push(Boolean(use))}
 function cap(p,A,z){ok(z>=0&&z<2**A.length,"cap mask");let m=A.length,w=Array(m).fill(0);for(let i=0;i<m;i++){let use=z&(1<<i);face([p,A[i],A[(i+1)%m]],use);if(use){w[i]++;w[(i+1)%m]++;}}ok(target.get(p)===m+pop(z),"pole degree");return A.map((v,i)=>target.get(v)-3-w[i]);}
 function join(A,B,word,mask,u=null){let m=A.length,h=B.length,i=0,j=0,a=Array(m).fill(0),b=Array(h).fill(0),e=new Set();ok(word>=0&&word<2**(m+h)&&mask>=0&&mask<2**(m+h)&&pop(word)===m,"transition bounds");for(let t=0;t<m+h;t++){let x=i+","+j;ok(!e.has(x),"distinct cross edges");e.add(x);a[i]++;b[j]++;let use=!!(mask&(1<<t));
 if(word&(1<<t)){face([A[i],A[(i+1)%m],B[j]],use);if(use){a[i]++;a[(i+1)%m]++;b[j]++;}i=(i+1)%m;}
 else{face([A[i],B[j],B[(j+1)%h]],use);if(use){a[i]++;b[j]++;b[(j+1)%h]++;}j=(j+1)%h;}}
 ok(i===0&&j===0,"annulus closure");if(u){ok(same(a,u),"left contribution "+a+"/"+u);iface++}return B.map((v,i)=>target.get(v)-2-b[i]);}
 function band(A,B,z,u){let m=A.length;ok(m===B.length,"ordinary width");let word=Array.from({length:m},(_,i)=>1<<(2*i)).reduce((a,b)=>a+b,0);return join(A,B,word,z,u)}
 function more(A,u,m,p,reps){for(let j=0;j<reps;j++)for(const z of p.masks){let B=ids(m);u=band(A,B,z,u);A=B;}return[A,u]}
 function patch(s,B,reps){const m=s.width;let p=fresh(s.pole),A=ids(m);target.set(A[0],s.ring0);let u=cap(p,A,s.cap);ok(s.rings===s.bands.length+1,"patch rings");
 for(let j=0;j<=s.bands.length;j++){if(s.pump&&j===s.pump.i){pump(s.pump,m,u.map(x=>x-2));[A,u]=more(A,u,m,s.pump,reps);}
 if(j<s.bands.length){let C=ids(m);u=band(A,C,s.bands[j],u);A=C;}}return join(A,B,s.transitionWord,s.transitionMask,u);}
 function close(U,V,perm){ok(new Set(perm).size===U.length&&perm.length===V.length,"permutation");for(let j=0;j<perm.length;j++){ok(U[perm[j]]+V[j]===8,"frontier closure "+U+"/"+V+"/"+perm);iface++;}}
 if(seed.kind==="joined"){let s=seed.left,p=fresh(s.p),A=ids(s.m);target.set(A[0],s.r);let u=cap(p,A,s.cap);
 for(let j=0;j<=s.path.length;j++){if(j===s.pump.i){ok(A.length===s.pump.width,"path pump width");pump(s.pump,A.length,u.map(x=>x-2));[A,u]=more(A,u,A.length,s.pump,a);}
 if(j<s.path.length){let s0=s.path[j];ok(A.length===s0.m,"path width");let B=ids(s0.n);u=join(A,B,s0.word,s0.mask,u);A=B;}}
 const v=patch(seed.right,seed.perm.map(i=>A[i]),b);close(u,v,seed.perm);
 }else {let m=seed.centralWidth,A=ids(m);let u=patch(seed.left,A,0);
 for(let j=0;j<=seed.centralBands.length;j++){if(j===seed.centralPump.i){pump(seed.centralPump,m,u.map(x=>x-2));[A,u]=more(A,u,m,seed.centralPump,b);}
 if(j<seed.centralBands.length){let B=ids(m);u=band(A,B,seed.centralBands[j],u);A=B;}}
 let v=patch(seed.right,seed.perm.map(i=>A[i]),a);close(u,v,seed.perm);}
 let E=edgeMap(H);ok(E.size===3*n-6&&H.length===2*n-4&&[...E.values()].every(t=>t.length===2),"core sphere");dual(orient(H));let F=[];
 for(let j=0;j<H.length;j++){let [x,y,z]=H[j];if(S[j]){let v=fresh(3);F.push([x,y,v],[y,z,v],[z,x,v]);}else F.push(H[j]);}
 let {adj}=graph(F);ok(adj.size===target.size&&[...target].every(([v,d])=>adj.get(v).size===d),"target degrees");ok(F.length===seed.k+a*seed.steps[0]+b*seed.steps[1],"faces increment");return F;}
function inspect(F,k,brute){F=orient(F);let{E,V,adj}=graph(F);ok(F.length===k&&V.length-E.size+F.length===2&&[...E.values()].every(t=>t.length===2),"sphere Euler");dual(F);mapChecks++;
 if(brute){for(let i=0;i<V.length;i++){ok(connected(adj,new Set([V[i]])),"one cut");cutChecks++;for(let j=i+1;j<V.length;j++){ok(connected(adj,new Set([V[i],V[j]])),"two cut");cutChecks++;}}}
 const ds=V.map(v=>adj.get(v).size);ok(ds.every(d=>d>=3&&d<=10),"cap10");let d=Array.from({length:8},(_,i)=>ds.filter(v=>v===i+3).length),e=F.reduce((s,t)=>s+t.length-3,0),loss=8*e+12*(d[1]+d[6])+20*(d[2]+d[5])+24*(d[3]+d[4]);ok(loss===table[k%14],"minimum loss "+k+" "+loss);ok(same([e,...d.slice(1,7)],profiles[k%14].profile),"profile");
 let W=0;for(let i=0;i<F.length;i++){let S=new Set(F[i]);for(let j=i+1;j<F.length;j++){if(F[j].some(x=>S.has(x)))W++;pairChecks++;}}
 ok(W===(36*k-120-loss)/4&&2*W===ds.reduce((s,v)=>s+v*(v-2),0),"cofacial objective");return{k,vertices:V.length,degreeHistogram:d,excess:e,loss,W};}
function subdivide(F,d){let P=dual(F),i=P.findIndex(t=>t.length===(d||3));ok(i>=0,"target facet");
 let u,v,j=-1;for(let p=0;p<P[i].length;p++){u=P[i][p];v=P[i][(p+1)%P[i].length];j=P.findIndex((t,k)=>k!==i&&t.length===10&&t.some((x,p)=>ek(x,t[(p+1)%t.length])===ek(u,v)));if(j>=0)break;}
 ok(j>=0,"target decagon edge");let z=1+Math.max(...P.flat());for(let x of [i,j]){let t=P[x],p=t.findIndex((x,y)=>ek(x,t[(y+1)%t.length])===ek(u,v));t.splice(p+1,0,z)}
 let T=P[j],p=T.indexOf(z);T=T.slice(p).concat(T.slice(0,p));P[j]=T.slice(0,3);P.push(T.slice(2).concat([z]));ok(P[j].length===3&&P.at(-1).length===10,"decagon split");return dual(P);}
let variants=[];for(const seed of seeds){for(const [a,b]of[[0,0],[1,0],[0,1],[1,1]]){let F=build(seed,a,b),k=F.length,brute=a===0&&b===0;variants.push({seed:seed.k,a,b,records:[inspect(F,k,brute),inspect(subdivide(F,seed.d),k+1,brute)]});}}
let semigroups={},maxMissing=-1;for(const seed of seeds){let z=seed.steps.map(x=>x/28).sort((a,b)=>a-b);ok(z.every(Number.isInteger)&&seed.k%2===0,"lattice increment");let rep=Array(z[0]).fill(Infinity);for(let b=0;b<z[0];b++)rep[(z[1]*b)%z[0]]=z[1]*b;ok(rep.every(Number.isFinite),"coprime increments");let conductor=Math.max(...rep)-z[0]+1;semigroups[z.join(",")]={rep,conductor};maxMissing=Math.max(maxMissing,seed.k+28*(conductor-1));}ok(maxMissing===520,"cutoff");
for(let k=522;k<=10000;k++){let e=k-k%2,s=seeds.find(x=>x.k%28===e%28);ok(s,"residue seed");let t=(e-s.k)/28,key=s.steps.map(x=>x/28).sort((a,b)=>a-b).join(","),R=semigroups[key].rep;ok(t>=0&&t>=R[t%R.length]&&(t-R[t%R.length])%R.length===0,"coverage");coverage++;}
console.log(JSON.stringify({profiles,pumpChecks:pc,transitions,interfaceChecks:iface,mapChecks,cutChecks,pairChecks,semigroups,maxMissing,coverage,variants},null,2));