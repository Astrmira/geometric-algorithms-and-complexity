"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
const sgn=x=>x>0n?1:x<0n?-1:0;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let a=[];for(let i=0;m;i++,m>>>=1)if(m&1)a.push(i);return a}
function sub(m,k){let out=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===k)out.push(t);return out}
let seed=442015;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function shuffle(a){for(let j=a.length-1;j>0;j--){let i=rnd(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function alpha(E,n){let best=0;for(let S=(1<<n)-1;S;S--){let k=pc(S);if(k<=best)continue;if(!E.some(e=>(S&e)===e))best=k}return best}
const stats={baseBanks:0,signedLifts:0,removedInputs:0,nontrivialRemoved:0,retainedBaseInterior:0,gpBase:0,gpLift:0,prefixSupports:0,facetBirths:0,facetDeaths:0,lifetimes:0,totalPrefixFacets:0,actualFacets:0,retainedAfterOmit:0,blockChecks:0,rows:[]};
function orientations(P,k){let n=P.length,N=(1<<n)-1,sg=new Int8Array(N+1);for(let t of sub(N,k)){let s=sgn(det(ids(t).map(i=>P[i])));if(!s)return null;sg[t]=s}return sg}
function orient(T,w,W){return W[T|w]*(pc(T&~((w<<1)-1))%2?-1:1)}
function hull(P,d,sg){let F=[],N=(1<<P.length)-1;for(let T of sub(N,d)){let s=0,ok=true;for(let x=N^T;x;x&=x-1){let z=orient(T,x&-x,sg);if(s&&s!==z){ok=false;break}s=z}if(ok)F.push(T)}return F}
function checkRetained(Q,d,signs,Ffull){let n=Q.length,N=(1<<n)-1,sg=orientations(Q.map(a=>a.slice(0,d)),d);ck(sg,"retained GP");let births=new Map,old=[],dead=new Set,pred=new Map([[((1<<d)-1),0]]),life=0,prefix=0;
for(let i=d;i<=n;i++){let S=(1<<i)-1,L=[];for(let T of sub(S,d-1)){let s=0,ok=true;for(let x=S^T;x;x&=x-1){let z=orient(T,x&-x,sg);stats.prefixSupports++;if(s&&s!==z){ok=false;break}s=z}if(ok)L.push(T)}
let cur=new Set(L),prev=new Set(old);for(let T of old)if(!cur.has(T)){ck(!dead.has(T));dead.add(T);let l=i-births.get(T);ck(l>=1);life+=l;stats.facetDeaths++;pred.set(T|(1<<(i-1)),l)}
for(let T of L)if(!prev.has(T)){ck(!dead.has(T)&&!births.has(T)&& (i===d||Math.max(...ids(T))+1===i));births.set(T,i);stats.facetBirths++}if(i<n)prefix+=L.length;else stats.retainedBaseInterior+=n-pc(L.reduce((s,T)=>s|T,0));old=L}
ck(life<=prefix);stats.lifetimes+=life;stats.totalPrefixFacets+=prefix;
let k=-1;for(let i=0;i<n-1;i++)if(signs[i]!==signs[n-1])k=i;
let banned=(1<<(n-1))|(k>=0?1<<k:0),A=ids(N^banned),idx=new Map(A.map((v,i)=>[v,i])),R=Ffull.filter(t=>!(t&banned));stats.retainedAfterOmit+=R.length;
ck(R.every(t=>pred.has(t)),"nonplacing actual");let a=alpha(Ffull,n);
for(let L=1;L<=Math.min(5,A.length);L++){let B=Math.floor(A.length/L),eligible=0;for(let T of R){let t=ids(T),b=t.map(j=>Math.floor(idx.get(j)/L));if(new Set(b).size===d&&b.every(v=>v<B&&v%2===b[0]%2)){eligible++;ck(t[d-1]-t[d-2]>L&&pred.get(T)>=L,"long signed")}}ck(eligible*L<=life&&a*2*L**d>=B*L**d-eligible,"expectation");stats.blockChecks++}return {n,alpha:a,retainedAfterOmit:R.length,life,prefix}}
function bank(P,tag){let d=P[0].length,N=(1<<P.length)-1,bsg=orientations(P,d);stats.gpBase+=sub(N,d).length;if(!bsg)return false;stats.baseBanks++;
for(let mode=0;mode<3;mode++){let signs=P.map((_,i)=>mode===0?1:mode===1?(i<Math.floor(P.length/2)?-1:1):(i%3===1?-1:1)),M=1n,Q=null,F=null;for(let trial=0;trial<30;trial++){M*=10n;let P4=P.map((a,i)=>[...a,a[0]*BigInt(signs[i])*M**BigInt(i+1)]),W=orientations(P4,d+1);stats.gpLift+=sub(N,d+1).length;if(!W)continue;let fs=hull(P4,d,W),V=fs.reduce((a,b)=>a|b,0),ret=ids(V),idx=new Map(ret.map((i,j)=>[i,j])),rP=ret.map(i=>P4[i]),rF=fs.map(t=>ids(t).reduce((m,j)=>m|(1<<idx.get(j)),0)),rSigns=ret.map(i=>signs[i]);
let W2=orientations(rP,d+1);ck(W2,"retained");let rerun=new Set(hull(rP,d,W2));
ck(rerun.size===rF.length&&rF.every(t=>rerun.has(t)),"restrict actual");
try{let row=checkRetained(rP,d,rSigns,rF);Q=rP;F=fs;let removed=P.length-rP.length;stats.removedInputs+=removed;if(removed)stats.nontrivialRemoved++;stats.rows.push({tag,mode,input:P.length,removed,...row});break}catch(e){if(trial===29)throw e;}
}ck(Q&&F,"scale");stats.signedLifts++;stats.actualFacets+=F.length;}return true}
function simplex(d,n,reverse){let P=Array.from({length:d},(_,i)=>[1n,...Array.from({length:d-1},(_,j)=>i===j+1?100000n:0n)]);for(let i=d;i<n;i++){let v=Array.from({length:d-1},()=>BigInt(rnd(5000)+1));P.push([1n,...v])}if(reverse)shuffle(P);return P}
for(let d of [4,6])for(let n of (d===4?[8,11,14]:[9,12]))for(let j=0;j<3;j++){let P=j===0?simplex(d,n,false):j===1?simplex(d,n,true):Array.from({length:n},()=>[1n,...Array.from({length:d-1},()=>BigInt(rnd(3001)-1500))]);if(!bank(P,"base-"+d+"-"+n+"-"+j))j--}
console.log(JSON.stringify(stats,null,2));