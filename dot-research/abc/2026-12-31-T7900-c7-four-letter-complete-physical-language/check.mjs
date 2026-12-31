// All four-label cubic DS3 sampled words, exact positive actual clock banks.
// Node 18+, combinatorial exact tests of the priority-class sharp odd-degree capacity.
function run(n,minL){let N=n*(n-1)/2,edges=Array.from({length:n},()=>[]),M=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){edges[a].push([M,1]);edges[b].push([M,2]);M++}let hist=[],last=new Int8Array(N),len=new Int8Array(N),entries=new Int8Array(n*(n-1)),sides=new Int8Array(n*(n-1));for(let i=0;i<n;i++)for(let j=0;j<n-1;j++){entries[i*(n-1)+j]=edges[i][j][0];sides[i*(n-1)+j]=edges[i][j][1];}
let W=new Uint8Array(100),save=new Uint8Array(100*n),old=new Uint8Array(100*n),calls=0,candidates=[],all=0;
function dfs(k,L){calls++;if(k===n){all++;hist[L]=(hist[L]||0)+1;if(L>=minL){let s="";for(let i=0;i<L;i++)s+=W[i];candidates.push(s)}}for(let x=0;x<k+(k<n);x++){if(L&&W[L-1]===x)continue;let pos=L*n,ok=true,from=x*(n-1),end=from+n-1;for(let j=from;j<end;j++){let e=entries[j],s=sides[j];if(last[e]!==s){if(len[e]===4){ok=false;break}save[pos]=e;old[pos++]=last[e];last[e]=s;len[e]++;}}if(ok){W[L]=x;dfs(Math.max(k,x+1),L+1)}while(pos>L*n){let e=save[--pos];last[e]=old[pos];len[e]--;}}}dfs(0,0);return {hist,calls,all,candidates};}
function rangeRows(w,d){let r=d+1,L=w.length,S=new Set,n=Math.max(...w)+1;for(let a=0;a<n;a++)for(let i=0;i+r<L;i++){let start=w[i]===a,j=i+1,need=!start,run=1;while(run<r&&j<L){if((w[j]===a)===need){run++;need=!need;}j++}if(run!==r)continue;for(let k=j;k<L;k++)if((w[k]===a)===need){let sign=(start? -1:1)*(r%2===0?1:-1);S.add(i+"|"+(k-r)+"|"+sign);}}return [...S].map(v=>v.split("|").map(Number));}
function bruteRows(w,d){let C=new Set,r=d+1,I=[];function rec(a){if(I.length===r+1){let p=w[I[0]],q=w[I[1]];if(I.every((i,j)=>(w[i]===p)===(j%2===0)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?-1:1));if(I.every((i,j)=>(w[i]===q)===(j%2===1)))C.add(I[0]+"|"+(I.at(-1)-r)+"|"+(r%2===0?1:-1));return;}for(let j=a;j<=w.length-(r+1-I.length);j++){I.push(j);rec(j+1);I.pop();}}rec(0);return C;}
function recogn(R,m){let count=Array.from({length:Math.max(0,m)},()=>[0,0]),ids=new Set(R.map((_,j)=>j)),order=[];for(let [a,b,s] of R)for(let h=a;h<=b;h++)count[h][s>0?1:0]++;while(ids.size){let k=count.findIndex(([x,y])=>!!x!==!!y);if(k<0)return{ok:false,order,remaining:ids.size};let sg=count[k][0]?-1:1;order.push([k,sg]);for(let j of [...ids]){let [a,b,s]=R[j];if(a<=k&&k<=b){ids.delete(j);for(let h=a;h<=b;h++)count[h][s>0?1:0]--;}}}return{ok:true,order};}
function checked(R,m,O){let rank=Array(m).fill(0),s=Array(m).fill(0);O.forEach(([i,v],j)=>{rank[i]=O.length-j;s[i]=v});for(let [a,b,v] of R){let t=a;for(let j=a+1;j<=b;j++)if(rank[j]>rank[t])t=j;if(!rank[t]||s[t]!==v)return false;}return true;}
function lower(n,d){let r=d+1,m=r/2,w=[0];for(let a=2;a<n;a++)for(let j=0;j<m-1;j++)w.push(a,0);for(let j=0;j<d;j++)w.push(j%2?0:1);for(let a=2;a<n;a++)w.push(a,1);let k=(r-2)*(n-2)-1,O=[];if(k>=0){O.push([k,1]);for(let j=0;j<k;j++)O.push([j,j%2?1:-1]);for(let j=k+1;j<w.length-r;j++)O.push([j,j%2?-1:1]);}return{w,O};}

function canon(w){let M=new Map;return [...w].map(a=>{if(!M.has(a))M.set(a,M.size);return M.get(a)}).join("")}
function sub(w,v){let i=0;for(let x of v)if(x===w[i])i++;return i===w.length}
function perms(A){return A.length?A.flatMap((a,i)=>perms(A.filter((_,j)=>i!==j)).map(B=>[a,...B])):[[]]}
let template=perms([0,1,2]).map(r=>[..."01020212"].map(a=>r[+a]).join(""));
template=[...template,...template.map(w=>[...w].reverse().join(""))];
function good(w){return template.some(t=>sub(canon(w),t))}
function comp(w){return [...w].filter((a,i)=>!i||a!==w[i-1]).join("")}
function proj(w,mask){return comp([...w].filter(a=>(mask>>+a)&1).join(""))}
let K=run(4,4).candidates,counts=[0,0,0,0],R=[],small=[];
for(let s of K){let w=[...s].map(Number);if(recogn(rangeRows(w,3),w.length-4).ok){counts[0]++;continue;}let found=false;
for(let m=1;m<8;m++){let W=w.map(a=>m>>a&1),c=W.slice(1).filter((a,i)=>a!==W[i]).length;if(c<=3&&good(proj(s,m))&&good(proj(s,15^m))){found=true;break}}
if(found){counts[1]++;if(s.length<=7)small.push(s);continue;}
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let V=comp(w.map(i=>i===b?a:i).join("")),P=proj(s,(1<<a)|(1<<b));if(good(V)&&P.length<=4)found=true;}
if(found){counts[2]++;continue;}R.push(s);counts[3]++;}
if(R.join("|")!=="010202131323|010203032123|012103031323"||counts.join("|")!=="413|88|21|3")throw Error("inventory residual");console.log(JSON.stringify({stage:"complete four-label language inventory",all_words:K.length,priority:counts[0],physical_low_cut_only:counts[1],physical_ternary_selector:counts[2],exact_switch_cofactor_residual:R,shortest_strict_support_separation:small}));

let maximal=K.filter(s=>s.length===12),all4=perms([0,1,2,3]).flatMap(p=>maximal.map(s=>[...s].map(v=>p[+v]).join(""))),repeat=[0,0,0],uncovered=[];
for(let s of K){if(all4.some(w=>sub(s,w))){repeat[0]++;continue;}let w=[...s].map(Number),found=false;
for(let m=1;m<8;m++){let b=w.map(a=>m>>a&1),c=b.slice(1).filter((x,i)=>x!==b[i]).length;if(c<=3&&good(proj(s,m))&&good(proj(s,15^m)))found=true;}
if(found){repeat[1]++;continue;}for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(good(comp(w.map(i=>i===b?a:i).join("")))&&proj(s,1<<a|1<<b).length<=4)found=true;
if(found)repeat[2]++;else uncovered.push(s);}
if(uncovered.length||repeat.join("|")!=="463|54|8")throw Error("repeated observation coverage");
console.log(JSON.stringify({stage:"arbitrary repeated runs on all four-label words",maximal_universal_clock_templates:maximal,template_subsequences:repeat[0],low_cut_children:repeat[1],ternary_macro_children:repeat[2],uncovered:uncovered.length}));

{
function lap(w,k,b){let n=Math.max(...w)+1,L=w.length,edges=[];for(let i=1;i<L;i++)edges.push([w[i-1],w[i]]);edges.splice(k,0,[w[k],b]);let p=[],cnt=Array(n).fill(0),terms=[],sig=(11-k)%2?-1:1; // last-column insertion parity
function go(i,sign){if(i===L){let E=[];for(let a=1;a<n;a++){let I=p.map((v,j)=>v===a?j:-1).filter(j=>j>=0);if(I.length!==4)throw Error("rank");for(let x=0;x<4;x++)for(let y=x+1;y<4;y++)E.push(16*I[x]+I[y]);}terms.push([sign*sig,E.sort((a,b)=>a-b)]);return;}let [a,b]=edges[i];for(let [u,s] of [[a,1],[b,-1]])if(u&&cnt[u]<4){let inv=p.filter(v=>v>u).length;cnt[u]++;p.push(u);go(i+1,inv%2?-sign*s:sign*s);p.pop();cnt[u]--;}}go(0,1);
let common=terms.length?terms[0][1].filter(v=>terms.every(t=>t[1].includes(v))):[];return{terms:terms.map(([s,V])=>[s,V.filter(v=>!common.includes(v))]),common};}
function test(w,k,b){let z=lap(w,k,b),U=z.terms,N=w.length-1,pow=Array.from({length:N},(_,i)=>16**i),X=new Map;let degree=18-z.common.length,fac=1;for(let j=1;j<=degree;j++)fac*=j;if(degree>14||fac*U.length>=Number.MAX_SAFE_INTEGER)throw Error("unsafe integer coefficient bound");let peak=0;
for(let [sign,E]of U){let A=new Map([[0,1]]);E.sort((a,b)=>(a%16-Math.floor(a/16))-(b%16-Math.floor(b/16)));for(let h of E){let start=Math.floor(h/16),end=h%16,B=new Map;for(let [k,n]of A)for(let j=start;j<end;j++){let q=k+pow[j];B.set(q,(B.get(q)||0)+n);}A=B;peak=Math.max(peak,A.size);}for(let [v,c]of A)X.set(v,(X.get(v)||0)+sign*c);}
let pos=0,neg=0,zero=0,L=Infinity,R=Infinity;for(let [v,c] of X){if(c>0){pos++;if(k>0)L=Math.min(L,Math.floor(v/pow[k-1])%16);if(k<11)R=Math.min(R,Math.floor(v/pow[k])%16);}else if(c<0)neg++;else zero++;}
L=k>0?L+z.common.filter(x=>x===16*(k-1)+k).length:null;R=k<11?R+z.common.filter(x=>x===16*k+k+1).length:null;return {pos,neg,zero,common:z.common.length,peak,sum:X.size,left_order:L,right_order:R};}

function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}


const W1=R[0],W2=R[1];if(canon([...W1].reverse())!==W1||canon([...W2].reverse())!==R[2])throw Error("reflection class");
let pos=0,neg=0,zero=0,peak=0,detchecks=0,marginCount=0,valbad=0,third_party=0,transverse=0;
for(let s of [W1,W2]){let w=[...s].map(Number),report={word:s,determinants:0,positive_coefficients:0,negative_coefficients:0,cancelled_coefficients:0,peak:0,valuation_mismatches:[],exact_integer_det_rechecks:0};
for(let k=0;k<(s===W1?6:12);k++)for(let b=0;b<4;b++)if(b!==w[k]){
 let z=test(w,k,b),Q=lap(w,k,b);if(!z.pos||z.neg)throw Error("unproved determinant positivity "+s+" "+k+" "+b);pos+=z.pos;neg+=z.neg;zero+=z.zero;peak=Math.max(peak,z.peak);marginCount++;
 report.determinants++;report.positive_coefficients+=z.pos;report.cancelled_coefficients+=z.zero;report.peak=Math.max(report.peak,z.peak);
 for(let [check,adjacent,has]of [[z.left_order,w[k-1],k>0],[z.right_order,w[k+1],k<11]])if(has){let expected=b===adjacent?1:0;if(check!==expected){valbad++;report.valuation_mismatches.push([k,b,check,expected]);}if(expected===0)third_party++;else transverse++;}
 for(let seed=0;seed<3;seed++){let t=[-3n];for(let j=0;j<11;j++)t.push(t.at(-1)+BigInt(1+((j+1)*(j+seed+2)+7*seed)%19));let v=t[k],t0=t.filter((_,i)=>i!==k),A=matrix(w,t0); // build actual last comparison directly on twelve coefficient columns
 let q=Array(12).fill(0n);for(let e=0;e<4;e++){let p=v**BigInt(e);if(w[k])q[4*(w[k]-1)+e]=p;if(b)q[4*(b-1)+e]=-p;}
 let exact=bareiss([...A,q]),prod=E=>E.reduce((a,h)=>a*(t[h%16]-t[Math.floor(h/16)]),1n),ev=Q.terms.reduce((a,[sign,E])=>a+BigInt(sign)*prod(E),0n)*prod(Q.common);if(exact!==ev||exact<=0n)throw Error("independent determinant expansion");report.exact_integer_det_rechecks++;detchecks++;}
}
console.log(JSON.stringify(report));}
console.log(JSON.stringify({stage:"all three remaining words; full-axis exact switch proof",margin_determinants:marginCount,positive_coefficients:pos,negative_coefficients:neg,cancelled_coefficients:zero,peak,independent_exact_integer_determinants:detchecks,third_party_endpoint_checks:third_party,transverse_endpoint_checks:transverse,valuation_mismatches:valbad,full_physical_language:525}));
}
