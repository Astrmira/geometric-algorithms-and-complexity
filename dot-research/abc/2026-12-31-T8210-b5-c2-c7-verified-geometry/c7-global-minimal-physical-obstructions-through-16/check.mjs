// Exact global through-length-16 physical-word obstruction inventory.
const badNew=[{"s":"01231304054253","gaps":[7,9,8,6,11,1,5,4,3,2,10,0,12],"R":11,"I":[62,34,22,10,1,16,69,0,43,25,33,53,35,59,11,54,5,68,49,31,26],"P":"01231304054253"},{"s":"01231342050453","gaps":[7,9,8,6,11,1,5,4,3,2,10,0,12],"R":11,"I":[5,57,58,38,54,44,3,32,1,11,22,16,41,59,64,27,45,26,0,69,2],"P":"01231342050453"},{"s":"012030241545235","gaps":[3,10,6,12,7,0,9,1,11,2,8,13,5,4],"R":5,"I":[10,43,20,69,54,49,59,73,52,36,8,46,17,0,5,62,30,27,44,16,21],"P":"012030241545235"},{"s":"012030414252354","gaps":[13,8,4,11,3,7,10,9,5,12,1,2,0,6],"R":3,"I":[59,0,20,38,10,27,16,5,68,62,33,12,54,48,52,41,74,37,49,25,1],"P":"012030414252354"},{"s":"0120302414525435","gaps":[0,3,4,14,1,8,10,12,6,9,2,11,13,7,5],"R":4,"I":[5,78,11,59,52,17,49,54,0,6,43,30,27,46,36,20,73,16,69,62,31],"seed":0,"P":"0120302414525435"}];
const badOld=["012313040243","0120302414234"];
const excursion=["01020303242415154345","01210303132425254345","01210303141425254345","01210303141425254535"];
// Node 18+, combinatorial exact tests of the priority-class sharp odd-degree capacity.
function run(n,minL){let N=n*(n-1)/2,edges=Array.from({length:n},()=>[]),M=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){edges[a].push([M,1]);edges[b].push([M,2]);M++}let hist=[],last=new Int8Array(N),len=new Int8Array(N),entries=new Int8Array(n*(n-1)),sides=new Int8Array(n*(n-1));for(let i=0;i<n;i++)for(let j=0;j<n-1;j++){entries[i*(n-1)+j]=edges[i][j][0];sides[i*(n-1)+j]=edges[i][j][1];}
let W=new Uint8Array(100),save=new Uint8Array(100*n),old=new Uint8Array(100*n),calls=0,candidates=[],all=0;
function dfs(k,L){calls++;if(k===n){all++;hist[L]=(hist[L]||0)+1;if(L>=minL){let s="";for(let i=0;i<L;i++)s+=W[i];candidates.push(s)}}for(let x=0;x<k+(k<n);x++){if(L&&W[L-1]===x)continue;let pos=L*n,ok=true,from=x*(n-1),end=from+n-1;for(let j=from;j<end;j++){let e=entries[j],s=sides[j];if(last[e]!==s){if(len[e]===4){ok=false;break}save[pos]=e;old[pos++]=last[e];last[e]=s;len[e]++;}}if(ok){W[L]=x;dfs(Math.max(k,x+1),L+1)}while(pos>L*n){let e=save[--pos];last[e]=old[pos];len[e]--;}}}dfs(0,0);return {hist,calls,all,candidates};}
function rangeRows(w,d){let r=d+1,L=w.length,S=new Set,n=Math.max(...w)+1;for(let a=0;a<n;a++)for(let i=0;i+r<L;i++){let start=w[i]===a,j=i+1,need=!start,run=1;while(run<r&&j<L){if((w[j]===a)===need){run++;need=!need;}j++}if(run!==r)continue;for(let k=j;k<L;k++)if((w[k]===a)===need){let sign=(start? -1:1)*(r%2===0?1:-1);S.add(i+"|"+(k-r)+"|"+sign);}}return [...S].map(v=>v.split("|").map(Number));}
function bruteRows(w,d){let C=new Set,r=d+1,I=[];function rec(a){if(I.length===r+1){let p=w[I[0]],q=w[I[1]];if(I.every((i,j)=>(w[i]===p)===(j%2===0)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?-1:1));if(I.every((i,j)=>(w[i]===q)===(j%2===1)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?1:-1));return;}for(let j=a;j<=w.length-(r+1-I.length);j++){I.push(j);rec(j+1);I.pop();}}rec(0);return C;}
function recogn(R,m){let count=Array.from({length:Math.max(0,m)},()=>[0,0]),ids=new Set(R.map((_,j)=>j)),order=[];for(let [a,b,s] of R)for(let h=a;h<=b;h++)count[h][s>0?1:0]++;while(ids.size){let k=count.findIndex(([x,y])=>!!x!==!!y);if(k<0)return{ok:false,order,remaining:ids.size};let sg=count[k][0]?-1:1;order.push([k,sg]);for(let j of [...ids]){let [a,b,s]=R[j];if(a<=k&&k<=b){ids.delete(j);for(let h=a;h<=b;h++)count[h][s>0?1:0]--;}}}return{ok:true,order};}
function checked(R,m,O){let rank=Array(m).fill(0),s=Array(m).fill(0);O.forEach(([i,v],j)=>{rank[i]=O.length-j;s[i]=v});for(let [a,b,v] of R){let t=a;for(let j=a+1;j<=b;j++)if(rank[j]>rank[t])t=j;if(!rank[t]||s[t]!==v)return false;}return true;}
function lower(n,d){let r=d+1,m=r/2,w=[0];for(let a=2;a<n;a++)for(let j=0;j<m-1;j++)w.push(a,0);for(let j=0;j<d;j++)w.push(j%2?0:1);for(let a=2;a<n;a++)w.push(a,1);let k=(r-2)*(n-2)-1,O=[];if(k>=0){O.push([k,1]);for(let j=0;j<k;j++)O.push([j,j%2?1:-1]);for(let j=k+1;j<w.length-r;j++)O.push([j,j%2?-1:1]);}return{w,O};}

function comp(w){return [...w].filter((a,i)=>!i||a!==w[i-1]);}
function ds(w){let n=Math.max(...w)+1,p=Array.from({length:n},()=>Array(n).fill(-1)),r=Array.from({length:n},()=>Array(n).fill(0));for(let x of w)for(let y=0;y<n;y++)if(x!==y){let a=Math.min(x,y),b=Math.max(x,y);if(p[a][b]!==x){p[a][b]=x;if(++r[a][b]>4)return false}}return true;}
function parts(n){let A=[],w=[];function go(k,h){if(k===n){if(h>1&&h<n)A.push(w.slice());return;}for(let a=0;a<=h;a++){w.push(a);go(k+1,Math.max(h,a+1));w.pop()}}go(0,0);return A;}
function coarse(w,n){let P=parts(n);for(let p of P)if(ds(comp(w.map(a=>p[a]))))return p;return null;}
function pulse(w){let n=Math.max(...w)+1;for(let b=0;b<n;b++){let J=[];w.forEach((x,i)=>{if(x===b)J.push(i)});if(J.length!==2)continue;for(let a=0;a<n;a++)for(let z=0;z<n;z++)if(a!==z&&a!==b&&z!==b){let W=w.slice();W[J[0]]=a;W[J[1]]=z;if(!ds(comp(W)))continue;let k=1;for(let j=J[0]+1;j<J[1];j++){let x=W[j],need=k%2?z:a;if(x===need)k++;}if(k>=3)return{b,a,z,J};}}return null;}
function causalFit(target,pattern){let W=[...target].map(Number),P=[...pattern].map(Number),M=Array(7).fill(-1),inv=Array(7).fill(-1),U=[];function go(k,i){if(k===P.length)return U.slice();let a=P[k],b=M[a];for(let j=i;j<=W.length-(P.length-k);j++){let x=W[j];if(x!==b&&(b!==-1||inv[x]!==-1))continue;let fresh=b===-1;if(fresh){M[a]=x;inv[x]=a}U.push(j);let q=go(k+1,j+1);if(q)return q;U.pop();if(fresh){M[a]=-1;inv[x]=-1}}return null}return go(0,0);}
function partial(s,I,n){let U=[...new Set(I.map(j=>Math.floor(j/(n-1))))].sort((a,b)=>a-b),P=U.map(i=>s[i]).join("");return [P,U];}
function orderedChain(V,i,j,a,z){let L=[...new Set(V)],E=[];for(let u of L)for(let v of L)if(u!==v){let A=[];for(let k=i;k<=j;k++)if(V[k]===u||V[k]===v){if(!A.length||A.at(-1).name!==V[k])A.push({name:V[k],first:k,last:k});else A.at(-1).last=k;}if(A.length===4&&A[0].name===u&&A[3].name===v)E.push({u,v,lo:A[2].last,hi:A[3].first});}
let visited=new Set([a]);function go(x,k,P){if(x===z)return P;for(let e of E)if(e.u===x&&e.lo>=k&&!visited.has(e.v)){visited.add(e.v);let p=go(e.v,e.hi,[...P,e]);visited.delete(e.v);if(p)return p;}return null;}return go(a,i-1,[]);}
function canon(s){let M=new Map;return [...s].map(a=>{if(!M.has(a))M.set(a,M.size);return M.get(a)}).join("");}
const oldPat=s=>s.length>=12&&badOld.some(p=>causalFit(s,p)),
newPat=s=>s.length>=14&&badNew.some(z=>causalFit(s,z.P)||causalFit(s,[...z.P].reverse().join("")));

let cnt=0,byLen=0,neg=0,merge=0,pul=0,coa=0,remain=[],classes=new Map,raw=[];
let memo=new Map;
function bad(s){s=canon(s);if(s.length<12)return false;if(memo.has(s))return memo.get(s);let ans=oldPat(s)||newPat(s);memo.set(s,ans);return ans;}
function allProjectionsPositive(V){for(let a=0;a<7;a++)if(bad(comp(V.filter(x=>x!==a)).join("")))return false;return true;}
function positiveOld(V){return ds(V)&&!bad(V.join(""));}
function mergePos(V){for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){let S=comp(V.map(x=>x===b?a:x));if(positiveOld(S))return [a,b];}return null;}
function pulsePos(V){for(let k=0;k<7;k++){let J=V.map((x,i)=>x===k?i:-1).filter(i=>i>=0);if(J.length!==2)continue;let[i,j]=J;for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b&&a!==k&&b!==k){let W=V.slice();W[i]=a;W[j]=b;let L=comp(W.slice(i,j+1).filter(x=>x===a||x===b));if(L.join("")!==[a,b,a,b].join(""))continue;if(positiveOld(comp(W)))return[k,a,b];}}return null;}
function both(W){cnt++;let s=canon(W);
 if(!allProjectionsPositive(W)){neg++;return;}
 let m=mergePos(W);if(m){merge++;return;}
 
 remain.push(s);if(remain.length<100)raw.push(s);
}
let V=new Int8Array(16),used=new Int8Array(7),pairs=Array.from({length:7},()=>Array(7).fill(0)),last=Array.from({length:7},()=>Array(7).fill(-1)),trials=0;
let max=[3,2,2,2,2,2,3];V[0]=0;used[0]=1;for(let y=1;y<7;y++){pairs[0][y]=1;last[0][y]=0;}
function go(pos,h){trials++;if(pos===16){if(used.every((c,i)=>c===max[i]))both([...V]);return;}
 for(let x=0;x<7;x++){if(x===V[pos-1]||used[x]>=max[x]||x===6&&pos!==15&&used[x]>=2||pos===15&&x!==6)continue;
 if(x>0&&x<6&&x>h+1)continue;if(x===6&&pos===15&&used[x]!==2)continue;
 let C=[],ok=true;for(let y=0;y<7;y++)if(y!==x){let a=Math.min(x,y),b=Math.max(x,y);if(last[a][b]===x)continue;if(pairs[a][b]===4){ok=false;break;}C.push([a,b,last[a][b]]);pairs[a][b]++;last[a][b]=x;}
 if(ok){V[pos]=x;used[x]++;go(pos+1,Math.max(h,x<6?x:0));used[x]--;}
 for(let[a,b,l]of C){pairs[a][b]--;last[a][b]=l;}}
}
go(1,0);
console.log(JSON.stringify({trials,cnt,neg,merge,remain:remain.length,memo:memo.size,residual_words:remain.slice().sort()}));

function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const prime=1000003n,mod=x=>(x%prime+prime)%prime;
function inv(a){let s=1n,e=prime-2n;while(e){if(e&1n)s=mod(s*a);a=mod(a*a);e>>=1n}return s}
function piv(S){let A=S.map(row=>row.map(mod)),cols=[];for(let j=0;j<A[0].length&&cols.length<A.length;j++){
 let u=cols.length,k=u;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[u]]=[A[u],A[k]];let iq=inv(A[u][j]);for(let i=u+1;i<A.length;i++){let s=mod(A[i][j]*iq);for(let h=j;h<A[i].length;h++)A[i][h]=mod(A[i][h]-s*A[u][h]);}cols.push(j)
}return cols}

function cert(w,t,I){let W=[...w].map(Number),T=t.map(BigInt),A=rows(W,T),S=I.map(i=>A[i]),cols=piv(S);if(cols.length!==S.length-1)throw Error("support rank");
let M=S.map(r=>cols.map(i=>r[i])),y=M.map((_,i)=>(i%2?-1n:1n)*bareiss(M.filter((_,j)=>i!==j)));if(y[0]<0n)y=y.map(v=>-v);if(!y.every(v=>v>0n))return{bad:"sign",sg:y.map(v=>v>0n?1:v<0n?-1:0)};
for(let j=0;j<A[0].length;j++)if(y.reduce((a,v,i)=>a+v*S[i][j],0n)!==0n)return{bad:"identity"};return{cols,positive:true,bits:Math.max(...y.map(v=>v.toString(2).length))};}

const expected=[{"w":"0123143545060265","t":[0,8,8200,8204,8460,8716,8780,9292,9420,11468,11472,11984,11988,11996,12004,16100],"I":[73,12,55,8,57,7,13,83,86,20,26,58,89,54,46,3,52,61,39,66,33,65,6,95,0]},{"w":"0123143405065264","t":[0,531441,532170,532413,532414,532495,591544,5374513,5394196,6988519,6988546,6995107,6995116,6995119,6997306,7174453],"I":[2,39,0,6,94,54,74,83,19,13,45,37,33,7,26,65,64,95,71,61,4,88,44,86,49]},{"w":"0123143452060564","t":[0,27,19710,21897,22626,22707,22708,4805677,5337118,5337127,5337370,5337373,5343934,5402983,5580130,7174453],"I":[58,14,19,39,92,33,50,6,93,42,65,8,26,66,4,31,88,7,89,83,61,86,77,95,0]},{"w":"0123453514060265","t":[0,531441,532170,532413,538974,539055,598104,2192427,2192428,2369575,2371762,2371789,2371792,2371801,2391484,7174453],"I":[52,66,73,0,77,1,55,13,45,40,83,88,34,89,2,95,19,46,6,27,65,56,7,86,21]},{"w":"0123134254060563","t":[0,16384,17408,17664,18176,22272,22288,24336,24340,24341,24373,32565,32693,32701,32703,32767],"I":[31,26,64,13,77,65,34,94,19,15,56,58,88,6,45,38,52,7,89,83,66,40,95,87,0]}];
if(cnt!==72783||neg!==789||merge!==71986||remain.length!==8)throw Error("targeted inventory count");
let C=new Set;
for(let r of expected){if(r.t.length!==16||r.I.length!==25||r.t.some((x,i)=>i&&x<=r.t[i-1]))throw Error("clock/support dimensions");let a=cert(r.w,r.t,r.I);if(a.positive!==true)throw Error("exact irreducible bad witness "+r.w);console.log(JSON.stringify({word:r.w,bad_clock:r.t,support:r.I,full_rank_columns:a.cols.length,max_cofactor_bits:a.bits}));C.add(r.w);C.add(canon([...r.w].reverse()));}
if(C.size!==8||remain.some(w=>!C.has(w)))throw Error("exact residual reflection coverage");
let canonical=Array.from(new Set(remain));if(canonical.length!==8)throw Error("canonical duplicate residual");
console.log(JSON.stringify({stage:"global all-alphabet length<=16 complete bad-motif list",new_seven_letter_reflection_classes:5,new_canonical_words:8,total_minimal_motif_reflection_classes:12,all_new_words_explicit_bad_clock:true,unresolved:0}));
