"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}

function faceCatalog(P,d){
 let n=P.length,N=(1<<n)-1,sg=new Int8Array(N+1),faces=new Set;
 for(let F of sub(N,d+1)){let z=det(ids(F).map(i=>[1,...P[i]]));if(!z)return null;sg[F]=z>0n?1:-1}
 for(let F of sub(N,d)){let sign=0,ok=true;for(let i of ids(N^F)){let s=sg[F|(1<<i)]*(pc(F&~((1<<(i+1))-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok)for(let A=F;A;A=(A-1)&F)faces.add(A)}
 ck(ids(N).every(i=>faces.has(1<<i)),"convex position");
 return {sg,faces};
}
function gale(P,d){
 let n=P.length,ell=n-d-1,H=P.map(row=>[1n,...row.map(BigInt)]),A=H[0].map((_,j)=>H.slice(0,d+1).map(row=>row[j])),D=det(A),Z=Array.from({length:n},()=>Array(ell).fill(0n)),sg=D>0n?1n:-1n;
 for(let j=0;j<ell;j++){for(let i=0;i<=d;i++)Z[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?H[d+1+j][k]:v)));Z[d+1+j][j]=sg*D}
 for(let c=0;c<ell;c++)for(let k=0;k<=d;k++)ck(H.reduce((s,row,i)=>s+row[k]*Z[i][c],0n)===0n,"kernel");
 return Z
}


const res={banks:[],radonPairs:0,missingNodes:0,localExcessRows:0,deletedCycles:0,localEquality:0,boundedRepairNodes:0};
function check(P,d,tag){const n=P.length,N=(1<<n)-1,m=d/2,{sg,faces}=faceCatalog(P,d);ck(n===d+4&&sub(N,m).every(F=>faces.has(F)),"actual neighborly rank3");
 let missing=sub(N,m+1).filter(A=>!faces.has(A)),H=new Map(missing.map(A=>[A,new Set()])),R=new Map,excess=0,s=0;
 for(let B of sub(N,d+2)){let pos=0;for(let j of ids(B)){let x=sg[B^(1<<j)]*(pc(B&((1<<j)-1))%2?-1:1);if(x>0)pos|=1<<j}let neg=B^pos;
  ck(pc(pos)===m+1&&pc(neg)===m+1&&H.has(pos)&&H.has(neg),"balanced");H.get(pos).add(neg);H.get(neg).add(pos);res.radonPairs++}
 ck(missing.length===(m+2)**2,"missing middle census");res.missingNodes+=missing.length;
 for(let A of missing){let C=Array.from(H.get(A)),r=C.reduce((s,F)=>s&F,N^A),c=C.length;ck(c+pc(r)===m+3);R.set(A,r);if(c===3)s++;if(c>4)excess+=c-4}
 ck(s===n+excess,"global excess");let rows=[];
 for(let i=0;i<n;i++){let bit=1<<i,A=missing.filter(F=>F&bit),B=missing.filter(F=>R.get(F)&bit),U=missing.filter(F=>!(F&bit)&&!(R.get(F)&bit)),e=U.filter(F=>H.get(F).size===3).length,a=A.filter(F=>H.get(F).size===3).length,r=B.filter(F=>H.get(F).size===3).length,highEx=A.reduce((s,F)=>s+Math.max(0,H.get(F).size-4),0),lowEx=excess-highEx;
  ck(A.length===(m+1)*(m+2)/2&&B.length===m*(m+1)/2&&U.length===n-1,"vertex census");
  res.boundedRepairNodes+=B.length;ck(a===m+1+highEx,"high triangle excess");ck(r===m+lowEx-(e-3),"low excess");res.localExcessRows++;
  let adj=U.map(F=>Array.from(H.get(F)).filter(T=>!(T&bit)));ck(adj.every(L=>L.length===2&&L.every(F=>U.includes(F))),"induced degree2");
  let seen=new Set,stack=[U[0]];while(stack.length){let F=stack.pop();if(seen.has(F))continue;seen.add(F);stack.push(...adj[U.indexOf(F)])}
  ck(seen.size===n-1,"one cycle");for(let F of B)ck(Array.from(H.get(F)).every(T=>T&bit),"repair isolates");res.deletedCycles++;
  if(s===n){ck(a===m+1&&e===3&&r===m,"sharp local symmetry");res.localEquality++}
  rows.push({i,a,r,e,highEx,lowEx,repair:B.length,cycle:seen.size});
 }
 res.banks.push({tag,d,n,s,excess,rows})
}
for(let d of [4,6,8,10,12]){let n=d+4,P=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>BigInt(i)**BigInt(j+1)));check(P,d,"cyclic-"+d)}
let Q=[["7634","-2634","-4200","3900","4300"],["5023","23","1700","4700","500"],["4489","511","-3300","2400","1800"],["5889","889","2400","3800","-3700"],["6178","-1178","-500","-4700","3800"],["6822","1822","-1900","-4400","4500"],["4986","14","-3700","2100","2600"],["5110","110","2000","-2900","3700"]].map(row=>row.map(BigInt)),L=Q.reduce((s,r)=>s*r[0],1n);check(Q.map(row=>row.slice(1).map(x=>x*(L/row[0]))),4,"sphere-excess-one");
check([["8","32","-36","731711232"],["4552","27312","-29588","-9545798912"],["1138","13656","-13087","183573056"],["2276","0","0","0"],["0","2276","0","0"],["0","0","2276","0"],["0","0","0","2276"],["0","0","0","0"]].map(row=>row.map(BigInt)),4,"noncyclic-sharp");
console.log(JSON.stringify(res,null,2));
