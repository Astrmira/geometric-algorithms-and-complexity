"use strict";
const n=24, all=2**n-1, pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}, sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function sphere(P,i,j,k,l){const a=P[i],u=sub(P[j],a),v=sub(P[k],a),w=sub(P[l],a), c=[cr(v,w),cr(w,u),cr(u,v)],d=dot(u,c[0]);if(!d)return null;const e=[j,k,l].map(j=>dot(P[j],P[j])-dot(a,a));const h=[0,1,2].map(t=>dot(e,c.map(q=>q[t])));return {d,h,a,r0:dot(a,a)};}
function sign(P,s){return Math.sign(s.d)*((dot(P,P)-s.r0)*s.d-dot(sub(P,s.a),s.h))}
function points(seed){let state=seed,roll=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%63-31;},p=[],rej=0;
 for(let j=0;j<n;){let v=[roll(),roll(),roll()],ok=true;
 if(p.some(t=>dot(sub(t,v),sub(t,v))===0)){rej++;continue}
 if(j>=2)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)if(dot(cr(sub(p[a],v),sub(p[b],v)),cr(sub(p[a],v),sub(p[b],v)))===0)ok=false;
 if(j>=3)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)for(let c=b+1;c<j&&ok;c++)if(dot(sub(p[a],v),cr(sub(p[b],v),sub(p[c],v)))===0)ok=false;
 if(j>=4)for(let a=0;a<j&&ok;a++)for(let b=a+1;b<j&&ok;b++)for(let c=b+1;c<j&&ok;c++)for(let d=c+1;d<j&&ok;d++)if(!sign(v,sphere(p,a,b,c,d)))ok=false;
 if(!ok){rej++;continue;}p.push(v);j++}
 return {p,rej};}
function rows(P){let rows=Array.from({length:n+1},()=>new Set), supports=0,strict=0,minAbs=Infinity,maxAbs=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 let S=sphere(P,a,b,c,d);if(!S)throw "coplanar";let base=0,B=(1<<a)|(1<<b)|(1<<c)|(1<<d);supports++;
 for(let i=0;i<n;i++){let v=sign(P[i],S);if(v<0)base|=1<<i;if(v){strict++;minAbs=Math.min(minAbs,Math.abs(v));maxAbs=Math.max(maxAbs,Math.abs(v))}else if(!(B&(1<<i)))throw "5-on-sphere";}
 for(let j=B;;j=(j-1)&B){let mask=base|j;rows[pc(mask)].add(mask);if(!j)break}}
 return {rows,supports,strict,minAbs,maxAbs};}
function dp(rows){let h=new Uint8Array(1<<n);for(let k=1;k<=n;k++)for(let m of rows[k])h[m]=k;
 for(let b=1;b<=all;b*=2)for(let p=0;p<=all;p+=2*b){let j=p+b;for(let i=p;i<p+b;i++,j++)if(h[j]<h[i])h[j]=h[i]}
 let best=Array(n+1).fill(n+1),num=Array(n+1).fill(0),one=Array(n+1).fill(0);
 for(let m=0;m<=all;m++){let t=n-pc(m),k=h[m]+1;if(k<=n){if(t<best[k]){best[k]=t;num[k]=0;one[k]=all^m;}if(t===best[k])num[k]++}}
 for(let k=2;k<=n;k++)if(best[k-1]<=best[k]){if(best[k-1]<best[k]){best[k]=best[k-1];num[k]=num[k-1];one[k]=one[k-1]}else num[k]+=num[k-1]}
 return {h,best,num,one};}

function extract(dp){let ks=[3,4,5,6,7,8],cs=Object.fromEntries(ks.map(k=>[k,[]])),h=dp.h;
 for(let t=0;t<=all;t++){let x=n-pc(t);if(x<=15&&x>=5){for(let k of ks)if(dp.best[k]===x && h[t]<k)cs[k].push(all^t)}}
 let pairs={};for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){let k=ks[i],l=ks[j],min=100,max=0,contains=0,best;for(let m of cs[k])for(let v of cs[l]){let t=pc(v&m);min=Math.min(min,t);if(!best||t>max)best=[m,v];max=Math.max(max,t);contains+=Number((m&v)===v)}pairs[k+","+l]={min,max,contains,best};}
 let chains=new Map(cs[ks[0]].map(m=>[m,[m]])),stats=[chains.size];
 for(let j=1;j<ks.length;j++){let out=new Map;for(let m of cs[ks[j]]){for(let [p,chain] of chains)if((p&m)===m){out.set(m,[...chain,m]);break}}chains=out;stats.push(chains.size);}
 return {cs,pairs,reachable:stats,fullChain:chains.size?[...chains.values()][0]:null};}
function delDP(d){
 const out=Array.from({length:n},()=>new Uint8Array(n+1).fill(n+1)),h=d.h;
 for(let T=1;T<=all;T++){let t=n-pc(T),ub=h[T]-1;
 for(let bits=T;bits;bits&=bits-1){let bit=bits&-bits, p=31-Math.clz32(bit),v=Math.max(h[T^bit],ub)+1;
 if(v<=n&&t<out[p][v])out[p][v]=t;}}
 for(let r of out)for(let k=2;k<=n;k++)if(r[k]>r[k-1])r[k]=r[k-1];
 return out.map(x=>Array.from(x).slice(3,9));}
function sharpControl(R,d,e){
 const ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i));
 let direct={},trials={};for(let k of [7,8]){let res=[],test=0;const b=d.best[k],am=[...R.rows[k]];for(let m=0;m<=all;m++){let t=pc(m);if(t!==b&&t!==b-1)continue;test++;if(am.every(r=>r&m)){if(t!==b)throw "false optimum";res.push(m);}}
 if(res.length!==e.cs[k].length||res.some(m=>!e.cs[k].includes(m)))throw "wrong optima";direct[k]=res.map(ids);trials[k]=test;}
 let forward=e.cs[8].map(net=>{let add=all^net,best=n+1,one;for(let t=add;;t=(t-1)&add){if(pc(t)<best && d.h[all^(net|t)]<7){best=pc(t);one=net|t}if(!t)break;}return {net8:ids(net),minContainingAt7:5+best,one:ids(one)}});return {independentKSetCandidates:trials,optimalNets:direct,forward};
}
function bareiss(rows){let A=rows.map(v=>v.map(BigInt)),n=A.length,prev=1n,sgn=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];sgn=-sgn}for(let u=i+1;u<n;u++)for(let v=i+1;v<n;v++){let val=A[u][v]*A[i][i]-A[u][i]*A[i][v];if(val%prev)throw "non-exact Bareiss division";A[u][v]=val/prev}prev=A[i][i];}return sgn*A[n-1][n-1];}
function verifyLift(P,R){let det5=new Map,det4=new Map,sg=z=>z<0n?-1:z>0n?1:0,checks=0;const t=P.map(v=>[...v,1]),u=P.map(v=>[...v,dot(v,v),1]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){let B=(1<<a)|(1<<b)|(1<<c)|(1<<d),v4=sg(bareiss([a,b,c,d].map(j=>t[j])));if(!v4)throw "zero affine determinant";det4.set(B,v4);for(let e=d+1;e<n;e++){let v5=sg(bareiss([a,b,c,d,e].map(j=>u[j])));if(!v5)throw "zero lift determinant";det5.set(B|1<<e,v5)}}
 for(let [B,sd] of det4){let mask=0;for(let i=0;i<n;i++){if(B&(1<<i))continue;let d=det5.get(B|(1<<i)),neg=pc(B>>>(i+1))%2?-1:1;let sgn=neg*d*(-sd);if(sgn<0)mask|=1<<i;checks++}for(let j=B;;j=(j-1)&B){if(!R.rows[pc(j|mask)].has(j|mask))throw "unconfirmed strict trace";if(!j)break;}}
 return {fourTuples:det4.size,fiveTuples:det5.size,signedClassifications:checks,formalChambers:R.rows.reduce((s,v)=>s+v.size,0),vertexOrthants:det4.size*16};
}
function oneChain(ss,RR,bs){const ks=[8,7,6,5,4,3];
 const gen=function*(arr,k,mask,i=0){if(!k){yield mask;return}for(let a=i;a<=arr.length-k;a++)yield*gen(arr,k-1,mask|(1<<arr[a]),a+1)};
 let calls=0;let run=(idx,prev,chain)=>{if(idx===ks.length)return chain;let k=ks[idx],lim=bs[idx],A=Array.from({length:n},(_,j)=>j).filter(j=>!(prev&(1<<j))),rs=[...RR.rows[k]];for(let extra=0;extra<=lim-pc(prev);extra++){for(let v of gen(A,extra,prev)){calls++;if(rs.every(r=>r&v)){let out=run(idx+1,v,[...chain,v]);if(out)return out}}}return null};
 for(let y of ss){let ans=run(1,y,[y]);if(ans)return {budgets:bs,ks,nets:ans.map(m=>Array.from({length:n},(_,j)=>j).filter(i=>m&1<<i)),candidates:calls};} return null;}


function delOverlap(d){
 let nets=Array.from({length:n},()=>[[],[]]),h=d.h;
 for(let m=0;m<=all;m++){let c=pc(m);if(c!==5&&c!==6)continue;let k=c===5?8:7,T=all^m;if(h[T]>k)continue;
 for(let b=T;b;b&=b-1){let v=b&-b,p=31-Math.clz32(v);if(h[T^v]<k)nets[p][k===7?0:1].push(m)}}
 return nets.map(a=>{let nums=a.map(r=>r.length),max=0,contained=0;for(let x of a[0])for(let y of a[1]){let c=pc(x&y);max=Math.max(c,max);if(c===5)contained++;}return {n7:nums[0],n8:nums[1],maxIntersection:max,nestedPairs:contained};});
}

function replay(){
 const {p,rej}=points(16229),RR=rows(p),bi=verifyLift(p,RR),d=dp(RR.rows),e=extract(d),b=[3,4,5,6,7,8],ch=oneChain(e.cs[8],RR,[5,7,9,10,14,17]),two=sharpControl(RR,d,e);
 if(!ch)throw "failed upper chain";
 for(let j=0;j<b.length;j++)if(e.cs[b[j]].length!==d.num[b[j]])throw "optima counts";
 let D=delDP(d),profile=b.map(k=>({k,tau:d.best[k],numberOptimal:d.num[k],oneOptimal:Array.from({length:n},(_,i)=>i).filter(i=>d.one[k]&(1<<i))}));
 return {seed:16229,generatorRejected:rej,n,points:p,generalPosition:bi,minimumNonzeroPowerNumerator:RR.minAbs,maximumAbsPowerNumerator:RR.maxAbs,arrangementMatchesBySize:RR.rows.map(a=>a.size),
 window:profile,pairIntersections:e.pairs,exactOptimalChainReachableAtIncreasingK:e.reachable,independentK7K8:two,optimalWorstCaseNestedStretch:"7/6",stretchUpperChain:ch,deletionTauRows:D,deletionOptimalNetOverlap7and8:delOverlap(d),deletedRowKey:"Row i removes 0-based point i; columns k=3 through 8."};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
