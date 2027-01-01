function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function ori(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function rng0(seed){return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(13)-6,rand(13)-6],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);if(P.some((_,i)=>i<k&&P.some((_,j)=>j<i&&!ori(P,i,j,k))))P.pop();}return P;}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
let out={stocks:0,tiedStocks:0,vertices:0,sccs:0,sinks:0,totalChoices:0,forests:0,longCycles:0,extraRoots:0,optimalForests:0,maxChoices:0,omittedEdges:0,selectorComparisons:0};
function check(P){let n=P.length,Opts=[],Ell=[],full=new Set(),key=(a,b)=>Math.min(a,b)+':'+Math.max(a,b),Q=1000000000n;
for(let a=0;a<n;a++){let ds=P.map((_,b)=>b===a?null:d2(P,a,b)),m=ds.filter(x=>x!==null).reduce((a,b)=>a<b?a:b);Ell[a]=m;Opts[a]=ds.flatMap((x,b)=>x===m?[b]:[]);for(let b of Opts[a])full.add(key(a,b));}
if(Opts.some(x=>x.length>1))out.tiedStocks++;
let comps=[],seen=new Set();for(let a=0;a<n;a++)if(!seen.has(a)){let V=[a];seen.add(a);for(let k=0;k<V.length;k++)for(let b of Opts[V[k]])if(Opts[b].includes(V[k])&&!seen.has(b)){seen.add(b);V.push(b);}comps.push(V);}
let compOf=new Map();comps.forEach((V,j)=>V.forEach(v=>compOf.set(v,j)));
let isSink=comps.map(V=>V.every(a=>Opts[a].every(b=>V.includes(b)))),choose=Array(n).fill(-1);
for(let [j,V] of comps.entries()){let root=isSink[j]?V[0]:V.find(a=>Opts[a].some(b=>!V.includes(b)));choose[root]=isSink[j]?Opts[root].find(b=>V.includes(b)):Opts[root].find(b=>!V.includes(b));let S=[root],vis=new Set(S);for(let i=0;i<S.length;i++)for(let b of Opts[S[i]])if(V.includes(b)&&!vis.has(b)){vis.add(b);S.push(b);choose[b]=S[i];}}
let expected=isSink.filter(Boolean).length;
function cycles(S){let done=new Set(),C=[];for(let i=0;i<n;i++)if(!done.has(i)){let V=[],pos=new Map(),a=i;while(!done.has(a)&&!pos.has(a)){pos.set(a,V.length);V.push(a);a=S[a];}if(pos.has(a))C.push(V.slice(pos.get(a)));for(let p of V)done.add(p);}return C;}
let cs=cycles(choose);if(cs.some(c=>c.length!==2)||cs.length!==expected)throw Error('selector forest roots');let Z=cs.map(c=>compOf.get(c[0]));if(Z.some(i=>!isSink[i])||new Set(Z).size!==expected)throw Error('wrong root SCC');
let allEdges=new Set(choose.map((b,a)=>key(a,b)));if(allEdges.size!==n-expected)throw Error('edge count');
let weightDrop=0n;for(let i=0;i<comps.length;i++)if(isSink[i])weightDrop+=sqrtI(BigInt(Ell[comps[i][0]])*Q*Q);
let ct=0;function rec(a,S){if(a===n){ct++;let C=cycles(S);if(C.some(c=>c.length!==2)){out.longCycles++;return;}out.forests++;let cnt=Array(comps.length).fill(0);for(let c of C){let j=compOf.get(c[0]);if(compOf.get(c[1])!==j)throw Error('cycle SCC');cnt[j]++;}
if(cnt.some((k,i)=>isSink[i]&&k<1))throw Error('sink missing');let extra=cnt.reduce((sum,k,i)=>sum+k-(isSink[i]?1:0),0);if(extra<0)throw Error('negative extra');if(extra){out.extraRoots++;let extraCost=0n;for(let i=0;i<cnt.length;i++)extraCost+=BigInt(cnt[i]-(isSink[i]?1:0))*sqrtI(BigInt(Ell[comps[i][0]])*Q*Q);if(extraCost<=0n)throw Error('nonpositive loss');}else out.optimalForests++;out.selectorComparisons++;return;}for(let b of Opts[a]){S.push(b);rec(a+1,S);S.pop();}}
rec(0,[]);out.totalChoices+=ct;out.maxChoices=Math.max(out.maxChoices,ct);out.omittedEdges+=full.size-allEdges.size;out.sccs+=comps.length;out.sinks+=expected;out.vertices+=n;out.stocks++;
}
let rand=rng0(915431);check([[0,0],[5,0],[5,5],[0,5]]);check([[0,0],[145,166],[910,-10],[855,35],[255,-25],[1010,0]]);
for(let j=0;j<600;j++)check(stock(4+j%5,rand));
console.log(JSON.stringify(out,null,2));