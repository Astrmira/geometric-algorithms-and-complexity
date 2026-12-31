const MAX=16,sz=MAX**3,idx=(a,b,c)=>(a*MAX+b)*MAX+c;
const combCache=new Map;function comb(n,k){let key=n+","+k;if(combCache.has(key))return combCache.get(key);let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)rec([...a,i],i+1)}rec([],0);combCache.set(key,out);return out}
function set(M,a,b,c,s){M[idx(a,b,c)]=M[idx(b,c,a)]=M[idx(c,a,b)]=s;M[idx(b,a,c)]=M[idx(a,c,b)]=M[idx(c,b,a)]=-s}
const chi=(M,a,b,c)=>M[idx(a,b,c)],fromBits=(n,bits)=>{let M=new Int8Array(sz);comb(n,3).forEach(([a,b,c],i)=>set(M,a,b,c,bits[i]==="1"?1:-1));return M},bitKey=(M,n)=>comb(n,3).map(([a,b,c])=>chi(M,a,b,c)>0?"1":"0").join("");
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function gp(M,n){for(let i=0;i<n;i++){let V=Array.from({length:n},(_,j)=>j).filter(j=>i!==j);for(let a of comb(n-1,4)){let [j,k,l,m]=a.map(z=>V[z]),A=chi(M,i,j,k)*chi(M,i,l,m),B=-chi(M,i,j,l)*chi(M,i,k,m),C=chi(M,i,j,m)*chi(M,i,k,l);if(!A||!B||!C||A===B&&B===C)return false}}return true}
function feasible(M,n){let rows=[];for(let i=0;i<n;i++){let R=new Set;for(let j=0;j<n;j++)if(i!==j)for(let e of [1,-1])for(let z of [1,-1]){let a=0;for(let k=0;k<n;k++)if(k!==i&&(k===j?z:e*chi(M,i,j,k))>0)a|=1<<k;R.add(a)}if(R.size!==2*(n-1))return {sat:false,valid:false};rows.push([...R])}
 let A=[];function dfs(k){if(k===n)return true;for(let p of rows[k]){let ok=true;for(let i=0;i<k;i++)if(((p>>i)&1)!==((A[i]>>k)&1)){ok=false;break}if(ok){A.push(p);if(dfs(k+1))return true;A.pop()}}return false}let sat=dfs(0);return {sat,valid:true,tuple:sat?A.slice():null}}
function restrict(M,ids){let N=new Int8Array(sz);for(let [i,j,k] of comb(ids.length,3))set(N,i,j,k,chi(M,ids[i],ids[j],ids[k]));return N}
const standardGood=[0,3,7,9,15,27,63,91,95,255,257,265,329,347,384,448,456,504,507,511],P5=comb(5,2),T5=comb(5,3);
const cache=new Map,optionsCache=new Map;let cacheHits=0;
function fastAllowed(M){let key=bitKey(M,5);if(cache.has(key)){cacheHits++;return cache.get(key)}let p=null,s=null,A=[];function perms(){if(p)return;if(A.length===5){for(let a of [1,-1])for(let b of [1,-1]){let v=[a,b,...A.slice(2).map(j=>a*b*chi(M,A[0],A[1],j))];if(T5.every(([i,j,k])=>v[i]*v[j]*v[k]*chi(M,A[i],A[j],A[k])===1)){p=A.slice();s=v;return}}return}for(let i=0;i<5;i++)if(!A.includes(i)){A.push(i);perms();A.pop();if(p)return}}perms();
 ck(p!==null,"five reorientation to ordered conic");let inv=p.map((_,i)=>p.indexOf(i)),R=new Set;for(let mask of standardGood){let N=Array.from({length:5},()=>Array(5).fill(0));for(let i=0;i<10;i++){let [a,b]=P5[i],v=i===0?1:mask>>(i-1)&1?1:-1;N[a][b]=v;N[b][a]=-v}let h=P5.map(([u,v])=>{let a=inv[u],b=inv[v];return s[a]*s[b]*N[a][b]});let q=0;for(let i=1;i<h.length;i++)if(h[i]===h[0])q|=1<<(i-1);R.add(q)}ck(R.size===20,"positive mask map");let valid=0,positive=0;for(let mask=0;mask<512;mask++){let N=M.slice();for(let j=0;j<10;j++){let [a,b]=P5[j];set(N,a,b,5,j===0?1:mask>>(j-1)&1?1:-1)}let g=gp(N,6),r=g?feasible(N,6):{sat:false};if(g)valid++;if(r.sat)positive++;ck(R.has(mask)===r.sat,"mapped table exact GP-row comparison")}ck(valid===31&&positive===20,"complete 5-extension invariant");let obj={key,R};cache.set(key,obj);return obj}
function normalize(M,n){let best=null,T=comb(n,3),ids=Array.from({length:n},(_,i)=>i);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)for(let sa of [1,-1])for(let sb of [1,-1]){let S=Array(n);S[a]=sa;S[b]=sb;for(let j=0;j<n;j++)if(j!==a&&j!==b)S[j]=sa*sb*chi(M,a,b,j);
 let P=[a,b,...ids.filter(i=>i!==a&&i!==b).sort((i,j)=>-S[a]*S[i]*S[j]*chi(M,a,i,j))];for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)ck(S[a]*S[P[i]]*S[P[j]]*chi(M,a,P[i],P[j])===1,"rank2 quotient order");
 let h=T.map(([i,j,k])=>S[P[i]]*S[P[j]]*S[P[k]]*chi(M,P[i],P[j],P[k])>0?"1":"0").join("");if(best===null||h<best)best=h
 }return best}
const P4=comb(4,2);
function options(obj,bits){let key=obj.key+","+bits;if(optionsCache.has(key))return optionsCache.get(key);let R=0;for(let q=0;q<16;q++){let signs=P5.map(([a,b])=>b===4?q>>a&1:bits>>P4.findIndex(([x,y])=>x===a&&y===b)&1),s=signs[0],mask=0;for(let i=1;i<10;i++)if(signs[i]===s)mask|=1<<(i-1);if(obj.R.has(mask))R|=1<<q}optionsCache.set(key,R);return R}
function enumerateExtensions(M,n){
 let C=comb(n,5),byEnd=Array.from({length:n},()=>[]);for(let ids of C){let obj=fastAllowed(restrict(M,ids));byEnd[ids.at(-1)].push({ids,obj})}
 let Q=Array.from({length:n},()=>new Uint8Array(n)),out=[];
 function rec(k){if(k===n){let N=M.slice();for(let [i,j] of comb(n,2))set(N,i,j,n,Q[i][j]?1:-1);for(let ids of C){let R=fastAllowed(restrict(M,ids)).R,q=comb(5,2).map(([a,b])=>chi(N,ids[a],ids[b],n)),v=0;for(let j=1;j<10;j++)if(q[j]===q[0])v|=1<<(j-1);ck(R.has(v),"retained extension direct six-substock mask")}out.push(N);return}
 let tests=byEnd[k].map(({ids,obj})=>{let u=ids.slice(0,4),a=0;for(let j=0;j<6;j++){let [x,y]=P4[j];if(Q[u[x]][u[y]])a|=1<<j}return {u,ok:options(obj,a)}});
 if(tests.some(t=>!t.ok))return;
 let by=Array.from({length:k},()=>[]);for(let t of tests)by[t.u[3]].push(t);
 function assign(j,mask){if(j===k){for(let i=0;i<k;i++)Q[i][k]=mask>>i&1;rec(k+1);return}for(let b of [0,1]){let x=mask|(b<<j),ok=true;for(let t of by[j]){let z=0;for(let l=0;l<4;l++)if(x>>t.u[l]&1)z|=1<<l;if(!(t.ok>>z&1)){ok=false;break}}if(ok)assign(j+1,x)}}assign(0,0)
 }
 for(let mask of byEnd[4][0].obj.R){for(let j=0;j<10;j++){let [a,b]=P5[j];Q[a][b]=j===0?1:mask>>(j-1)&1}rec(5)}
 return out
}
function witnessPerm(M,n,A){
 let sigma=Array.from({length:n},(_,i)=>i===0?1:A[0]>>i&1?1:-1),C=(i,j,k)=>sigma[i]*sigma[j]*sigma[k]*chi(M,i,j,k),S=(i,j)=>sigma[i]*sigma[j]*(A[i]>>j&1?1:-1),xo=Array.from({length:n-1},(_,i)=>i+1).sort((i,j)=>-C(0,i,j)),xrank=Array(n).fill(0);
 for(let i=0;i<xo.length;i++){xrank[xo[i]]=i;for(let j=i+1;j<xo.length;j++)ck(C(0,xo[i],xo[j])===1,"abstract positive root chart x order")}
 let ao=xo.slice().sort((i,j)=>-Math.sign(xrank[j]-xrank[i])*S(i,j)),arank=Array(n).fill(0);for(let i=0;i<ao.length;i++){arank[ao[i]]=i;for(let j=i+1;j<ao.length;j++)ck(Math.sign(xrank[ao[j]]-xrank[ao[i]])*S(ao[i],ao[j])===1,"abstract slope order")}
 for(let [i,j,k] of comb(xo.length,3))ck(C(xo[i],xo[j],xo[k])===Math.sign(arank[xo[k]]-arank[xo[i]]),"abstract chirotope extreme encoding");
 let p=xo.map(i=>arank[i]);for(let I of comb(p.length,4)){let a=I.map(i=>p[i]),pat=a.map(x=>a.filter(y=>y<x).length+1).join("");ck(pat!=="2413"&&pat!=="3142","abstract positive separable witness")}
 return {p,xOrder:xo,slopeOrder:ao,switch:sigma}
}
function orientFromSixMask(mask){let M=new Int8Array(sz);for(let [a,b,c] of T5)set(M,a,b,c,1);for(let j=0;j<10;j++){let [a,b]=P5[j];set(M,a,b,5,j===0?1:mask>>(j-1)&1?1:-1)}return M}
function normalizeFast(M,n){
 const q=n-1,T=comb(q,3);let best=null,ids=Array.from({length:n},(_,i)=>i);
 for(let a=0;a<n;a++){let b=ids.find(i=>i!==a),S=Array(n).fill(1);for(let j=0;j<n;j++)if(j!==a&&j!==b)S[j]=chi(M,a,b,j);let P=[b,...ids.filter(i=>i!==a&&i!==b).sort((i,j)=>-S[i]*S[j]*chi(M,a,i,j))];for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)ck(S[P[i]]*S[P[j]]*chi(M,a,P[i],P[j])===1,"fast rank2 quotient order");
 for(let cut=0;cut<q;cut++)for(let rev of [false,true]){let order=[],sign=[];for(let j=0;j<q;j++){let h=(cut+(rev?q-1-j:j))%q;order.push(P[h]);sign.push(S[P[h]]*(h<cut?-1:1))}
 let f=T[0],flip=-sign[f[0]]*sign[f[1]]*sign[f[2]]*chi(M,order[f[0]],order[f[1]],order[f[2]]),row=[],rel=0;
 for(let k=0;k<T.length;k++){let [i,j,l]=T[k],bit=sign[i]*sign[j]*sign[l]*flip*chi(M,order[i],order[j],order[l])>0?1:0;row.push(bit);if(best!==null&&!rel){if(bit>best[k]){rel=1;break}if(bit<best[k])rel=-1}}
 if(best===null||rel<0)best=row
 }
 }
 return "1".repeat(q*(q-1)/2)+best.join("")
}function runShard(keys,n,K=1,k=0){let next=new Map,transition=[],counter=null,admitted=0,positive=0;
 ck(n>=6&&n<MAX&&K>=1&&k>=0&&k<K,"shard params");let parentIndices=[];
 for(let p=0;p<keys.length;p++)if(p%K===k){let key0=keys[p],M=fromBits(n,key0);ck(feasible(M,n).sat&&normalizeFast(M,n)===key0,"valid canonical positive parent");parentIndices.push(p);let E=enumerateExtensions(M,n),child=new Set;admitted+=E.length;
 for(let N of E){ck(gp(N,n+1),"GP retained");let f=feasible(N,n+1);ck(f.valid,"generic row table");if(!f.sat){counter={n:n+1,parent:p,base:key0,chi:bitKey(N,n+1)};break}positive++;let key=normalizeFast(N,n+1);child.add(key);if(!next.has(key))next.set(key,fromBits(n+1,key))}
 transition.push({parent:p,key:key0,admitted:E.length,children:[...child].sort()});if(counter)break
 }
 let witnesses=[];for(let key of [...next.keys()].sort()){let N=next.get(key),f=feasible(N,n+1);ck(f.sat,"realizability canonical class");witnesses.push({key,...witnessPerm(N,n+1,f.tuple)})}
 return {n:n+1,base:n,shardCount:K,shardIndex:k,parentCount:keys.length,parentIndices,admitted,positive,classes:next.size,keys:[...next.keys()].sort(),transition,witnesses,counter,checks,cache:cache.size,optionCache:optionsCache.size}
}
function M6(mask){let M=new Int8Array(sz);for(let [a,b,c] of T5)set(M,a,b,c,1);for(let j=0;j<10;j++){let [a,b]=P5[j];set(M,a,b,5,j===0?1:mask>>(j-1)&1?1:-1)}return M}
let C=new Map;for(let x of [{"mask":0,"s":"+---------","v":["5","14","26"],"sat":true,"root":3},{"mask":1,"s":"++--------","v":["3","9","19"],"sat":false,"root":0},{"mask":3,"s":"+++-------","v":["-2","3","11"],"sat":true,"root":3},{"mask":7,"s":"++++------","v":["-3","1","7"],"sat":true,"root":3},{"mask":9,"s":"++--+-----","v":["3","9","23"],"sat":true,"root":2},{"mask":11,"s":"+++-+-----","v":["0","7","24"],"sat":false,"root":0},{"mask":15,"s":"+++++-----","v":["-2","2","11"],"sat":true,"root":2},{"mask":27,"s":"+++-++----","v":["2","10","37"],"sat":true,"root":3},{"mask":31,"s":"++++++----","v":["0","7","32"],"sat":false,"root":0},{"mask":63,"s":"+++++++---","v":["-3","-3","1"],"sat":true,"root":2},{"mask":91,"s":"+++-++-+--","v":["3","13","49"],"sat":true,"root":3},{"mask":95,"s":"++++++-+--","v":["2","11","45"],"sat":true,"root":2},{"mask":127,"s":"++++++++--","v":["-3","-3","5"],"sat":false,"root":0},{"mask":255,"s":"+++++++++-","v":["-5","-6","6"],"sat":true,"root":2},{"mask":256,"s":"+--------+","v":["6","12","19"],"sat":false,"root":0},{"mask":257,"s":"++-------+","v":["8","19","39"],"sat":true,"root":2},{"mask":265,"s":"++--+----+","v":["2","5","12"],"sat":true,"root":3},{"mask":329,"s":"++--+--+-+","v":["4","10","27"],"sat":true,"root":3},{"mask":345,"s":"++--++-+-+","v":["6","16","47"],"sat":false,"root":0},{"mask":347,"s":"+++-++-+-+","v":["5","15","49"],"sat":true,"root":2},{"mask":384,"s":"+-------++","v":["8","13","15"],"sat":true,"root":3},{"mask":448,"s":"+------+++","v":["2","3","4"],"sat":true,"root":3},{"mask":456,"s":"+---+--+++","v":["4","6","11"],"sat":true,"root":2},{"mask":457,"s":"++--+--+++","v":["5","10","24"],"sat":false,"root":0},{"mask":472,"s":"+---++-+++","v":["6","8","15"],"sat":false,"root":0},{"mask":473,"s":"++--++-+++","v":["11","22","58"],"sat":false,"root":0},{"mask":475,"s":"+++-++-+++","v":["5","14","46"],"sat":false,"root":0},{"mask":504,"s":"+---++++++","v":["5","5","9"],"sat":true,"root":2},{"mask":505,"s":"++--++++++","v":["5","6","14"],"sat":false,"root":0},{"mask":507,"s":"+++-++++++","v":["3","6","22"],"sat":true,"root":2},{"mask":511,"s":"++++++++++","v":["1","2","14"],"sat":true,"root":3}]){let M=M6(x.mask),key=normalizeFast(M,6),r=C.get(key)||{key,sat:x.sat,masks:[],v:x.v};ck(r.sat===x.sat,"class sat invariant");r.masks.push(x.mask);C.set(key,r)}console.log(JSON.stringify({classes:[...C.values()],checks}));