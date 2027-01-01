function makeR5(seed=20270101,verbose=false){
 const F=["123","126","135","145","146","234","245","256","346","356"], p=1000003;
 function req(x,m){if(!x)throw Error(m)}
 const bases=F.map(f=>{let fixed=[...f].filter(c=>c!=="6").map(c=>Number(c)-1);let free=Array.from({length:5},(_,i)=>i).filter(i=>!fixed.includes(i));if(!f.includes("6"))return free.map(i=>Array.from({length:5},(_,a)=>a===i?1:0));let [x,y,z]=free;return [Array.from({length:5},(_,a)=>a===x?1:a===z?-1:0),Array.from({length:5},(_,a)=>a===y?1:a===z?-1:0)]});
 const fm=F.map(f=>[...f].reduce((m,c)=>m|(1<<(Number(c)-1)),0));
 const pop=x=>{let r=0;while(x){x&=x-1;r++}return r};
 const dim=Array.from({length:1024},(_,m)=>{if(!m)return 0;let a=63;for(let i=0;i<10;i++)if(m&(1<<i))a&=fm[i];return 5-pop(a)});
 let cols=[],params=[];
 let s=seed>>>0;
 function rng(){s=(Math.imul(s,1664525)+1013904223)>>>0;return 1+s%(p-1)}
 for(let i=0;i<10;i++){let a,b,c,d;do{a=rng();b=rng();c=rng();d=rng()}while((a*d-b*c)%p===0);let A=bases[i][0].map((x,j)=>a*x+b*bases[i][1][j]),B=bases[i][0].map((x,j)=>c*x+d*bases[i][1][j]);cols.push(A,B,A.map((x,j)=>-x-B[j]));params.push([a,b,c,d])}
 const mod=x=>((x%p)+p)%p,cm=cols.map(v=>v.map(mod));
 function rank(I){let a=Array.from({length:5},(_,r)=>I.map(i=>cm[i][r])),rr=0;for(let c=0;c<I.length&&rr<5;c++){let j=rr;while(j<5&&!a[j][c])j++;if(j===5)continue;[a[j],a[rr]]=[a[rr],a[j]];for(let i=rr+1;i<5;i++){if(!a[i][c])continue;let t=a[i][c],q=a[rr][c];for(let d=c;d<I.length;d++)a[i][d]=mod(q*a[i][d]-t*a[rr][d])}rr++}return rr}
 const cache=new Map(),feasHist={},badHist={};let tested=0,feasible=0,failed=null;
 function check(I){let counts=new Array(10).fill(0),mask=0;for(const i of I){let a=Math.floor(i/3);if(++counts[a]===3)return;mask|=1<<a}
  let key=counts.reduce((a,b,i)=>a+b*3**i,0),ok=cache.get(key);if(ok===undefined){ok=true;for(let m=mask;m;m=(m-1)&mask){let q=0;for(let a=0;a<10;a++)if(m&(1<<a))q+=counts[a];if(q>dim[m]){ok=false;break}}cache.set(key,ok)}
  tested++;if(ok){feasible++;feasHist[I.length]=(feasHist[I.length]||0)+1;let r=rank(I);if(r!==I.length&&failed===null)failed={I:I.slice(),r};}else badHist[I.length]=(badHist[I.length]||0)+1;
 }
 function rec(a,st,t){if(failed)return;if(a.length===t){check(a);return}for(let i=st;i<=30-(t-a.length);i++){a.push(i);rec(a,i+1,t);a.pop();if(failed)return}}
 for(let t=1;t<=5;t++){rec([],0,t);if(failed)break}
 return {seed,p,F,bases,params,cols,tested,feasible,feasibleBySize:feasHist,infeasibleBySize:badHist,profiles:cache.size,failed};
}
function rayBank(cols){
 const n=cols.length,k=5,A=cols.map(v=>v.map(BigInt));
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
 function det(a){let n=a.length;if(n===0)return 1n;if(n===1)return a[0][0];a=a.map(r=>r.slice());let sign=1n,pr=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[j],a[i]]=[a[i],a[j]];sign=-sign}let p=a[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++){let x=a[r][c]*p-a[r][i]*a[i][c];if(x%pr)throw Error("bareiss");a[r][c]=x/pr}for(let r=i+1;r<n;r++)a[r][i]=0n;pr=p}return sign*a[n-1][n-1]}
 const allRays=new Map(),masks=new Map();let combos=0,rank4=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
   combos++;let I=[a,b,c,d],v=Array.from({length:5},(_,j)=>(j%2?-1n:1n)*det(I.map(i=>A[i].filter((_,l)=>l!==j))));
   let g=v.reduce((a,b)=>gcd(a,b),0n);if(!g)continue;rank4++;
   v=v.map(x=>x/g);if(v.find(x=>x!==0n)<0n)v=v.map(x=>-x);
   let key=v.join(",");if(allRays.has(key))continue;allRays.set(key,I);
   let M=0,N=0;for(let i=0;i<n;i++){let dot=A[i].reduce((s,w,j)=>s+w*v[j],0n);if(dot<=0n)M|=1<<i;if(dot>=0n)N|=1<<i}
   if(!masks.has(M))masks.set(M,{v:v.map(String),I});
   if(!masks.has(N))masks.set(N,{v:v.map(x=>String(-x)),I});
 }
 const pop=x=>{let r=0;while(x){x&=x-1;r++}return r};
 let ord=[...masks.keys()].sort((a,b)=>pop(b)-pop(a)||a-b),max=[];
 for(const M of ord){if(!max.some(N=>(M&N)===M))max.push(M)}
 const witnesses=max.map(M=>({mask:M,...masks.get(M)}));
 let hist={};for(const M of max)hist[pop(M)]=(hist[pop(M)]||0)+1;
 return {n,k,combos,rank4,distinctUnorientedRays:allRays.size,distinctTraceMasks:masks.size,maximalMasks:max.length,cardinalityHistogram:hist,witnesses}
}
function crosscutAudit(F){
 const faceMasks=F.map(f=>[...f].reduce((m,c)=>m|(1<<(Number(c)-1)),0));
 const simplices=Array.from({length:6},()=>[]),counts={};
 for(let m=1;m<(1<<10);m++){let c=63,n=0;for(let i=0;i<10;i++)if(m&(1<<i)){c&=faceMasks[i];n++}if(c){(simplices[n]??=[]).push(m);counts[n]=(counts[n]||0)+1}}
 let nonTree=[];for(let a=1;a<10;a++)for(let b=a+1;b<10;b++)nonTree.push([a,b]);let edgemap=new Map(nonTree.map(([a,b],i)=>[a+','+b,i]));let C=simplices[3].map(m=>{let [a,b,c]=Array.from({length:10},(_,i)=>i).filter(i=>m&(1<<i));let v=new Array(nonTree.length).fill(0);for(let [i,j,s] of [[a,b,1],[b,c,1],[a,c,-1]])if(i!==0)v[edgemap.get(i+','+j)]=s;return v});
 function rank(p){let P=new Map(),sel=[];for(let j=0;j<C.length;j++){let v=C[j].map(x=>(x+p)%p);for(let i=0;i<v.length;i++){if(!v[i])continue;let w=P.get(i);if(!w){let t=1;while(t*v[i]%p!==1)t++;v=v.map(x=>x*t%p);P.set(i,v);sel.push(j);break}let t=v[i];for(let k=i;k<v.length;k++)v[k]=(v[k]-t*w[k]%p+p)%p}}return {rank:P.size,sel}}
 function det(a){let n=a.length;a=a.map(r=>r.map(BigInt));let s=1n,pr=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[j],a[i]]=[a[i],a[j]];s=-s}let p=a[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++){let x=a[r][c]*p-a[r][i]*a[i][c];if(x%pr)throw Error("bareiss");a[r][c]=x/pr}for(let r=i+1;r<n;r++)a[r][i]=0n;pr=p}return s*a[n-1][n-1]}
 let r3=rank(3),r2=rank(2),d=det(Array.from({length:36},(_,i)=>r3.sel.map(j=>C[j][i])));
 return {fvector:counts,rankMod2:r2.rank,rankMod3:r3.rank,selectedTriangleIndices:r3.sel,det36:String(d),cycleRank:36};
}
function makeData(c,rb){
 let M=0n;for(const w of rb.witnesses){let p=w.v.map(BigInt),q=p.reduce((a,b)=>a+b*b,0n);if(q>M)M=q}
 const B=M+1n,s=10000000n;
 const balls=c.cols.map(u=>{const q=u.map(BigInt),norm2=q.reduce((x,y)=>x+y*y,0n);if(norm2>=s*s)throw Error("sphere radius guard");return {normal:u,sphereCenterNumerator:q.map(x=>String(-x)),sphereCenterDenominator:String(s),sphereRadiusSquaredNumerator:String(s*s+norm2),sphereRadiusSquaredDenominator:String(s*s),finiteCenter:q.map(x=>String(-B*x)),finiteRadiusSquared:String(B*B*norm2+B)}})
 let min=null,counts=0,inc=0,exc=0;
 for(const w of rb.witnesses){let x=w.v.map(BigInt),qn=x.reduce((a,b)=>a+b*b,0n);for(let i=0;i<30;i++){let u=c.cols[i].map(BigInt),dot=u.reduce((a,b,j)=>a+b*x[j],0n),power=qn+2n*B*dot-B;if((power<0n)!==Boolean(w.mask&(1<<i))||!power)throw Error("bad physical power");let ab=power>0n?power:-power;if(min===null||ab<min)min=ab;counts++;if(power<0n)inc++;else exc++}}
 return {seed:c.seed,prime:c.p,F:c.F,bases:c.bases,params:c.params,cols:c.cols,genericity:{tested:c.tested,feasible:c.feasible,feasibleBySize:c.feasibleBySize,infeasibleBySize:c.infeasibleBySize,profiles:c.profiles},homology:crosscutAudit(c.F),rays:{combos:rb.combos,rank4:rb.rank4,distinctUnorientedRays:rb.distinctUnorientedRays,distinctTraceMasks:rb.distinctTraceMasks,maximalMasks:rb.maximalMasks,cardinalityHistogram:rb.cardinalityHistogram},finite:{M:String(M),B:String(B),balls,witnesses:rb.witnesses,exactPowerChecks:counts,included:inc,excluded:exc,minAbsPower:String(min)}};
}

for(let d=2;d*d<=1000003;d++)if(1000003%d===0)throw Error('nonprime modulus');
const c=makeR5(20270102);if(c.failed)throw Error("simultaneous rank certificate failed");
const actual=makeData(c,rayBank(c.cols));
const expected=JSON.parse(require("fs").readFileSync(require("path").join(__dirname,"exact.json"),"utf8"));
expected.finite.witnesses=["witnesses-00.json","witnesses-01.json","witnesses-02.json","witnesses-03.json"].flatMap(n=>JSON.parse(require("fs").readFileSync(require("path").join(__dirname,n),"utf8")));
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("exact certificate mismatch");
console.log("R5 exact whole packet verified",actual.genericity,actual.homology,actual.rays, {powerChecks:actual.finite.exactPowerChecks,margin:actual.finite.minAbsPower});
