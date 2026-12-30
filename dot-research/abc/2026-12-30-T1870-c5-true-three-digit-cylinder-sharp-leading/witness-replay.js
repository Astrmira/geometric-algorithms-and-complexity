
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0;
function construct(m){assert(m>=32,'size');let h=Math.floor(Math.sqrt(m)),L=h%2?h:h-1;while(1+6*(L-1)>m-6)L-=2;assert(L>=3,'cycle');let cycle=Array.from({length:L},(_,i)=>1+6*i),cs=new Set(cycle),variants=[],U=new Set;
for(let v=0;v<h;v++){let R=Array.from({length:m},()=>[]);for(let j=1;j<=m-6;j++)if(!cs.has(j))R[1+2*v+2*(j%3)].push(j);let start=2*h+8+2*v;for(let r=start;r<=m-2;r++){let k=(r-start)%(L+1);if(k<L)R[r].push(cycle[k]);}
let D=[];for(let r=0;r<m;r++)for(let j of R[r]){D.push(r*m+j);U.add(r*m+j);}variants.push({R,D,start});}
let S=[],kind=Array(m).fill(-1),block=Array.from({length:m},()=>[]);for(let p=0;p<2;p++)for(let q=0;q<3;q++){let H=1+3*(3*p+q);kind[H]=0;for(let r=1;r<=m-2;r++)if(r%2===p)for(let j=1;j<=m-6;j++)if(j%3===q&&!U.has(r*m+j))block[H].push(H*m*m+r*m+j);}
for(let H=19;H<=m-3;H++){let v=(H-19)%(h+1);if(v===h)continue;kind[H]=v+1;block[H]=variants[v].D.map(i=>H*m*m+i);}
for(let b of block)S.push(...b);let set=new Set(S);assert(set.size===S.length&&S.every((i,k)=>!k||S[k-1]<i),'labels');let par=Array(m).fill(-1),address=new Map;for(let [v,V] of variants.entries()){let R=V.R;for(let r=0;r<m;r++){let A=R[r];if(A.length&&r&&R[r-1].length)assert(A[0]-R[r-1].at(-1)>=6,'row ascent');for(let [k,c] of A.entries()){assert(c>=1&&c<=m-6&&r>=1&&r<=m-2&&(!k||c-A[k-1]>=3),'bounds');if(par[c]!==-1)assert(par[c]===r%2,'parity');par[c]=r%2;}}if(v)assert(V.D.every(i=>!new Set(variants[v-1].D).has(i)),'nonoverlap variants');}
for(let a of S){let l=a%(m*m),H=Math.floor(a/(m*m));if(!address.has(l))address.set(l,[]);address.get(l).push(H);}for(let [l,Hs] of address){if(Hs.some(H=>kind[H]===0))assert(Hs.length===1,'special uniqueness');for(let i=1;i<Hs.length;i++)assert(Hs[i]-Hs[i-1]>=2,'address adjacency');}
assert(!block.at(-1).length&&!block[m-2].length,'end guards');return {m,h,L,cycle,variants,kind,block,U:[...U],S,set};}
const low=(a,m)=>a%m,mid=(a,m)=>Math.floor(a/m)%m,high=(a,m)=>Math.floor(a/(m*m)),label=(h,r,c,m)=>h*m*m+r*m+c,addr=(a,m)=>a%(m*m);
function pairCost(m,a,b){if(low(a,m)!==low(b,m))return 1;if(mid(a,m)!==mid(b,m))return m;return m*m;}
function sv(m,a,b){let p=pairCost(m,a,b);return p===1?sg(low(b,m)-low(a,m)):p===m?sg(mid(b,m)-mid(a,m)):sg(high(b,m)-high(a,m));}
function ang(m,a,b){return low(a,m)-low(b,m)||mid(a,m)-mid(b,m)||high(a,m)-high(b,m);}
function rawWitness(C,T){let m=C.m,[a,b,c]=T,j=low(a,m),jb=low(b,m),jc=low(c,m),ra=mid(a,m),rb=mid(b,m),rc=mid(c,m),ha=high(a,m),hb=high(b,m),hc=high(c,m),u=null,q=null,type,local=ha===hc,special=C.kind[ha]===0;
for(let d of [1,2,4,5])if(a+d<b&&j+d<m&&j+d!==jb&&j+d!==jc&&!C.set.has(a+d)){u=a+d;break;}if(u===null)return null;let ju=low(u,m);
if(local){if(jb===jc){if(rb+1>=rc)return null;q=label(ha,rb+1,jb,m);type='local-repeat';}
 else if(Math.min(jb,jc)<ju&&ju<Math.max(jb,jc)){q=label(ha,m-1,0,m);type='local-extreme';}
 else {for(let j2=Math.min(jb,jc)+1;j2<Math.max(jb,jc);j2++)if(j2!==j&&j2!==ju){q=label(ha,m-1,j2,m);type='local-interior';break;}if(q===null){q=label(ha,rc+(jc>jb?-1:1),jc,m);type='local-shift';}}}
else if(jb!==jc){if(Math.min(jb,jc)<ju&&ju<Math.max(jb,jc)){q=label(m-1,0,0,m);type='cross-extreme';}
 else {for(let j2=Math.min(jb,jc)+1;j2<Math.max(jb,jc);j2++)if(j2!==j&&j2!==ju){q=label(m-1,0,j2,m);type='cross-interior';break;}if(q===null){q=special?label(hc+(jc>jb?-1:1),rc,jc,m):label(m-1,rc+(jc>jb?-1:1),jc,m);type=special?'special-high-shift':'regular-mid-shift';}}}
else if(rb!==rc){if(special){q=label(hc+(rc>rb?-1:1),rc,jc,m);type='special-mid-adj-high-shift';}
 else {if(Math.abs(rb-rc)<2)return null;q=label(m-1,Math.min(rb,rc)+1,jc,m);type='regular-mid-between';}}
else {if(hb+1>=hc)return null;q=label(hb+1,rb,jb,m);type='high-between';}
if(q<=u||q<0||q>=m*m*m||T.includes(q)||C.set.has(q))return null;
let F=[a,u,b,c,q].sort((a,b)=>a-b);if(F[0]!==a||F[1]!==u)return null;if(F.some(i=>i!==u&&low(i,m)===ju))return null;
for(let z of F.slice(2)){let K=1;for(let w of F)if(w!==z)K=Math.max(K,pairCost(m,w,z));if(z-u<=K-1)return null;}
let G=[u,b,c,q].sort((a,b)=>ang(m,a,b)),s=G.map(i=>i===u||i===q?0:1);if(s[0]!==s[2]||s[1]!==s[3]||s[0]===s[1])return null;
return {T,u,q,F,type,special,local};}
function costSign(m,F){function v3(G){let cost=0,sign=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){cost+=pairCost(m,G[i],G[j]);sign*=sv(m,G[i],G[j]);}return {cost,sign};}
let signs=[],checks=0;for(let q=0;q<5;q++){let G=F.filter((_,i)=>i!==q),arr=G.map((a,i)=>{let V=v3(G.filter((_,j)=>i!==j));return {cost:2*a+V.cost,sign:(i%2?1:-1)*V.sign};});assert(arr.every((x,i)=>i===0||x.cost>arr[0].cost),'affine dominance');signs.push(arr[0].sign);checks+=3;}
let first=null;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let V=v3(F.filter((_,k)=>k!==i&&k!==j)),cost=4*F[i]+2*F[j]+V.cost,sign=((i+j)%2?-1:1)*V.sign;if(i===0&&j===1)first={cost,sign};else{assert(cost>first.cost,'lift dominance');checks++;}}
let pos=[];for(let i=0;i<5;i++)if(signs[i]*first.sign*(i%2?-1:1)>0)pos.push(F[i]);return {signs,lift:first.sign,pos,checks};}
function verifyFour(C,A){A=A.slice().sort((a,b)=>a-b);if(A.length!==4||new Set(A).size!==4||A.some(i=>!C.set.has(i)))return null;for(let skip=3;skip>=0;skip--){let T=A.filter((_,i)=>i!==skip),w=rawWitness(C,T);if(!w)continue;let s=costSign(C.m,w.F);assert(JSON.stringify(s.pos)===JSON.stringify(T),'positive support');return {A,...w,...s};}throw Error('unblocked '+C.m+': '+JSON.stringify(A));}

function replay(m,N=30000){let C=construct(m),byCol=Array.from({length:m},()=>[]),byAddr=new Map,byBlock=C.block.filter(x=>x.length),spec=C.S.filter(i=>C.kind[high(i,m)]===0),reg=C.S.filter(i=>C.kind[high(i,m)]>0),seed=18373;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function pick(A,k){if(A.length<k)return null;let R=[];while(R.length<k){let a=A[rand(A.length)];if(!R.includes(a))R.push(a);}return R;}
for(let i of C.S){byCol[low(i,m)].push(i);let k=addr(i,m);if(!byAddr.has(k))byAddr.set(k,[]);byAddr.get(k).push(i);}let AAddr=[...byAddr.values()].filter(x=>x.length>=2),threeAddr=AAddr.filter(x=>x.length>=3),cols=byCol.filter(x=>x.length>=4),stats={},checks=0,accepted=0,examples={},kindStats={},targeted=0;
function verify(A,category){if(!A||new Set(A).size!==4)return;let r=verifyFour(C,A);assert(r,'no control');accepted++;checks+=r.checks;stats[r.type]=(stats[r.type]||0)+1;kindStats[category]=(kindStats[category]||0)+1;if(!(r.type in examples))examples[r.type]=r;}
for(let t=0;t<N;t++){let c=t%9,A;
 if(c===0)A=pick(C.S,4);
 if(c===1)A=pick(reg,4);
 if(c===2)A=pick(spec,2).concat(pick(reg,2));
 if(c===3)A=pick(cols[rand(cols.length)],4);
 if(c===4){let a=cols[rand(cols.length)],b=cols[rand(cols.length)];if(a===b)continue;A=pick(a,2).concat(pick(b,2));}
 if(c===5){let a=cols[rand(cols.length)],b=cols[rand(cols.length)];if(a===b)continue;A=pick(a,3).concat(pick(b,1));}
 if(c===6){if(!AAddr.length)continue;let a=AAddr[rand(AAddr.length)],b=AAddr[rand(AAddr.length)];if(a===b)continue;A=pick(a,2).concat(pick(b,2));}
 if(c===7){if(!threeAddr.length)continue;let a=threeAddr[rand(threeAddr.length)];A=pick(a,3).concat(pick(C.S,1));}
 if(c===8){let a=byBlock[rand(byBlock.length)];A=pick(a,4);}
 verify(A,'random-'+c);
}
// Explicit dense-row corner case across advancing variants.
for(let H=19;H<=m-4;H++){let v=C.kind[H]-1,w=C.kind[H+1]-1;if(v<0||w!==v+1)continue;let R=C.variants[v].R;
 for(let r=0;r<m;r++){let row=R[r];if(row.length<2)continue;for(let k=1;k<row.length;k++){let B=label(H,r,row[k-1],m),A1=label(H,r,row[k],m),A2=label(H+1,r+2,row[k],m),next=(byAddr.get(addr(A2,m))||[]).find(x=>x>A2);if(next!==undefined&&C.set.has(A2)){verify([B,A1,A2,next],'dense-advance');targeted++;}}}}
return {m,h:C.h,L:C.L,S:C.S.length,special:spec.length,regular:reg.length,U:C.U.length,accepted,checks,targeted,stats,kindStats,examples};}

console.log(JSON.stringify([32,64,100,144].map(m=>replay(m,45000))));
