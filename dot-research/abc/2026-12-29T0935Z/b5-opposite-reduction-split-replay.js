/* Clique trace witness: opposite-double core reduction need not preserve signed contact planarity. */
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
const bg=Array.from({length:6},(_,i)=>[i,(i+1)%6]).concat([[2,5]]);
const old=8,t=9,pole=(j,s)=>8+2*j+s,U0=pole(0,0),U1=pole(0,1),V0=pole(1,0),V1=pole(1,1),A=6,B=7;
let words=Array.from({length:old},()=>Array(t).fill('*')),contacts=[],match=[];
function touch(i,j,s){ck(words[i][j]==='*','duplicate pair contact');words[i][j]=String(s);contacts.push([i,pole(j,s)])}
for(let j=0;j<t;j++)match.push([pole(j,0),pole(j,1)]);
for(let i=0;i<bg.length;i++){let [a,b]=bg[i];touch(a,2+i,0);touch(b,2+i,1)}
touch(0,0,0);touch(1,1,0);touch(3,1,1);touch(4,0,1);touch(A,0,0);touch(A,1,0);touch(B,0,1);touch(B,1,1);
const baseFaces=[[0,1,V0,A,U0],[1,2,3,V1,V0],[3,4,U1,B,V1],[4,5,0,U0,U1],[U0,A,V0,V1,B,U1],[2,1,0,5],[5,4,3,2]];
let facePaths=new Map();for(let i=0;i<bg.length;i++){let [a,b]=bg[i];facePaths.set(a+','+b,[pole(2+i,0),pole(2+i,1)]);facePaths.set(b+','+a,[pole(2+i,1),pole(2+i,0)])}
let F=baseFaces.map(f=>f.flatMap((a,i)=>[a,...(facePaths.get(a+','+f[(i+1)%f.length])||[])])),E=new Set(contacts.concat(match).map(([a,b])=>und(a,b))),darts=new Set();
for(let f of F)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],k=a+','+b;ck(E.has(und(a,b))&&!darts.has(k),'face incidence');darts.add(k)}
ck(darts.size===2*E.size&&26-E.size+F.length===2,'Euler sphere');
for(let v=0;v<26;v++){let R=new Map();for(let f of F)for(let i=0;i<f.length;i++)if(f[i]===v){let a=f[(i+f.length-1)%f.length],b=f[(i+1)%f.length];ck(!R.has(a),'repeat corner');R.set(a,b)}
 let s=R.keys().next().value,x=s,n=0;do{ck(R.has(x)&&n<R.size,'broken link');x=R.get(x);n++}while(x!==s);ck(n===R.size,'vertex rotation')}
let forbidden=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)forbidden.push([2+i,2+j,0,0]);
for(let i=0;i<6;i++){let a=[0,2,3].includes(i)?0:1;forbidden.push([2+i,0,0,1-a],[2+i,1,0,a]);if(i===2||i===5)forbidden.push([2+i,8,0,i===2?1:0])}
let W=[];for(let x=0;x<512;x++)if(forbidden.every(([i,j,a,b])=>!(((x>>i)&1)===a&&((x>>j)&1)===b)))W.push(x);
const T=words.map(L=>W.filter(x=>L.every((b,i)=>b==='*'||Number(b)===((x>>i)&1))));ck(T.every(S=>S.length)&&new Set(T.flat()).size===T.flat().length,'disjoint feasible traces');
// Exact projection after all (not claimed planar) hidden comparison wires.
const cmp=p=>p<8?p+26:p<26?8+((p-8)^1):p-26,G=Array.from({length:34},()=>[]);
for(let [a,b] of contacts.concat(forbidden.map(([i,j,a,b])=>[pole(i,1-a),pole(j,1-b)]))){G[a].push(cmp(b));G[b].push(cmp(a))}
let projected=0;for(let i=0;i<8;i++){let Q=[i],S=new Set(Q);for(let k=0;k<Q.length;k++)for(let v of G[Q[k]])if(!S.has(v)){S.add(v);Q.push(v)}ck(!S.has(26+i),'self reach');for(let j=0;j<8;j++)if(j!==i&&S.has(26+j))projected++}
ck(projected===56,'K8 exact projection');
// Restrict u != v and identify v as complement of u, deleting coordinate 1.
const good=x=>((x^(x>>1))&1)===1,proj=x=>(x&1)|((x>>2)<<1),W1=[...new Set(W.filter(good).map(proj))],L1=[];
for(let i=0;i<6;i++){let L=words[i].slice();if(L[1]!=='*'){let s=String(1-Number(L[1]));ck(L[0]==='*'||L[0]===s,'merge consistent');L[0]=s}L.splice(1,1);L1.push(L)
 let T1=W1.filter(x=>L.every((b,j)=>b==='*'||Number(b)===((x>>j)&1)));ck(T[i].every(good)&&JSON.stringify(T[i].map(proj).sort((a,b)=>a-b))===JSON.stringify(T1.sort((a,b)=>a-b)),'trace bijection')
}
// Reconstruct physical split contact graph of reduced words, with six old
// branches and eight matched pairs. Verify literal K33 branch sets.
let H=Array(22).fill(0),add=(a,b)=>{H[a]|=1<<b;H[b]|=1<<a},ph=(j,s)=>6+2*j+s;
for(let j=0;j<8;j++)add(ph(j,0),ph(j,1));
for(let i=0;i<6;i++)for(let j=0;j<8;j++)if(L1[i][j]!=='*')add(i,ph(j,Number(L1[i][j])));
let branches=Array.from({length:6},(_,i)=>1<<i);
for(let i=0;i<bg.length;i++)branches[bg[i][0]]|=(1<<ph(1+i,0))|(1<<ph(1+i,1));
branches[0]|=1<<ph(0,0);branches[1]|=1<<ph(0,1);
let used=0;for(let b of branches){ck(b>0&&!(used&b),'disjoint branches');used|=b;let R=b&-b,prev;do{prev=R;for(let i=0;i<22;i++)if(R&(1<<i))R|=H[i]&b}while(R!==prev);ck(R===b,'connected branch')}
for(let a of [0,2,4])for(let b of [1,3,5]){let yes=false;for(let x=0;x<22;x++)if((branches[a]&(1<<x))&&(H[x]&branches[b]))yes=true;ck(yes,'K33 cross adjacency')}
console.log(JSON.stringify({original:{old,pairs:t,physicalVertices:26,physicalEdges:E.size,faces:F.length,allowed:W.length,traceSizes:T.map(S=>S.length),projectedOrdered:projected},reduced:{old:6,pairs:8,allowed:W1.length,minorBranches:branches,minorSides:[[0,2,4],[1,3,5]]}},null,2));