const BANK=require("./stage2.json");
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
const n=12,K=comb(n,5),N=K.length,idx=new Map(K.map((T,i)=>[T.join(","),i])),bit=K.map((_,i)=>1n<<BigInt(i)),key=T=>T.slice().sort((a,b)=>a-b).join(","),I=T=>idx.get(key(T));
const six=comb(n,6).map(T=>T.map((_,j)=>I(T.filter((_,i)=>i!==j))));
function add(piv,a,b){while(a){let k=a.toString(2).length-1;if(!piv[k]){piv[k]=[a,b];return true}a^=piv[k][0];b^=piv[k][1]}return b===0;}
const SIX=comb(n,6),parts=comb(6,3).filter(T=>T.includes(0)).map(T=>Array.from({length:6},(_,i)=>T.includes(i)?0:1));
let base=Array(N);for(let S of six)if(!add(base,S.reduce((a,k)=>a^bit[k],0n),0))throw Error("base cocycle");
add(base,1n,0);let reports=[];
for(let B of BANK){let out={id:B.id,transpose:B.transpose,ranks:{},inconsistent:0,nonunique:0,badBalance:0,badGP:0,badFacets:0,pass:0,samples:[]};
 for(let F of B.solutions){let piv=base.slice(),ok=true;
  for(let T of F){let others=Array.from({length:n},(_,i)=>i).filter(i=>!T.includes(i)),x=others[0],i=I([...T,x]),par=T.filter(y=>y>x).length%2;
   for(let y of others.slice(1)){if(!add(piv,bit[i]^bit[I([...T,y])],par^(T.filter(z=>z>y).length%2))){ok=false;break}}if(!ok)break;}
  if(!ok){out.inconsistent++;continue;}
  let tri=new Set(F.flatMap(T=>comb(4,3).map(J=>key(J.map(i=>T[i]))))),opts=[];
  for(let [i,S] of SIX.entries()){
   let R=parts.filter(p=>!tri.has(key(S.filter((_,j)=>p[j]===0)))&&!tri.has(key(S.filter((_,j)=>p[j]===1))));
   if(!R.length){ok=false;break;}opts.push(R);
   for(let j=1;j<6;j++){let b=R[0][j]^(j%2);if(R.every(r=>(r[j]^(j%2))===b)){if(!add(piv,bit[six[i][0]]^bit[six[i][j]],b)){ok=false;break}}}
   if(!ok)break;
  }
  if(!ok){out.inconsistent++;continue;}
  let changed=true,passes=0;
  while(changed&&ok){changed=false;passes++;
   for(let i=0;i<SIX.length;i++){
    let R=opts[i].filter(p=>{let P=piv.slice();for(let j=1;j<6;j++)if(!add(P,bit[six[i][0]]^bit[six[i][j]],p[j]^(j%2)))return false;return true;});
    if(!R.length){ok=false;break;}
    if(R.length!==opts[i].length){changed=true;opts[i]=R;}
    for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){let v=R[0][a]^R[0][b]^((a+b)%2);if(R.every(r=>(r[a]^r[b]^((a+b)%2))===v)){let before=piv.filter(Boolean).length;if(!add(piv,bit[six[i][a]]^bit[six[i][b]],v)){ok=false;break}if(piv.filter(Boolean).length!==before)changed=true;}}
    if(!ok)break;
   }
  }
  if(!ok){out.inconsistent++;continue;}
  let rank=piv.filter(Boolean).length,free=N-rank;out.ranks[free]=(out.ranks[free]??0)+1;if(free){out.nonunique++;continue;}
  let a=Array(N).fill(0);for(let i=0;i<N;i++){let[v,b]=piv[i];let w=v^bit[i];while(w){let j=w.toString(2).length-1;b^=a[j];w^=bit[j]}a[i]=b;}
  if(six.some(S=>S.reduce((z,i,j)=>z+(a[i]^(j%2)),0)!==3)){out.badBalance++;continue;}
  function sign(T){let v=0;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(T[i]>T[j])v^=1;return a[I(T)]^v;}
  let gp=true;outer:for(let J of comb(n,3)){let S=Array.from({length:n},(_,i)=>i).filter(x=>!J.includes(x));for(let C of comb(S.length,4)){let[x,y,z,w]=C.map(i=>S[i]);let p=sign([...J,x,y])^sign([...J,z,w]),q=sign([...J,x,z])^sign([...J,y,w])^1,r=sign([...J,x,w])^sign([...J,y,z]);if(p===q&&q===r){gp=false;break outer;}}}
  if(!gp){out.badGP++;continue;}
  let set=new Set(F.map(key)),actual=comb(n,4).filter(T=>{let S=Array.from({length:n},(_,i)=>i).filter(x=>!T.includes(x));return S.every(x=>sign([...T,x])===sign([...T,S[0]]))}).map(key);
  if(actual.length!==F.length||!actual.every(T=>set.has(T))){out.badFacets++;continue;}
  out.pass++;out.samples.push({F,chirotope:a.join("")});
 }reports.push(out);
}
console.log(JSON.stringify({baseRank:base.filter(Boolean).length,reports},null,2));