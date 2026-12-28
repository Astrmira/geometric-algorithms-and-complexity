// Fixed actual N90 two successive full-support stabilizers after exact-only UP.
const B=i=>1n<<BigInt(i),bit=(x,i)=>Number((x>>BigInt(i))&1n),parity=x=>{let p=0;while(x){p^=1;x&=x-1n}return p},cmp=(a,b)=>a<b?-1:a>b?1:0;
function solve(eqs,n){let P=new Map;for(let [x,y] of eqs){let v=x,r=y;for(let i=0;i<n;i++)if(bit(v,i)){if(P.has(i)){let q=P.get(i);v^=q[0];r^=q[1]}else{P.set(i,[v,r]);break}}if(v===0n&&r)return null}let fs=[];for(let j=0;j<n;j++)if(!P.has(j))fs.push(j);function lift(x,aff){for(let j=n-1;j>=0;j--)if(P.has(j)){let [v,r]=P.get(j);if(parity(v&x)!==(aff?r:0))x^=B(j)}return x}return{part:lift(0n,true),basis:fs.map(i=>lift(B(i),false)),rank:P.size}}
const t=3,m=3;let rows=[],colors=Array.from({length:3*t},()=>[]),N=0,Arow=[],Amat=[],Frow=[],Fmat=[];
function block(pairs,co,active,priv){let v0=N,nv=1+Math.max(...pairs.flat());N+=pairs.length;for(let i=0;i<nv;i++)rows.push(pairs.map((p,j)=>p.includes(i)?v0+j:-1).filter(j=>j>=0));for(let [j,c] of Object.entries(active))for(let i=0;i<pairs.length;i++)if(co[i]===+j)colors[c].push(v0+i);for(let p of priv)rows.push(co.map((c,i)=>c===p?v0+i:-1).filter(i=>i>=0))}
for(let i=0;i<t;i++){Arow.push(rows.length);Amat.push(N);block([[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],[0,0,1,2,1,2],{0:3*i+2,1:3*i,2:3*i+1},[])}
for(let i=0;i<t;i++){let h=3*((i+t-1)%t)+2;block([[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],[0,0,1,1,2,3,0,4,1],{2:h,3:3*i,4:3*i+1},[0,1])}
rows.push(...colors);
const local=[[0,1,4],[0,2,5],[0,3,6],[1,7,11],[2,7,11],[3,8,12],[5,9,12],[6,9,12],[4,10,11],[1,10,13],[2,10,14],[3,9,13],[4,8,14],[5,8,13],[6,7,14]];
for(let i=0;i<m;i++){Frow.push(rows.length);Fmat.push(N);for(let R of local)rows.push(R.map(j=>N+j));N+=15}
let swaps=[];const swap=(r,a,s,b)=>{let i=rows[r].indexOf(a),j=rows[s].indexOf(b);if(i<0||j<0)throw Error("swap");rows[r][i]=b;rows[s][j]=a;swaps.push([r,a,s,b])};
for(let i=0;i<m;i++)swap(Arow[i],Amat[i]+2,Frow[i],Fmat[i]);
for(let i=0;i+1<m;i++)swap(Frow[i]+5,Fmat[i]+12,Frow[i+1]+3,Fmat[i+1]+11);
if(N!==90||rows.length!==N||new Set(swaps.flatMap(x=>[x[0],x[2]])).size!==2*swaps.length)throw Error("size");
let deg=Array(N).fill(0),seen=new Set,inc=Array.from({length:N},()=>[]);rows.forEach((R,i)=>{let k=[...R].sort((a,b)=>a-b).join(",");if(R.length!==3||new Set(R).size!==3||seen.has(k))throw Error("proper");seen.add(k);R.forEach(j=>{deg[j]++;inc[j].push(i)})});if(deg.some(x=>x!==3))throw Error("degree");let con=new Set([0]),queue=[0];while(queue.length){let r=queue.pop();for(let v of rows[r])for(let s of inc[v])if(!con.has(s)){con.add(s);queue.push(s)}}if(con.size!==N)throw Error("connected");
let M=solve(rows.map(R=>[R.reduce((a,j)=>a^B(j),0n),0]),N),d=M.basis.length,norm=Array.from({length:N},(_,j)=>M.basis.reduce((a,x,i)=>bit(x,j)?a^B(i):a,0n));if(d!==11)throw Error("rank");
for(let i=0;i<m;i++){let v=Fmat[i],h=norm[v],g=norm[v+11],x=norm[v+1];for(let j=0;j<3;j++)if(norm[v+1+j]!==x||norm[v+4+j]!==(x^h))throw Error("x aliases");if(norm[v+12]!==g||norm[v+13]!==(g^h)||norm[v+14]!==(g^h)||norm[v+7]!==(x^g)||norm[v+8]!==(x^g)||norm[v+9]!==(x^g^h)||norm[v+10]!==(x^g^h))throw Error("sum aliases");if(h!==norm[Amat[i]+2]||g!==norm[Fmat[0]+11])throw Error("global")}
function chart(eqs){let C=solve(eqs,d);if(!C)return null;let n=norm.map(a=>C.basis.reduce((z,x,i)=>parity(a&x)?z^B(i):z,0n)),o=norm.map(a=>1^parity(a&C.part)),S=[...new Set(n)],stab=S.map(a=>a^S[0]).filter(e=>S.every(a=>S.includes(a^e))).sort(cmp);return{...C,n,o,S,stab}}
function rowpatterns(C,R){let P=new Set([0]);for(let j=0;j<C.basis.length;j++){let x=R.reduce((s,v,i)=>s^(bit(C.n[v],j)<<i),0);for(let y of [...P])P.add(y^x)}let off=R.reduce((s,v,i)=>s^(C.o[v]<<i),0);return [...P].map(x=>x^off).filter(x=>x===1||x===2||x===4)}
let visited=[],exact=[];
function explore(eqs,depth,trace){let C=chart(eqs),node={depth,trace,dim:C?.basis.length??null,support:C?.S.length??null,stab:C?.stab.length??null,pins:[],snapshots:[]};visited.push(node);if(!C){node.outcome="affine contradiction";return}
for(;;){if(C.stab.length>1){if(C.stab.length!==2)throw Error("unexpected stabilizer");let e=C.stab[1],v=C.n.indexOf(e);if(v<0)throw Error("no representative");node.branch={e:e.toString(16),material:v,support:C.S.length,dim:C.basis.length};for(let lam=0;lam<2;lam++)explore([...eqs,[norm[v],lam^parity(norm[v]&C.part)]],depth+1,[...trace,lam]);return}
let made=false;for(let r=0;r<N;r++){let R=rows[r],P=rowpatterns(C,R);if(!P.length){node.outcome="row contradiction";node.conflict=r;return}for(let j=0;j<3;j++){let v=R[j];if(C.n[v]!==0n&&P.every(x=>(x>>j&1)===(P[0]>>j&1))){let y=P[0]>>j&1;eqs=[...eqs,[norm[v],1^y]];node.pins.push([r,v,y]);C=chart(eqs);if(!C){node.outcome="pin contradiction";return}node.snapshots.push([C.basis.length,C.S.length,C.stab.length]);made=true;break}}if(made)break}
if(made)continue;
if(C.basis.length===0){let Y=C.o;if(rows.some(R=>R.reduce((s,v)=>s+Y[v],0)!==1))throw Error("wrong exact");node.outcome="exact";node.W=Y.reduce((s,v)=>s+v,0);node.gPhysical=Y[Fmat[0]+11];node.word=Y.map(x=>x).join("");exact.push(node.word);return}
node.outcome="UNKNOWN";return}
}explore([],0,[]);
let full=0,check=0,all=[];for(let x=0n;x<(1n<<BigInt(d));x++){let Y=norm.map(a=>1^parity(a&x));full++;let ok=true;for(let R of rows){if(R.reduce((s,v)=>s+Y[v],0)!==1)ok=false;check++}if(ok)all.push(Y.join(""))}
if(exact.length!==2||all.length!==2||exact.some(y=>!all.includes(y))||visited.filter(n=>n.branch).length!==4)throw Error("trajectory");
console.log(JSON.stringify({N,d,rank:M.rank,connected:con.size,swaps,full,check,exactWords:all.length,nodes:visited.map(({word,...x})=>x),exactWordsG:visited.filter(x=>x.outcome==="exact").map(x=>x.gPhysical)}))
