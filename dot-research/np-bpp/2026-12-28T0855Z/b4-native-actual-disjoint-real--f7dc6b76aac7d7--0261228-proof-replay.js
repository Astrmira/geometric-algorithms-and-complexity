// Actual positive parity-pair gate residue/cut-moment DP replay, all values scaled by 2.
// u=0 canonical zero-energy branch; u=1 additional nonzero-energy control.
function assert(x,m){if(!x)throw Error(m)}
function pop(n){let k=0;while(n){n&=n-1n;k++}return k}
function make(m,uBit){let L=10*m+1,M=6*m,N=21*M,R=[],id=(g,t)=>1+10*g+t;
 for(let g=0;g<m;g++){let a=id(g,0),b=id(g,3),q=id(g,6),v=id(g,7),w=id(g,8),z=id(g,9);R.push([a,a+1,a+2],[b,b+1,b+2],[a,0,v],[q,0,w],[q,v,z],[b,w,z])}
 let P=[],src=[];function label(i,sg){let k=src.length;src.push([i,sg]);return k}
 for(let rep=0;rep<3;rep++)for(let row of R)P.push(row.map(i=>label(i,1)));
 let high=src.length;for(let i=0;i<L;i++){let ids=Array.from({length:high},(_,j)=>j).filter(j=>src[j][0]===i);assert(ids.length>=3&&ids.length%3===0,'old occurs');for(let sh of [0,1])for(let d=0;d<ids.length;d+=3){let a=label(-1,0),b=label(i,-1);for(let t=0;t<3;t++)P.push([ids[(d+t+sh)%ids.length],a,b]);}}
 assert(src.length===N&&P.length===N,'physical N');let degree=Array(N).fill(0),inc=Array.from({length:N},()=>[]),S=new Set();
 P.forEach((row,r)=>{assert(new Set(row).size===3,'proper');let key=row.slice().sort((a,b)=>a-b).join(',');assert(!S.has(key),'distinct');S.add(key);for(let v of row){degree[v]++;inc[v].push(r)}});assert(degree.every(x=>x===3),'cubic');
 let vis=new Set([0]),qq=[0];while(qq.length){let v=qq.pop();for(let r of inc[v])for(let j of P[r])if(!vis.has(j)){vis.add(j);qq.push(j)}}assert(vis.size===N,'connected');
 function logical(st){let a=Array(L).fill(0);a[0]=2*uBit;for(let g=0;g<m;g++){let x=st[2*g],y=st[2*g+1];a[id(g,x)]=2;a[id(g,3+y)]=2;let aa=a[id(g,0)],bb=a[id(g,3)],q=(aa+bb)/2;
  a[id(g,6)]=q;a[id(g,7)]=2-aa-a[0];a[id(g,8)]=2-q-a[0];a[id(g,9)]=aa+a[0]-q;
 }assert(R.every(row=>row.reduce((s,j)=>s+a[j],0)===2),'logical scaled exact');return a;}
 function physical(st){let a=logical(st),v=src.map(([i,sg])=>BigInt(sg===0?0:sg===1?a[i]:2-a[i]));assert(P.every(row=>row.reduce((s,j)=>s+v[j],0n)===2n),'physical exact real');return v}
 const baseState=Array(2*m).fill(1),X0=physical(baseState),shifts=Array.from({length:2*m},(_,i)=>Array.from({length:3},(_,s)=>{let t=baseState.slice();t[i]=s;return physical(t).map((x,j)=>x-X0[j])}));
 const residueMasks=shifts.map((a,i)=>a.map((v,s)=>s===0?1n<<BigInt(Math.floor(i/2)):0n));
 // Verify each actual physical shift residue matches its gate-disjoint mask support, no overlap.
 const residueVectors=Array.from({length:m},(_,g)=>shifts[2*g][0].map(x=>Number(x&1n)));
 for(let g=0;g<m;g++){assert(residueVectors[g].some(x=>x!==0),'nonzero residue');assert(shifts[2*g+1][0].every((x,i)=>Number(x&1n)===residueVectors[g][i]),'pair equal residue');for(let h=0;h<g;h++)assert(residueVectors[g].every((x,i)=>!x||!residueVectors[h][i]),'independent support');}
 for(let i=0;i<2*m;i++)for(let s=1;s<3;s++)assert(shifts[i][s].every(x=>!(x&1n)),'other shifts integral');
 for(let g=0;g<m;g++)for(let a=0;a<3;a++)for(let b=0;b<3;b++){let st=baseState.slice();st[2*g]=a;st[2*g+1]=b;let v=physical(st);assert(v.every((x,j)=>x===X0[j]+shifts[2*g][a][j]+shifts[2*g+1][b][j]),'additive');}
 function leaf(i){return {i,ids:[i]}}function node(a,b){return {a,b,ids:[...a.ids,...b.ids]}}
 let tree=Array.from({length:m},(_,g)=>node(leaf(2*g),leaf(2*g+1)));while(tree.length>1){let a=[];for(let j=0;j<tree.length;j+=2)a.push(j+1<tree.length?node(tree[j],tree[j+1]):tree[j]);tree=a;}tree=tree[0];
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a);
 function evalDP(fixed){let base=X0.slice(),target=0n,active=Array(2*m).fill(true);
 for(let [i,s] of fixed){base=base.map((v,j)=>v+shifts[i][s][j]);target^=residueMasks[i][s];active[i]=false}
 let maxStates=0,maxCut=1,calls=0;
 function mask(ids){let a=0n;for(let i of ids)if(active[i])a|=1n<<BigInt(Math.floor(i/2));return a}
 function run(t){calls++;let outside=mask([...Array(2*m).keys()].filter(i=>!t.ids.includes(i))),inside=mask(t.ids);maxCut=Math.max(maxCut,2**pop(inside&outside));let map=new Map();
  function add(r,c,S,T){if(((target^r)&~outside)!==0n)return;let old=map.get(r);if(!old)map.set(r,{c,S:S.slice(),T});else{old.c+=c;old.S=old.S.map((v,j)=>v+S[j]);old.T+=T;}}
  if(t.i!==undefined){if(active[t.i])for(let s=0;s<3;s++){let d=shifts[t.i][s];add(residueMasks[t.i][s],1n,d,norm(d));}else add(0n,1n,Array(N).fill(0n),0n);}
  else{let A=run(t.a),B=run(t.b);for(let [ra,a] of A)for(let [rb,b] of B){let S=a.S.map((v,j)=>b.c*v+a.c*b.S[j]);let T=b.c*a.T+a.c*b.T+2n*dot(a.S,b.S);add(ra^rb,a.c*b.c,S,T);}}
  assert(map.size<=2**pop(inside&outside),'cut bound');maxStates=Math.max(maxStates,map.size);return map;
 }
 let table=run(tree),val=table.get(target);if(!val)return {count:0n,maxStates,maxCut,calls};
 let Sq=val.c*norm(base)+2n*dot(base,val.S)+val.T,E4=Sq-val.c*BigInt(4*N/3);
 return {count:val.c,E4,Sq,maxStates,maxCut,calls,base,target};
 }
 let initial=evalDP([]);assert(initial.count===5n**BigInt(m),'5^m exact tuple count');assert(initial.E4===BigInt(32*uBit*m)*initial.count,'mean E8m');
 let brute=null;if(m<=4){let count=0n,E4=0n;for(let t=0;t<3**(2*m);t++){let a=t,st=[];for(let i=0;i<2*m;i++){st.push(a%3);a=Math.floor(a/3)}let v=physical(st);if(v.some(x=>x&1n))continue;count++;E4+=norm(v)-BigInt(4*N/3);}assert(count===initial.count&&E4===initial.E4,'exact brute moments');brute={count:String(count),E4:String(E4)}}
 let fixed=[],prev=initial,trace=[];for(let i=0;i<2*m;i++){let opts=[0,1,2].map(s=>({s,dp:evalDP([...fixed,[i,s]])})).filter(x=>x.dp.count>0n);assert(opts.length,'feasible branch');
  opts.sort((a,b)=>{let x=a.dp.E4*b.dp.count-b.dp.E4*a.dp.count;return x<0n?-1:x>0n?1:a.s-b.s});let q=opts[0];assert(q.dp.E4*prev.count<=prev.E4*q.dp.count,'CE');fixed.push([i,q.s]);prev=q.dp;trace.push({i,s:q.s,count:String(prev.count),energy:String(prev.E4)+'/'+String(4n*prev.count)});}
 let st=fixed.map(q=>q[1]),word=physical(st);assert(word.every(x=>x===0n||x===2n),'exact CE word');let hist=[0,0,0,0];for(let row of P)hist[Number(row.reduce((s,j)=>s+word[j],0n)/2n)]++;
 return {m,uBit,N,L,M,fullChartRank:4*m+1+6*M,canonicalAtoms:2*m,globalResidueOrder:String(1n<<BigInt(m)),maxCut:initial.maxCut,maxStates:initial.maxStates,count:String(initial.count),meanEnergy:String(initial.E4)+'/'+String(4n*initial.count),brute,trace,finalW:N/3,finalD:hist[0]+hist[2],hist};
}
return [2,4,8].flatMap(m=>[0,1].map(u=>make(m,u)));