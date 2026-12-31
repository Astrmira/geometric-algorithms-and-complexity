
function combos(n,k){const a=[];function f(i,s){if(s.length===k){a.push(s);return;}for(let j=i;j<=n-(k-s.length);j++)f(j+1,s.concat([j]));}f(0,[]);return a;}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){const t=a%b;a=b;b=t;}return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function det(rows){let A=rows.map(r=>r.slice()),s=1n,old=1n,n=A.length;for(let k=0;k<n-1;k++){if(!A[k][k]){let i=k+1;while(i<n&&!A[i][k])i++;if(i===n)return 0n;[A[i],A[k]]=[A[k],A[i]];s=-s;}let v=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let t=A[i][j]*v-A[i][k]*A[k][j];if(t%old)throw Error("bareiss");A[i][j]=t/old;}A[i][k]=0n;}old=v;}return s*A[n-1][n-1];}
function parse(line){const id=Number(line.slice(0,line.indexOf(":")));let matches=[...line.matchAll(/\(([^()]*)\)/g)];if(matches.length!==10)return null;let P=matches.map(m=>m[1].split(",").map(z=>z.trim()).map(z=>{let [a,b]=z.split("/");return [BigInt(a),b?BigInt(b):1n]}));let rows=P.map(R=>{let D=R.reduce((a,b)=>lcm(a,b[1]),1n);let A=R.map(([a,b])=>a*(D/b));if(A.reduce((s,a)=>s+a*a,0n)!==D*D)throw Error("not unit "+id);return [D,...A]});return {id,P,rows};}
const C5=combos(10,5),C4=combos(10,4),C2=combos(10,2);
function allfacets(rows){let signs=new Map();for(const I of C5){let d=det(I.map(i=>rows[i]));if(!d)throw Error("nongeneric");signs.set(I.join(","),d>0n?1:-1);}let Fs=new Set();for(const I of C4){let sign=0;for(let z=0;z<10;z++){if(I.includes(z))continue;let J=I.concat([z]).sort((a,b)=>a-b),p=J.indexOf(z);let d=signs.get(J.join(","))*(p%2?-1:1);if(sign&&d!==sign){sign=0;break;}sign=d;}if(sign)Fs.add(I.join(","));}if(Fs.size!==35)throw Error("facet count "+Fs.size);return Fs;}
function matchings(Fs){let U=Array.from({length:10},()=>[]);for(const [a,b] of C2){let C=0;for(const S of Fs){const J=S.split(",").map(Number);if(J.includes(a)&&J.includes(b))C++;}if(C===8){U[a].push(b);U[b].push(a);}}let Ms=[];function f(S,used){if(S.length===5){Ms.push(S);return;}let a=Array.from({length:10},(_,i)=>i).find(i=>!used.has(i));for(const b of U[a])if(!used.has(b)){let v=new Set(used);v.add(a);v.add(b);f(S.concat([[a,b]]),v);}}f([],new Set());return {U,Ms};}
function canoncyc(S){let m=S.indexOf(Math.min(...S));let A=S.slice(m).concat(S.slice(0,m)),B=[A[0],...A.slice(1).reverse()];return A.join(",")<B.join(",")?A.join(","):B.join(",");}
function orders(Fs,M){let idx=new Map();M.forEach((P,i)=>P.forEach(x=>idx.set(x,i)));let pi=[];for(let i=0;i<5;i++){let [a,b]=M[i], adj=new Map();for(const key of Fs){let J=key.split(",").map(Number);if(!J.includes(a)||!J.includes(b))continue;let [x,y]=J.filter(z=>z!==a&&z!==b);if(!adj.has(x))adj.set(x,[]);if(!adj.has(y))adj.set(y,[]);adj.get(x).push(y);adj.get(y).push(x);}if(adj.size!==8||[...adj.values()].some(x=>x.length!==2))throw Error("bad link");let st=Math.min(...adj.keys()),prev=-1,cur=st,seq=[];do{seq.push(cur);let next=adj.get(cur).find(x=>x!==prev);prev=cur;cur=next;}while(cur!==st&&seq.length<10);if(seq.length!==8)throw Error("link length");let S=seq.map(x=>idx.get(x));let T=S.filter((x,j)=>x!==S[(j+7)%8]);if(T.length!==4||new Set(T).size!==4)return null;pi.push(T);}return pi;}
function* perms(S){if(!S.length){yield [];return;}for(let i=0;i<S.length;i++)for(const P of perms(S.slice(0,i).concat(S.slice(i+1))))yield [S[i],...P];}
function common(pi){const T=pi.map(canoncyc);for(const S of perms([1,2,3,4])){let P=[0,...S];if(P.every(i=>canoncyc(P.filter(j=>j!==i))===T[i]))return P;}return null;}

function run(lines){
 let out={stocks:0,fiveMinors:0,strictFacets:0,strictOutsiderSigns:0,edgeChecks:0,ridgeChecks:0,
  stocksWithMatching:0,perfectMatchings:0,nonPairFaceted:0,noncommon:0,allCommon:0,
  universalHistogram:{},noncommonStocks:[],certificates:[]};
 for(const line of lines){
  if(!line.trim())continue;
  let p=parse(line);if(!p)throw Error("missing rational stock");
  let Fs=allfacets(p.rows);out.stocks++;out.fiveMinors+=252;out.strictFacets+=Fs.size;
  out.strictOutsiderSigns+=Fs.size*6;
  let R=new Map(),E=new Set();
  for(const S of Fs){let f=S.split(",").map(Number);
   for(let i=0;i<4;i++){let J=f.filter((_,j)=>j!==i).join(",");R.set(J,(R.get(J)||0)+1);}
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)E.add([f[i],f[j]].join(","));
  }
  if(E.size!==45||R.size!==70||[...R.values()].some(x=>x!==2))throw Error("not neighborly 3-sphere");
  out.edgeChecks+=E.size;out.ridgeChecks+=R.size;
  let {U,Ms}=matchings(Fs),u=U.reduce((x,a)=>x+a.length,0)/2;
  out.universalHistogram[u]=(out.universalHistogram[u]||0)+1;
  if(Ms.length)out.stocksWithMatching++;
  for(const M of Ms){
   out.perfectMatchings++;
   for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
    let J=M[i].concat(M[j]).sort((a,b)=>a-b).join(",");
    if(!Fs.has(J))throw Error("disjoint universal pair not a facet");
   }
   let pi=orders(Fs,M);if(!pi){out.nonPairFaceted++;continue;}
   let T=pi.map(canoncyc),candidates=[];
   for(const q of perms([1,2,3,4])){
    if(q[0]>q[3])continue; // global dihedral symmetry
    candidates.push([0,...q]);
   }
   if(candidates.length!==12)throw Error("global order coverage");
   const counts=[];
   for(let i=0;i<5;i++){
    candidates=candidates.filter(P=>canoncyc(P.filter(j=>j!==i))===T[i]);
    counts.push(candidates.length);
   }
   if(candidates.length)out.allCommon++;
   else {out.noncommon++;if(!out.noncommonStocks.includes(p.id))out.noncommonStocks.push(p.id);
         out.certificates.push({id:p.id,M,pi,remainingGlobalOrders:counts});}
  }
 }
 return out;
}
if(typeof process!=="undefined"&&typeof require!=="undefined"){
 const fs=require("fs"),path=require("path");
 let file=process.argv[2]||path.join(__dirname,"witnesses.txt");
 let data=fs.readFileSync(file,"utf8");
 console.log(JSON.stringify(run(data.split(/\r?\n/))));
}
