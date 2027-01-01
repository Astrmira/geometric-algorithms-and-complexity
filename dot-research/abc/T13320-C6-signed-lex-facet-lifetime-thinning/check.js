"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
const sgn=x=>x>0n?1:x<0n?-1:0;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let a=[];for(let i=0;m;i++,m>>>=1)if(m&1)a.push(i);return a}
function sub(m,k){let out=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===k)out.push(t);return out}
let seed=1673129;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function shuffle(a){for(let j=a.length-1;j>0;j--){let i=rnd(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function alpha(E,n){let best=0;for(let S=(1<<n)-1;S;S--){let k=pc(S);if(k<=best)continue;if(!E.some(e=>(S&e)===e))best=k}return best}
function bin(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
const stats={stocks:0,gpBase:0,gpLift:0,prefixSupports:0,facetBirths:0,facetDeaths:0,lifetimes:0,totalPrefixFacets:0,actualLower:0,actualUpper:0,placingMatch:0,upperScope:0,blockChecks:0,enumeratedChoices:0,facetEligibilityChecks:0,maxAlpha:[],dimensionCounts:{},signedStocks:0,signedFacets:0,signedRetainedFacets:0,signedBlockChecks:0,signedRows:[]};
function bank(P,tag,strict=true){let n=P.length,d=P[0].length,N=(1<<n)-1,baseSG=new Int8Array(N+1);for(let t of sub(N,d)){let s=sgn(det(ids(t).map(i=>P[i])));stats.gpBase++;if(!s){if(strict)throw Error("base GP");return false}baseSG[t]=s}
function orient(T,w,W){return W[T|w]*(pc(T&~((w<<1)-1))%2?-1:1)}
const births=new Map,dead=new Set,pred=new Map([[((1<<d)-1),0]]);let prev=[],prefix=0,life=0;
for(let i=d;i<=n;i++){let S=(1<<i)-1,facets=[];for(let T of sub(S,d-1)){let s=0,ok=true;for(let x=S^T;x;x&=x-1){let z=orient(T,x&-x,baseSG);stats.prefixSupports++;if(s&&s!==z){ok=false;break}s=z}if(ok)facets.push(T)}
for(let v=1;v<=S;v*=2)ck(facets.some(T=>T&v),"not convex position");stats.totalPrefixFacets+=i<n?facets.length:0;ck(facets.length<=2*bin(i-((d-2)/2)-1,(d-2)/2),"UBT");
let current=new Set(facets),old=new Set(prev);
for(let T of prev)if(!current.has(T)){ck(!dead.has(T),"repeat death");dead.add(T);let b=births.get(T),l=i-b;ck(l>=1,"lifetime");life+=l;stats.lifetimes+=l;stats.facetDeaths++;pred.set(T|(1<<(i-1)),l)}
for(let T of facets)if(!old.has(T)){ck(!dead.has(T)&&!births.has(T),"old face returned");ck(i===d||Math.max(...ids(T))+1===i,"new old facet");births.set(T,i);stats.facetBirths++}
if(i<n)prefix+=facets.length;prev=facets}
ck(life<=prefix,"lifetime sum");
let M=1n,L=null,U=null;
for(let tries=0;tries<30;tries++){M*=10n;let lift=P.map((a,i)=>[...a,a[0]*M**BigInt(i+1)]),sg=new Int8Array(N+1),gp=true;for(let t of sub(N,d+1)){let s=sgn(det(ids(t).map(i=>lift[i])));stats.gpLift++;if(!s){gp=false;break}sg[t]=s}if(!gp)continue;let lower=[],upper=[];
for(let T of sub(N,d)){let s=0,ok=true;for(let x=N^T;x;x&=x-1){let z=orient(T,x&-x,sg)*baseSG[T];if(s&&s!==z){ok=false;break}s=z}if(ok)(s>0?lower:upper).push(T)}
if(lower.length===pred.size&&lower.every(t=>pred.has(t))&&upper.every(t=>t&(1<<(n-1)))){L=lower;U=upper;break}}
ck(L&&U,"actual placing");stats.actualLower+=L.length;stats.actualUpper+=U.length;stats.placingMatch+=L.length;stats.upperScope+=U.length;
if(d===4)ck(prefix<n*n,"exact prefix sum");
let a=alpha([...L,...U],n);
for(let bsz=1;bsz<=Math.min(5,n-1);bsz++){let B=Math.floor((n-1)/bsz),block=i=>Math.floor(i/bsz),eligible=[],long=0;
for(let T of L){let A=ids(T),g=A[d-1]-A[d-2];if(g>bsz){long++;ck(pred.get(T)>=bsz,"long lifetime");}let Bz=A.map(block);if(new Set(Bz).size===d&&Bz.every(x=>x<B)&&Bz.every(x=>x%2===Bz[0]%2)){eligible.push(T);ck(g>bsz,"short gap retained")}stats.facetEligibilityChecks++}
ck(long*bsz<=life&&eligible.length<=long,"long count");let den=2*bsz**d,num=B*bsz**d-eligible.length;ck(a*den>=num,"alpha expectation");stats.blockChecks++;
// independent small enumeration of all block/parity samples, with rational expectation.
if(bsz<=3){let total0=0n,total1=0n,ct0=0n,ct1=0n;for(let parity=0;parity<2;parity++){let blocks=Array.from({length:B},(_,i)=>i).filter(i=>i%2===parity);function walk(j,M){if(j===blocks.length){let w=BigInt(pc(M)-L.filter(t=>(t&M)===t).length);stats.enumeratedChoices++;if(parity===0){total0+=w;ct0++}else{total1+=w;ct1++}return}for(let i=0;i<bsz;i++)walk(j+1,M|(1<<(blocks[j]*bsz+i)))}walk(0,0)}ck((total0*ct1+total1*ct0)*BigInt(bsz**d)===BigInt(num)*ct0*ct1,"exact expectation independent enumeration")}
}
for(let mode=0;mode<4;mode++){
let signs=Array.from({length:n},(_,j)=>mode===0?(j%2?1:-1):mode===1?(j<Math.floor(n/2)?-1:1):mode===2?(j<n-3?1:-1):(rnd(2)?1:-1));
let k=-1;for(let i=0;i<n-1;i++)if(signs[i]!==signs[n-1])k=i;
let Q=null,F=null,ms=1n;for(let trial=0;trial<30;trial++){ms*=10n;let lift=P.map((a,i)=>[...a,a[0]*BigInt(signs[i])*ms**BigInt(i+1)]),sg=new Int8Array(N+1),gp=true;for(let t of sub(N,d+1)){let s=sgn(det(ids(t).map(i=>lift[i])));if(!s){gp=false;break}sg[t]=s}if(!gp)continue;
let f=[];for(let T of sub(N,d)){let s=0,ok=true;for(let x=N^T;x;x&=x-1){let z=orient(T,x&-x,sg)*baseSG[T];if(s&&s!==z){ok=false;break}s=z}if(ok)f.push(T)}
if(f.every(T=>{let A=ids(T),i=A[d-1];return i>=k&&((T&(1<<(n-1)))||(k>=0&&(T&(1<<k)))||pred.has(T))})){Q=lift;F=f;break}
}ck(F,"signed facet placement");stats.signedStocks++;stats.signedFacets+=F.length;
let banned=(1<<(n-1))|(k>=0?1<<k:0),allowed=ids(N^banned),idx=new Map(allowed.map((x,i)=>[x,i])),ret=F.filter(T=>!(T&banned));stats.signedRetainedFacets+=ret.length;let al=alpha(F,n);
for(let bs=1;bs<=Math.min(5,allowed.length);bs++){let b=Math.floor(allowed.length/bs),numEligible=0;for(let T of ret){let A=ids(T).map(i=>idx.get(i)),blk=A.map(x=>Math.floor(x/bs));if(new Set(blk).size===d&&blk.every(x=>x<b&&x%2===blk[0]%2)){numEligible++;let orig=ids(T);ck(orig[d-1]-orig[d-2]>bs&&pred.get(T)>=bs,"signed gap")}}
ck(numEligible*bs<=life,"signed lifetime");ck(al*2*bs**d>=b*bs**d-numEligible,"signed expectation");stats.signedBlockChecks++}
stats.signedRows.push({tag,mode,n,d,k,facets:F.length,retained:ret.length});
}
stats.stocks++;stats.dimensionCounts[d]=(stats.dimensionCounts[d]||0)+1;stats.maxAlpha.push({tag,n,d,lower:L.length,upper:U.length,life,prefix,alpha:a});return true}
function sphere(m){let x=Array.from({length:m-1},()=>BigInt(rnd(101)-50)),v=x.reduce((a,b)=>a+b*b,0n);return [1n+v,...x.map(y=>2n*y),1n-v]}
for(let d of [4,6])for(let n of (d===4?[7,10,13,16]:[8,10,12]))for(let j=0;j<3;j++){let P=Array.from({length:n},()=>sphere(d-1));if(!bank(P,"sphere-"+d+"-"+n+"-"+j,false))j--}
for(let d of [4,6])for(let n of (d===4?[8,12,16]:[9,12])){let P=shuffle(Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>BigInt(i+1)**BigInt(j))));bank(P,"moment-"+d+"-"+n)}
console.log(JSON.stringify(stats,null,2));