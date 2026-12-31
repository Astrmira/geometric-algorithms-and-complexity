// Seven-letter cubic sampled envelopes. Node 18+, deterministic, no external files.
const seedsArbitrary=[["0102030404325216126535456",[63,82,74,117,20,21,136,30,122,51,38,1,123,37,42,142,132],8,null],["0102030321415154646265356",[131,38,6,19,82,125,7,50,134,26,137,0,119,49,86,73,97,25,147,85,30],8,null],["0102030321415154246465636",[18,86,88,147,61,51,73,125,85,50,6,131,25,142,82,26,119,30,112,49,0,124,37,99,132],8,null],["0102030404321515656263646",[25,30,119,135,131,67,26,110,0,88,37,76,6,79,107,113,91,101,12,68,18],8,null],["0102030324252541616463656",[12,64,63,97,68,131,26,30,76,18,0,6,85,37,88,119,56,141,123,149,50,107,112,109,32],8,null],["0102030321414252546465636",[6,0,131,18,113,49,25,104,100,69,125,94,73,86,124,30,142,119,63,37,147,26,50,74,132],8,null],["0102030324252541616434656",[129,38,149,0,30,123,85,12,6,97,109,50,55,64,143,18,63,88,26,25,68,131,112,107,76],8,null],["0102030324252541616465356",[75,25,18,50,112,131,85,88,7,63,19,64,136,30,109,26,147,68,107,149,97,56,37,119,0],8,null],["0102324205052543161636465",[82,85,93,52,6,61,26,117,125,80,78,18,137,33,113,0,32,142,103,38,76,54,115,143,12],4,[2,4,9,19,18,22,1,12,0,14,10,7,11,21,5,16,15,13,6,20,23,17,8,3]],["0102030324243151536365646",[12,73,6,148,18,0,125,50,119,123,97,30,51,85,143,63,94,26,56,25,131,111,99,75,37],8,null]];
const seedsGeometric=[["01020304043215152626364656",[42,63,39,104,30,51,142,62,1,25,117,125,116,18,38,113,137]],["01020304050543262631364656",[101,30,42,25,38,39,52,70,64,104,18,1,105,136,80,92,81,142,54,113,137]],["01020304043215161626563646",[42,0,51,39,137,6,103,91,30,147,38,154,129,101,12,63,61]],["01020304043252531616364656",[74,51,62,42,38,30,39,136,87,86,1,18,82,148,25,63,93]],["01020304050543262636461656",[101,30,42,25,38,39,52,70,64,104,18,1,105,124,80,92,81,130,54,113,125]],["01020304043215152626535646",[42,38,129,113,1,117,18,154,39,30,51,63,25,116,149,104,62]],["01020304050542161626434656",[113,18,116,74,42,118,155,92,51,64,25,1,76,149,52,54,124]],["01210304050515432626364656",[113,30,42,25,38,39,52,70,64,116,12,1,117,136,92,104,93,142,54,125,137]],["01020303242525431616364656",[113,88,98,32,87,19,149,76,129,64,125,56,68,20,103,63,155,137,130,101,7]],["01020304043215152536364656",[80,51,62,42,38,30,39,136,105,104,1,18,100,148,25,63,111]],["01210304041515432626364656",[155,137,130,116,67,43,19,63,7,64,113,76,13,148,104,88,86]],["01020304043252531616365456",[63,51,38,93,30,142,39,148,74,1,18,87,86,25,42,82,62]],["01020304050543216162636465",[119,30,42,25,38,39,52,70,64,122,18,1,123,142,80,98,81,148,54,131,143]],["01020303214151542436364656",[98,73,137,148,50,70,155,117,32,7,61,49,94,129,130,82,69,125,20,92,105]],["01020303214151542626364656",[61,104,32,7,82,70,94,137,20,148,125,69,130,129,50,155,49,113,73,92,116]],["01020303214151542626434656",[113,7,50,149,32,129,20,135,155,70,118,104,82,61,124,94,69,92,49,73,116]],["01020303214151542626463656",[147,73,20,61,70,113,69,118,92,104,94,155,82,32,7,129,50,49,116,137,123]],["01020304043215152536365456",[63,51,38,111,30,142,39,148,80,1,18,105,104,25,42,100,62]],["01020304043215152626365646",[51,148,30,4,18,125,116,42,38,117,131,39,104,63,154,1,137,62,25,113,80]],["01020304043215152626563646",[42,1,51,39,137,18,116,104,30,147,38,154,129,113,25,63,62]],["01020304043215161626535646",[42,38,129,101,0,105,6,154,39,30,51,63,12,103,149,91,61]],["01020304043215161652535456",[38,88,101,61,30,51,148,6,111,42,141,0,91,103,12,79,113,130,39,63,5]],["01020304043252161626535456",[42,104,154,0,103,12,69,113,6,140,51,27,91,18,25,101,79]],["01020304050532161626365456",[54,1,39,92,113,117,64,42,38,18,76,116,30,142,52,74,123,25,137,154,119]],["01020304050543161636424656",[54,124,155,18,52,75,2,118,117,42,64,134,149,129,1,25,51,93,76,113,30]],["01020304050543216162364656",[52,75,26,25,130,54,98,42,64,30,51,1,18,129,122,155,137,76,119,80,148]],["01020304050543216162634656",[98,123,81,25,131,39,119,38,64,122,18,1,135,54,30,70,52,142,42,136,80]],["01020304050543216162636456",[119,80,30,25,39,42,52,70,64,122,18,1,123,142,38,98,81,154,54,131,143]],["01020303214142525436364656",[55,32,117,155,94,137,86,81,82,19,129,125,73,20,69,106,105,130,50,61,149]],["01020303214151525436364656",[129,50,86,73,94,32,61,7,20,106,69,49,105,82,130,117,137,125,155,70,149]],["01020304050543161636462656",[18,1,25,52,117,155,128,42,118,113,76,75,146,51,54,137,30,93,64,26,122]],["01023204050542161626434656",[113,1,32,149,26,129,20,135,155,52,118,92,64,42,124,76,51,74,30,54,116]],["01020304043215161626535456",[113,143,42,154,33,32,149,130,95,63,51,125,117,62,38,81,1,18,106,116,17]],["01020304043252531616365646",[30,143,103,26,0,94,142,74,70,82,113,137,115,18,68,91,51,6,39,42,57,25,12,117,124]],["01213104050515432626364656",[54,39,66,135,117,76,92,116,113,104,125,7,38,6,19,93,13,32,42,64,63,142,67,25,4]]];
const W25="0102324205052543161636465",I25=[54,52,103,64,93,143,26,42,32,129,33,13,98,12,125,6,137,142,38,82,0,80,101,113],W27="010203040505432161626364656",X27=["-5112900","54971552","-48293856","3548104","-555454242","401607747","-85503420","4639803","-2002702980","923327216","-134120568","5953552","-4345420812","1581237961","-187975842","7267301","-6841656900","2206942400","-235918800","8359000","-37980633600","6946188352","-464377056","11907104"].map(BigInt);
const wMid="01020303214151525436364656",iMid=[137,25,69,38,125,85,0,49,117,26,155,30,50,149,94,61,129,106,105,18,6,130,86,70],no27=[119,30,42,25,38,39,52,70,64,122,18,1,123,142,80,98,81,148,54,131,143];
let longWords=[];
{
function run(n,minL){let N=n*(n-1)/2,edges=Array.from({length:n},()=>[]),M=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){edges[a].push([M,1]);edges[b].push([M,2]);M++}let hist=[],last=new Int8Array(N),len=new Int8Array(N),entries=new Int8Array(n*(n-1)),sides=new Int8Array(n*(n-1));for(let i=0;i<n;i++)for(let j=0;j<n-1;j++){entries[i*(n-1)+j]=edges[i][j][0];sides[i*(n-1)+j]=edges[i][j][1];}
let W=new Uint8Array(100),save=new Uint8Array(100*n),old=new Uint8Array(100*n),calls=0,candidates=[],all=0;
function dfs(k,L){calls++;if(k===n){all++;hist[L]=(hist[L]||0)+1;if(L>=minL){let s="";for(let i=0;i<L;i++)s+=W[i];candidates.push(s)}}for(let x=0;x<k+(k<n);x++){if(L&&W[L-1]===x)continue;let pos=L*n,ok=true,from=x*(n-1),end=from+n-1;for(let j=from;j<end;j++){let e=entries[j],s=sides[j];if(last[e]!==s){if(len[e]===4){ok=false;break}save[pos]=e;old[pos++]=last[e];last[e]=s;len[e]++;}}if(ok){W[L]=x;dfs(Math.max(k,x+1),L+1)}while(pos>L*n){let e=save[--pos];last[e]=old[pos];len[e]--;}}}dfs(0,0);return {hist,calls,all,candidates};}
function inventoryAuto(n){let K=BigInt(n*(n-1)),unit=1n<<K,B=unit-1n,stage=3n*K,first=Array(n).fill(0n),second=Array(n).fill(0n),bit=1n;for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(b!==a){first[a]|=bit;second[b]|=bit;bit<<=1n;}let init=7n<<stage,now=new Map([[init,1]]),hist=[],seen=0,peak=0;for(let L=0;now.size;L++){peak=Math.max(peak,now.size);let next=new Map;for(let [t,mul] of now){seen++;let slot=t>>stage,last=Number(slot&7n),k=Number(slot>>3n),z0=t&B,z1=(t>>K)&B,z2=(t>>(2n*K))&B;if(k===n)hist[L]=(hist[L]||0)+mul;for(let x=0;x<k+(k<n);x++)if(x!==last){let delta=(first[x]&~z0)|(second[x]&z0);if(z2&delta)continue;let carry=delta&z0,c2=carry&z1,u=z0^delta,v=z1^carry,h=z2^c2;let nn=u|(v<<K)|(h<<(2n*K))|(BigInt(8*Math.max(k,x+1)+x)<<stage);next.set(nn,(next.get(nn)||0)+mul);}}now=next;}return {hist,seen,peak};}
let c=run(7,25),d=inventoryAuto(7);if(c.hist.join(",")!==d.hist.join(",")||c.all!==58628671||c.candidates.length!==3887||c.candidates.filter(w=>w.length===27).join("")!==W27)throw Error("inventory");
longWords=c.candidates;
console.log(JSON.stringify({stage:"two independent complete DS3 inventories",effective_labels:7,all_words:c.all,DFS_prefixes:c.calls,ordered_automata_DP_states:d.seen,largest_DP_level:d.peak,lengths_25_26_27:c.hist.slice(25),unique_27:W27}));
}
{
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const prime=1000003n,mod=x=>(x%prime+prime)%prime;
function inv(a){let s=1n,e=prime-2n;while(e){if(e&1n)s=mod(s*a);a=mod(a*a);e>>=1n}return s}
function piv(S){let A=S.map(row=>row.map(mod)),cols=[];for(let j=0;j<A[0].length&&cols.length<A.length;j++){
 let u=cols.length,k=u;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[u]]=[A[u],A[k]];let iq=inv(A[u][j]);for(let i=u+1;i<A.length;i++){let s=mod(A[i][j]*iq);for(let h=j;h<A[i].length;h++)A[i][h]=mod(A[i][h]-s*A[u][h]);}cols.push(j)
}return cols}

function adj(M){let n=M.length,A=M.map((row,i)=>row.concat(Array.from({length:n},(_,j)=>i===j?1n:0n))),D=1n;for(let k=0;k<n;k++){let t=k;while(t<n&&!A[t][k])t++;if(t===n)throw Error("singular");[A[t],A[k]]=[A[k],A[t]];
let p=A[k][k];for(let i=0;i<n;i++)if(i!==k){let z=A[i][k];for(let j=0;j<2*n;j++)if(j!==k)A[i][j]=(p*A[i][j]-z*A[k][j])/D;A[i][k]=0n;}D=p;}let sig=D<0n?-1n:1n;return [D*sig,A.map(row=>row.slice(n).map(v=>v*sig))];}

function fastNeg(W,I,T){let A=rows(W,T),S=I.map(i=>A[i]),cs=piv(S);if(cs.length!==I.length-1)return false;let H=S.map(row=>cs.map(k=>row[k])),r=cs.length;let D,Z;try{[D,Z]=adj(H.slice(1))}catch{return false}let y=[D,...Array.from({length:r},(_,j)=>-H[0].reduce((s,z,k)=>s+z*Z[k][j],0n))];if(y.some(v=>v<=0n))return false;return S[0].every((v,j)=>y.reduce((s,z,i)=>s+z*S[i][j],0n)===0n);}

function causalFit(target,pattern){let W=[...target].map(Number),P=[...pattern].map(Number),M=Array(7).fill(-1),inv=Array(7).fill(-1),U=[];function go(k,i){if(k===P.length)return U.slice();let a=P[k],b=M[a];for(let j=i;j<=W.length-(P.length-k);j++){let x=W[j];if(x!==b&&(b!==-1||inv[x]!==-1))continue;let fresh=b===-1;if(fresh){M[a]=x;inv[x]=a}U.push(j);let q=go(k+1,j+1);if(q)return q;U.pop();if(fresh){M[a]=-1;inv[x]=-1}}return null}return go(0,0);}
function partial(s,I,n){let U=[...new Set(I.map(j=>Math.floor(j/(n-1))))].sort((a,b)=>a-b),P=U.map(i=>s[i]).join("");return [P,U];}
let patterns=[];for(let [s,I,R,ex] of seedsArbitrary){let W=[...s].map(Number),T=W.map((_,i)=>BigInt(R)**BigInt(i));if(ex){T=[0n];for(let e of ex)T.push(T.at(-1)+BigInt(R)**BigInt(e));}
 if(!fastNeg(W,I,T))throw Error("nonpositive numerical Farkas");let [p]=partial(s,I,7);patterns.push([p,[...p].reverse().join(""),!!ex]);}
let missing=[],covered=0,firstHitCounts=Array(patterns.length).fill(0);for(let w of longWords){let f=patterns.filter(([p,q])=>causalFit(w,p)||causalFit(w,q));if(!f.length)throw Error("uncovered arbitrary-clock word "+w);firstHitCounts[patterns.indexOf(f[0])]++;covered++;if(!f.some(z=>!z[2]))missing.push(w);}
if(missing.length!==2||!missing.includes(W25))throw Error("unexpected irreducibles");
console.log(JSON.stringify({stage:"arbitrary increasing schedules, strict one-sample universality",checked_positive_circuits:seedsArbitrary.length,all_long_words_excluded:covered,first_hit_counts:firstHitCounts,exceptions_needing_irregular_circuit:missing,irregular_gaps_base:4,sharp_capacity:24}));
}
{
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const prime=1000003n,mod=x=>(x%prime+prime)%prime;
function inv(a){let s=1n,e=prime-2n;while(e){if(e&1n)s=mod(s*a);a=mod(a*a);e>>=1n}return s}
function piv(S){let A=S.map(row=>row.map(mod)),cols=[];for(let j=0;j<A[0].length&&cols.length<A.length;j++){
 let u=cols.length,k=u;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[k],A[u]]=[A[u],A[k]];let iq=inv(A[u][j]);for(let i=u+1;i<A.length;i++){let s=mod(A[i][j]*iq);for(let h=j;h<A[i].length;h++)A[i][h]=mod(A[i][h]-s*A[u][h]);}cols.push(j)
}return cols}
function certify(word,sel,R=8n){let w=[...word].map(Number),T=w.map((_,s)=>R**BigInt(s)),A=rows(w,T),S=sel.map(i=>A[i]),cols=piv(S);
 if(cols.length!==S.length-1)throw Error("control prime cannot identify circuit");
 let M=S.map(r=>cols.map(i=>r[i])),y=M.map((_,i)=>(i%2?-1n:1n)*bareiss(M.filter((_,j)=>i!==j)));
 if(y[0]<0n)y=y.map(v=>-v);
 if(!y.every(q=>q>0n))throw Error("not positive");
 for(let j=0;j<A[0].length;j++)if(y.reduce((s,x,i)=>s+x*S[i][j],0n)!==0n)throw Error("not actual dual");
 return {size:S.length,cols};
}

function balanced(v,B){let p=[];while(v){let r=v%B;if(r>B/2n)r-=B;if(r<-(B/2n))r+=B;p.push(r);v=(v-r)/B}return p}
function ev(p,x){return p.reduceRight((s,v)=>s*x+v,0n)}
function cut(p){let a=p.slice();while(a.length&&!a[0])a.shift();if(!a.length)throw Error("zero");
 while(ev(a,1n)===0n){let v=0n,q=Array(a.length-1);for(let i=a.length-1;i>=1;i--){v+=a[i];q[i-1]=v}a=q}return a}
function shifted(p,x){let a=[];for(let z of p.slice().reverse()){let b=Array(a.length+1).fill(0n);for(let i=0;i<a.length;i++){b[i]+=x*a[i];b[i+1]+=a[i]}b[0]+=z;a=b}return a}
function sym(word,sel,lower){
 let w=[...word].map(Number),s=sel.length,tick8=rows(w,w.map((_,h)=>8n**BigInt(h))),S8=sel.map(i=>tick8[i]),cols=piv(S8);if(cols.length!==s-1)throw Error("wrong support");
 let B=1n<<92n,ms=rows(w,w.map((_,h)=>B**BigInt(h))),A=sel.map(i=>ms[i]),M=A.map(r=>cols.map(k=>r[k]));
 let yc=M.map((_,j)=>(j%2?-1n:1n)*bareiss(M.filter((_,i)=>i!==j))),ps=yc.map(v=>balanced(v,B)),dir=ev(ps[0],BigInt(lower))>0n?1n:-1n;
 for(let j=0;j<24;j++)if(yc.reduce((a,b,i)=>a+b*A[i][j],0n)!==0n)throw Error("not identically zero");
 let fail=[],checks=0,deg=0;for(let j=0;j<s;j++){let p=ps[j].map(v=>v*dir),g=cut(p),t=shifted(g,BigInt(lower));if(t.some(q=>q<0n)||t[0]<=0n)fail.push([j,t[0]>0n,t.at(-1)>0n]);checks+=t.length;deg=Math.max(deg,p.length-1)}
 return {fail,checks,deg};
}

function orbits(S){let map=new Map;for(let [s,I] of S){let U=[...new Set(I.map(j=>Math.floor(j/6)))].sort((a,b)=>a-b),u0=U[0],P=U.map(i=>i-u0),labels=new Map;let word=U.map(i=>{let a=s[i];if(!labels.has(a))labels.set(a,labels.size);return labels.get(a)}).join("");let key=P.join(",")+":"+word;if(!map.has(key))map.set(key,[s,I,U,P,word]);}return [...map.values()];}
function transfer(target,O){let n=target.length;for(let [s,I,U,P,w] of O)for(let j0=0;j0+P.at(-1)<n;j0++){let pi=new Map,inv=new Map,ok=true;for(let k=0;k<U.length;k++){let a=+s[U[k]],b=+target[j0+P[k]];if((pi.has(a)&&pi.get(a)!==b)||(inv.has(b)&&inv.get(b)!==a)){ok=false;break}pi.set(a,b);inv.set(b,a);}if(!ok)continue;let ff=[0,1,2,3,4,5,6].filter(a=>!inv.has(a));for(let a=0;a<7;a++)if(!pi.has(a))pi.set(a,ff.shift());let J=I.map(id=>{let i=Math.floor(id/6),a=+s[i],rb=id%6,b=rb+(rb>=a?1:0),x=pi.get(a),y=pi.get(b);return 6*(j0+i-U[0])+y-(y>x?1:0)});return J;}return null;}
function rev([s,I]){return [[...s].reverse().join(""),I.map(j=>6*(s.length-1-Math.floor(j/6))+j%6)];}
let check=0,deg=0;for(let [s,I] of seedsGeometric){certify(s,I,3n);let t=sym(s,I,3);if(t.fail.length)throw Error("large-R symbolic obstruction: "+s);check+=t.checks;deg=Math.max(deg,t.deg);}
let O=orbits([...seedsGeometric,...seedsGeometric.map(rev)]),words=longWords.filter(s=>s.length>=26);
for(let w of words)if(!transfer(w,O))throw Error("no geometric word embedding: "+w);
console.log(JSON.stringify({stage:"all real R >= 3",long_words_excluded:words.length,positive_circuit_templates:seedsGeometric.length,highest_raw_cofactor_degree:deg,nonnegative_shifted_cofactor_coefficients:check,seven_letter_upper_bound:25}));
certify(W27,no27,2n);let drop=sym(W27,no27,2);if(drop.fail.length)throw Error('longest-word upper');console.log(JSON.stringify({stage:'unique 27-word impossible for all R >= 2',cofactor_support:no27.length,nonnegative_shifted_coefficients:drop.checks}));
}
{
function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const W=[..."0102324205052543161636465"].map(Number),B=1n<<92n,P=rows(W,W.map((_,i)=>B**BigInt(i)));

function decode(v){let p=[];while(v){let k=v%B;if(k>B/2n)k-=B;if(k<-(B/2n))k+=B;p.push(k);v=(v-k)/B;}return p}
function shift(p,base){let v=[];for(let c of p.slice().reverse()){let u=Array(v.length+1).fill(0n);v.forEach((a,i)=>{u[i]+=base*a;u[i+1]+=a});u[0]+=c;v=u}return v}
function sh(p,A,H=1n){return shift(p.map((c,j)=>c*H**BigInt(p.length-1-j)),A)}
function evalp(p,a,b=1n){let v=0n,h=1n;for(let i=p.length-1;i>=0;i--){v=v*a+p[i]*h;h*=b}return v}
function polys(ids,a,b){let M=ids.map(i=>P[i]),det=decode(bareiss(M)),z=evalp(det,a,b)>0n?1n:-1n;
 let xx=Array.from({length:24},(_,j)=>z*bareiss(M.map(row=>row.map((q,h)=>h===j?1n:q))));
 return {D:det.map(v=>z*v),XX:xx.map(decode),G:P.map(row=>decode(row.reduce((s,v,j)=>s+v*xx[j],0n)))}
}


function clean(p){p=p.slice();while(p.length&&!p[0])p.shift();if(!p.length)throw Error("identically zero margin");
 while(evalp(p,1n)===0n){let q=Array(p.length-1).fill(0n),a=0n;for(let i=p.length-1;i>=1;i--){a+=p[i];q[i-1]=a}p=q;}return p;}
function bern(p,a,b,h){let q=sh(p,a,h);return shift(q.map((v,j)=>v*(b-a)**BigInt(j)).reverse(),1n).reverse();}
function verifyRange(G,a,b,h){
 let bad=[],ncoef=0,uni=new Map;for(let [i,p] of G.entries()){let key=p.join(",");if(!uni.has(key)){let f=clean(p),q=bern(f,a,b,h);uni.set(key,q);ncoef+=q.length;}let q=uni.get(key);if(q.some(c=>c<0n)||q[0]<=0n||q.at(-1)<=0n)bad.push(i);}
 return {bad,ncoef,sites:uni.size};
}

let P25=polys(I25,8n,1n),ct=0,deg=0;for(let p of P25.G){let q=sh(clean(p),3n,2n);if(q.some(t=>t<0n)||q[0]<=0n)throw Error("25-run actual cubic margin");ct+=q.length;deg=Math.max(deg,p.length-1);}
console.log(JSON.stringify({stage:"actual joint 25-run bank for every real R >= 3/2",word:W25,strict_comparisons:P25.G.length,raw_max_degree:deg,nonnegative_shifted_coefficients:ct,full_max_R_ge_3:25}));
}
{
function sevenSmall(word,xx,num,den){let W=[...word].map(Number),N=26,m=13,p=BigInt(num),q=BigInt(den),Q=p**13n,G=q**13n;let tested=0,fail=[];
for(let i=0;i<27;i++){let H=p**BigInt(i),J=q**BigInt(i),A=26n*Q*(H-J)*G,B=(Q-G)*(H*G+Q*J); // U_i=A/B
 let a=BigInt(i)*B,b=A;if(a>b)[a,b]=[b,a];for(let v=0;v<7;v++)if(v!==W[i]){let f=xx.slice(W[i]*4,W[i]*4+4).map((u,j)=>u-xx[4*v+j]);let [u,r,t,l]=f;
 let T=[
 u*B**3n+r*a*B**2n+t*a*a*B+l*a**3n,
 3n*u*B**3n+r*(2n*a+b)*B**2n+t*(a*a+2n*a*b)*B+3n*l*a*a*b,
 3n*u*B**3n+r*(a+2n*b)*B**2n+t*(b*b+2n*a*b)*B+3n*l*a*b*b,
 u*B**3n+r*b*B**2n+t*b*b*B+l*b**3n];
 if(T.some(y=>y<=0n))fail.push([i,v]);tested+=4;}}return {tested,fail};}
let z=sevenSmall(W27,[0n,0n,0n,0n,...X27],26,25);if(z.fail.length)throw Error("small-ratio projective bank");
console.log(JSON.stringify({stage:"actual joint 27-run bank for every 1<R<=26/25",word:W27,strict_comparisons:z.tested/4,positive_cubic_Bernstein_coefficients:z.tested,full_max:27,independent_integer_coefficients:X27.length}));
}

{
function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const W=[..."01020303214151525436364656"].map(Number),B=1n<<92n,P=rows(W,W.map((_,i)=>B**BigInt(i)));

function decode(v){let p=[];while(v){let k=v%B;if(k>B/2n)k-=B;if(k<-(B/2n))k+=B;p.push(k);v=(v-k)/B;}return p}
function shift(p,base){let v=[];for(let c of p.slice().reverse()){let u=Array(v.length+1).fill(0n);v.forEach((a,i)=>{u[i]+=base*a;u[i+1]+=a});u[0]+=c;v=u}return v}
function sh(p,A,H=1n){return shift(p.map((c,j)=>c*H**BigInt(p.length-1-j)),A)}
function evalp(p,a,b=1n){let v=0n,h=1n;for(let i=p.length-1;i>=0;i--){v=v*a+p[i]*h;h*=b}return v}
function polys(ids,a,b){let M=ids.map(i=>P[i]),det=decode(bareiss(M)),z=evalp(det,a,b)>0n?1n:-1n;
 let xx=Array.from({length:24},(_,j)=>z*bareiss(M.map(row=>row.map((q,h)=>h===j?1n:q))));
 return {D:det.map(v=>z*v),XX:xx.map(decode),G:P.map(row=>decode(row.reduce((s,v,j)=>s+v*xx[j],0n)))}
}


function clean(p){p=p.slice();while(p.length&&!p[0])p.shift();if(!p.length)throw Error("identically zero margin");
 while(evalp(p,1n)===0n){let q=Array(p.length-1).fill(0n),a=0n;for(let i=p.length-1;i>=1;i--){a+=p[i];q[i-1]=a}p=q;}return p;}
function bern(p,a,b,h){let q=sh(p,a,h);return shift(q.map((v,j)=>v*(b-a)**BigInt(j)).reverse(),1n).reverse();}
function verifyRange(G,a,b,h){
 let bad=[],ncoef=0,uni=new Map;for(let [i,p] of G.entries()){let key=p.join(",");if(!uni.has(key)){let f=clean(p),q=bern(f,a,b,h);uni.set(key,q);ncoef+=q.length;}let q=uni.get(key);if(q.some(c=>c<0n)||q[0]<=0n||q.at(-1)<=0n)bad.push(i);}
 return {bad,ncoef,sites:uni.size};
}

let g=polys(iMid,2n,1n),out=verifyRange(g.G,2000n,2001n,1000n);if(out.bad.length)throw Error("middle 26-run margins");console.log(JSON.stringify({stage:"2 <= R <= 2001/1000, actual joint bank",word:wMid,strict_comparisons:g.G.length,distinct_margin_polynomials:out.sites,nonnegative_Bernstein_coefficients:out.ncoef,exact_max:26}));
}
