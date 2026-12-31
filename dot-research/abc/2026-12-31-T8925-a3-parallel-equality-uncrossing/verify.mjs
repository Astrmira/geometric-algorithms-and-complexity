let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
let seed=0x6a2e1c3b;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function sqrtI(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)/2n;if(z>=y)return y;y=z}}
const scale=1000000000000n,ds=(a,b,D)=>BigInt(D*D+(a-b)*(a-b)),rootLow=q=>sqrtI(q*scale*scale),rootHi=q=>{let l=rootLow(q);return l*l===q*scale*scale?l:l+1n};
let controls={banks:0,forbiddenIncidences:0,forbiddenBanks:0,crossSubsets:0,mutualMatchings:0,unitEquality:0,weightedEquality:0,shortcutChecks:0,standardChecks:0,actualGraphMasks:0,shortcutCases:[0,0,0,0]};
for(let bank=0;bank<320;bank++){
 let m=2+rand(3),n=2+rand(3),D=3+rand(10); // force at least one line span D
 let aa=new Set([0,D]),bb=new Set();while(aa.size<m)aa.add(rand(D+1));
 if(bank%4===0){bb.add(-2);bb.add(0)}else if(bank%4===1){bb.add(D);bb.add(D+2)}else if(bank%4===2){bb.add(0);bb.add(D)}else{bb.add(0);bb.add(D-1)}
 while(bb.size<n){let left=Math.min(...bb),x=left+rand(D+1);if(Math.max(...bb,x)-Math.min(...bb,x)<=D)bb.add(x)}
 if(bank%5===0){[aa,bb]=[bb,aa];[m,n]=[n,m]}
 let X=[...aa].sort((a,b)=>a-b),Y=[...bb].sort((a,b)=>a-b);
 A(Math.max(X.at(-1)-X[0],Y.at(-1)-Y[0])===D);
 const actA=X.map(a=>Y.filter(b=>X.every(c=>Math.abs(a-b)<=Math.abs(c-b)))),actB=Y.map(b=>X.filter(a=>Y.every(c=>Math.abs(b-a)<=Math.abs(c-a))));
 const pA=actA.map(T=>T.length>0),pB=actB.map(T=>T.length>0);
 const okA=X.map((a,i)=>Y.map((b,j)=>pA[i]&&actA[i].every(t=>(b-t)**2<D*D+(a-t)**2)));
 const okB=X.map((a,i)=>Y.map((b,j)=>pB[j]&&actB[j].every(t=>(a-t)**2<D*D+(b-t)**2)));
 let forbidden=0;for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  if(pA[i]&&!okA[i][j]){A(Y.includes(X[i])&&Math.abs(X[i]-Y[j])===D);forbidden++}
  if(pB[j]&&!okB[i][j]){A(X.includes(Y[j])&&Math.abs(X[i]-Y[j])===D);forbidden++}
 }
 if(forbidden)controls.forbiddenBanks++;controls.forbiddenIncidences+=forbidden;
 A(forbidden<=4);
 const E=[];for(let i=0;i<m;i++)for(let j=0;j<n;j++)E.push([i,j]);
 const C=X.map(a=>Y.map(b=>rootHi(ds(a,b,D))));
 const cover=(F)=>{let a=new Set(),b=new Set();for(const [i,j]of F){if(okA[i][j])a.add(i);if(okB[i][j])b.add(j)}return{a,b}},
 valid=(F)=>{let {a,b}=cover(F);return pA.every((v,i)=>!v||a.has(i))&&pB.every((v,j)=>!v||b.has(j))};
 let min=Infinity,minNC=Infinity,W=null,WNC=null;
 for(let mask=0;mask<2**E.length;mask++){
  let F=E.filter((_,i)=>(mask>>>i)&1);if(!valid(F))continue;
  let w=F.reduce((s,[i,j])=>s+C[i][j],0n);min=Math.min(min,F.length);if(W===null||w<W)W=w;
  let nc=!F.some(([i,j])=>F.some(([k,l])=>i<k&&j>l));
  if(nc){minNC=Math.min(minNC,F.length);if(WNC===null||w<WNC)WNC=w}
  controls.crossSubsets++
 }
 A(min===minNC&&W===WNC,'unit and weighted planar optimum agree');
 const da=X.map((_,i)=>pA[i]?Y.map((_,j)=>okA[i][j]?C[i][j]:null).filter(x=>x!==null).reduce((a,b)=>a<b?a:b):0n),
 db=Y.map((_,j)=>pB[j]?X.map((_,i)=>okB[i][j]?C[i][j]:null).filter(x=>x!==null).reduce((a,b)=>a<b?a:b):0n);
 const mu=E.filter(([i,j])=>okA[i][j]&&okB[i][j]);let match=0,saving=0n;
 for(let mask=0;mask<2**mu.length;mask++){
  let F=mu.filter((_,i)=>(mask>>>i)&1);if(new Set(F.map(x=>x[0])).size!==F.length||new Set(F.map(x=>x[1])).size!==F.length)continue;
  match=Math.max(match,F.length);let s=F.reduce((z,[i,j])=>z+da[i]+db[j]-C[i][j],0n);if(s>saving)saving=s;controls.mutualMatchings++
 }
 A(min===pA.filter(Boolean).length+pB.filter(Boolean).length-match);
 A(W===da.concat(db).reduce((a,b)=>a+b,0n)-saving);
 controls.unitEquality++;controls.weightedEquality++;
 for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)for(let j=0;j<n;j++)for(let l=j+1;l<n;l++){
  const F=[[i,l],[k,j]],a=cover(F);
  let G,caseNo=-1;
  if(pA[i]&&!okA[i][j]){A(!pA[k]);G=[[i,l],[i,j]];caseNo=0}
  else if(pA[k]&&!okA[k][l]){A(!pA[i]);G=[[k,j],[k,l]];caseNo=1}
  else if(pB[j]&&!okB[i][j]){A(!pB[l]);G=[[k,j],[i,j]];caseNo=2}
  else if(pB[l]&&!okB[k][l]){A(!pB[j]);G=[[i,l],[k,l]];caseNo=3}
  else G=[[i,j],[k,l]];
  const b=cover(G);A([...a.a].every(x=>b.a.has(x))&&[...a.b].every(x=>b.b.has(x)),'all covered endpoint demands retained');
  // cancel shared unchanged edge before interval comparison; this strengthens exactness.
  const keys=F.map(e=>e.join(',')),keys2=G.map(e=>e.join(','));
  const lower=F.filter(e=>!keys2.includes(e.join(','))).reduce((s,[i,j])=>s+rootLow(ds(X[i],Y[j],D)),0n);
  const upper=G.filter(e=>!keys.includes(e.join(','))).reduce((s,[i,j])=>s+rootHi(ds(X[i],Y[j],D)),0n);
  A(upper<lower,'strict Euclidean length reduction');
  if(caseNo>=0){controls.shortcutChecks++;controls.shortcutCases[caseNo]++}else controls.standardChecks++;
 }
 const P=X.map(y=>[0,y]).concat(Y.map(y=>[D,y])),N=m+n,DD=P.map(a=>P.map(b=>(a[0]-b[0])**2+(a[1]-b[1])**2));
 function nav(F){return P.every((_,i)=>P.every((_,t)=>i===t||F.some(([a,b])=>a===i?DD[b][t]<DD[i][t]:b===i?DD[a][t]<DD[i][t]:false)))}
 if(N<=6){const E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)E.push([i,j]);let opt=N*(N-1)/2;
  for(let mask=0;mask<2**E.length;mask++){let F=E.filter((_,i)=>(mask>>>i)&1);if(F.length>=opt)continue;if(nav(F))opt=F.length;controls.actualGraphMasks++}
  A(opt===N-2+min)
 }
 controls.banks++;
}
console.log(JSON.stringify({assertions,controls},null,2));
