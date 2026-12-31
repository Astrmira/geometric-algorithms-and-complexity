// Exact rational arbitrary bad-query coverage, midpoint graph and weighted LP dual controls.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let assertion=0;function ck(x,m){assertion++;if(!x)throw Error(m);}
let seed=19408561;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const I={banks:0,badRows:0,distinctTraces:0,repeatedLabels:0,pairRows:0,closePairs:0,closeDistinctLabels:0,closeOneWay:0,closeBothWays:0,farPairs:0,dualRows:0,weightedFarEdges:0,weightedGraphChecks:0,smallLPs:0,basisRows:0,integerCovers:0,actualCycle:0,cubeCodeChecks:0};
const sum=a=>a.reduce(add,Z),neg=a=>q(-a[0],a[1]),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm=a=>dot(a,a),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),diff=(a,b)=>a.map((x,i)=>sub(x,b[i]));
function unit(t){let a=norm(t),den=add(O,a);return [...t.map(x=>div(mul(q(2),x),den)),div(sub(O,a),den)];}
function vec(t){return t.map(x=>q(x));}
function randT(d,b){return Array.from({length:d-1},()=>q(rnd(2*b+1)-b,100));}
function mask(n){return (1<<n)-1}
function pop(x){let c=0;while(x){x&=x-1;c++;}return c;}
function clique(adj){let n=adj.length,m=0;function f(a,k){if(k+pop(a)<=m)return;if(!a){m=Math.max(m,k);return;}while(a){if(k+pop(a)<=m)return;let bit=a&-a,i=31-Math.clz32(bit);a^=bit;f(a&adj[i],k+1);}}f(mask(n),0);return m;}
function exactInteger(sets,n){let best=n;for(let a=0;a<=mask(n);a++)if(pop(a)<best&&sets.every(s=>s&a))best=pop(a);return best;}
// Exact rational vertex enumeration for small duals, separate from the random feasible vectors below.
function solve(mat){let n=mat.length;let a=mat.map(r=>r.slice());for(let i=0;i<n;i++){let z=a.findIndex((r,j)=>j>=i&&cmp(r[i],Z)!==0);if(z<0)return null;[a[i],a[z]]=[a[z],a[i]];let c=a[i][i];a[i]=a[i].map(x=>div(x,c));for(let j=0;j<n;j++)if(j!==i){let u=a[j][i];if(cmp(u,Z)!==0)a[j]=a[j].map((x,k)=>sub(x,mul(u,a[i][k])));}}return a.map(r=>r[n]);}
function dualOpt(sets,n){let m=sets.length,rows=Array.from({length:n},(_,j)=>[...sets.map(s=>q((s>>j)&1)),O]);
 for(let i=0;i<m;i++)rows.push([...Array.from({length:m},(_,j)=>q(i===j?1:0)),Z]);let opt=Z;
 function rec(k,chosen){if(chosen.length===m){I.basisRows++;let y=solve(chosen.map(i=>rows[i]));if(!y||y.some(x=>cmp(x,Z)<0))return;for(let j=0;j<n;j++)if(cmp(sum(y.map((x,i)=>sets[i]>>j&1?x:Z)),O)>0)return;let t=sum(y);if(cmp(t,opt)>0)opt=t;return;}for(let i=k;i<=rows.length-m+chosen.length;i++)rec(i+1,[...chosen,i]);}rec(0,[]);return opt;}
function dualCheck(rows,N,adj,P,wgt){let m=rows.length,ys=wgt,cs=Array.from({length:N},(_,j)=>sum(ys.map((x,i)=>rows[i].cap>>j&1?x:Z))),mx=cs.reduce((x,y)=>cmp(x,y)>0?x:y,Z);if(cmp(mx,O)>0)ys=ys.map(x=>div(x,mx));let T=sum(ys),Y2=sum(ys.map(sq));
 for(let j=0;j<N;j++)ck(cmp(sum(ys.map((x,i)=>rows[i].cap>>j&1?x:Z)),O)<=0,"dual feasibility");
 let W=Z,K=Z,E=Z;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){let z=mul(ys[i],ys[j]);if(rows[i].cap>>rows[j].ix&1)W=add(W,z);if(adj[i]>>j&1){E=add(E,z);I.weightedFarEdges++;}else K=add(K,z);}
 ck(cmp(add(K,E),sq(T))===0,"ordered edge partition");ck(cmp(mul(q(P),K),sq(T))>=0,"weighted graph extremality");ck(cmp(mul(q(2),W),add(K,Y2))>=0,"oriented coverage plus diagonal");ck(cmp(W,T)<=0,"dual budget per target");ck(cmp(T,q(2*P))<=0,"fractional bound");I.dualRows++;I.weightedGraphChecks+=5;
}
function checkBank(d,l,typ,b){let k=div(O,l),delta=sub(O,sq(k)),rho=div(add(O,k),q(2));let N=6+(b%6),W=[],R=[],S=[],par=[];for(let i=0;i<N;i++){
 let t=randT(d,typ===0?10:typ===1?45:180);if(typ===3&&i%2)t=t.map(x=>mul(x,q(4)));
 let r=unit(t),s=q(100*(50+rnd(101))+i,10000);R.push(r);S.push(s);W.push(scale(r,s));par.push(t);ck(cmp(norm(r),O)===0,"rational unit target");}
 ck(W.every((w,i)=>W.every((v,j)=>i===j||cmp(norm(diff(w,v)),Z)>0)),"distinct actual stock");
 let rows=[];
 for(let j=0;j<N+5;j++){let ix=j%N,r=R[ix],s=S[ix],u,c;
  for(let a=0;a<=14;a++){u=a===14?r:unit(plus(par[ix],randT(d,Math.max(1,Math.floor(80/(1+a))))));c=dot(u,r);if(cmp(c,Z)>0&&cmp(sq(c),delta)>0)break;}
  ck(cmp(norm(u),O)===0 && cmp(c,Z)>0&&cmp(sq(c),delta)>0,"real direction through bad disk");
  let sc=mul(s,c),lo=div(sc,q(2)),hi=sc;
  // Isolate the upper admissible half-threshold in h-space, then take actual interior.
  const bad=h=>cmp(add(sub(mul(delta,sq(s)),mul(q(4),mul(h,sc))),mul(q(4),sq(h))),Z)<0;
  ck(bad(lo)&&!bad(hi),"exact bad-root bracket");
  for(let m=0;m<10;m++){let t=div(add(lo,hi),q(2));if(bad(t))lo=t;else hi=t;}
  let h=(j%3===0)?lo:add(div(sc,q(2)),mul(sub(lo,div(sc,q(2))),q(25+rnd(76),100)));
  ck(bad(h)&&cmp(h,Z)>0,"actual open bad query");let query=scale(u,div(O,mul(q(2),h))),p=scale(r,div(O,s));
  ck(cmp(norm(query),mul(sq(l),norm(diff(query,p))))>0,"independent actual Apollonius violation");
  let cap=0;for(let i=0;i<N;i++){let imp=cmp(norm(query),norm(diff(query,scale(R[i],div(O,S[i])))))>0;if(imp)cap|=1<<i;ck(imp===(cmp(dot(u,W[i]),h)>0),"independent Euclidean cap test");}
  ck((cap>>ix&1)!==0,"self accept");rows.push({ix,cap,M:plus(r,u)});I.badRows++;
 }
 I.distinctTraces+=new Set(rows.map(x=>x.cap)).size;I.repeatedLabels+=rows.length-new Set(rows.map(x=>x.ix)).size;
 let m=rows.length,adj=Array.from({length:m},()=>0);
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
  let a=rows[i],b=rows[j],x=dot(a.M,b.M),close=cmp(x,Z)>=0&&cmp(sq(x),mul(sq(rho),mul(norm(a.M),norm(b.M))))>=0,ab=!!(a.cap>>b.ix&1),ba=!!(b.cap>>a.ix&1);
  I.pairRows++;if(close){I.closePairs++;ck(ab||ba,"actual close arbitrary row pair has directed cross");if(a.ix!==b.ix)I.closeDistinctLabels++;if(ab&&ba)I.closeBothWays++;else I.closeOneWay++;}else{adj[i]|=1<<j;adj[j]|=1<<i;I.farPairs++;}
 }
 let P=clique(adj);ck(P>=1&&P<=m,"finite far clique");for(let i=0;i<8;i++)dualCheck(rows,N,adj,P,rows.map(()=>q(i===0?1:rnd(20),i===0?1:10)));
 let sets=rows.map(x=>x.cap),optI=exactInteger(sets,N);ck(optI>=1&&optI<=N,"integer actual-row optimum");I.integerCovers++;
 if(b===0&&typ===0){let small=rows.slice(0,5),adj2=adj.slice(0,5).map(x=>x&31),P2=clique(adj2),sets2=small.map(x=>x.cap),opt=dualOpt(sets2,N),J=exactInteger(sets2,N);ck(cmp(opt,q(2*P2))<=0&&cmp(opt,q(J))<=0&&cmp(opt,O)>=0,"exact vertex LP bound");I.smallLPs++;}
 I.banks++;
}
for(let d of [2,3,4,6,9])for(let l of [q(1001,1000),q(21,20),q(6,5),q(2),q(20)])for(let typ=0;typ<4;typ++)for(let b=0;b<8;b++)checkBank(d,l,typ,b);
// Actual previous collective three-cycle: verify direct original Euclidean inequalities, exact three singleton guards and three target pair caps.
for(let Eps of [q(1,20),q(1,31),q(1,100)]){
 let E=sq(Eps),lam=add(O,div(E,q(2))),x=[[q(7,20),Z],[q(-7,40),q(303,1000)],[q(-7,40),q(-303,1000)]],
 a=q(13,50),b=q(39,100),t=x.map(v=>scale([sub(mul(q(3,5),v[0]),mul(q(4,5),v[1])),add(mul(q(4,5),v[0]),mul(q(3,5),v[1]))],q(11,7))),
 W=[...x.map(v=>[...scale(v,Eps),O]),...x.map(v=>[...scale(v,mul(q(2),Eps)),sub(O,mul(b,E))])],P=W.map(w=>scale(w,div(O,norm(w)))),sets=[];
 for(let j=0;j<6;j++){let v=[...scale(j<3?t[j]:scale(x[j-3],q(10)),Eps),O],h=sub(dot(v,W[j]),mul(a,E)),Q=scale(v,div(O,mul(q(2),h))),cap=0;
 ck(cmp(norm(Q),mul(sq(lam),norm(diff(Q,P[j]))))>0,"cycle query physically bad");
 for(let i=0;i<6;i++)if(cmp(norm(Q),norm(diff(Q,P[i])))>0)cap|=1<<i;
 ck(cap===(j<3?((1<<j)|(1<<((j+1)%3))):1<<j),"actual cycle pair/guard cap");sets.push(cap);}
 ck(exactInteger(sets,6)===5,"collective actual-row integer optimum");ck(cmp(dualOpt(sets,6),q(9,2))===0,"collective actual-row exact fractional 4.5");I.actualCycle++;
}
// Check strict >60° Hamming greedy step on small dimensions: every selected word differs by >d/4.
for(let d=1;d<=14;d++){let code=[],covered=new Uint8Array(1<<d),V=0;for(let x=0;x<1<<d;x++)if(pop(x)<=d/4)V++;
 for(let x=0;x<1<<d;x++)if(!covered[x]){for(let y of code)ck(4*pop(x^y)>d,"strict 60° code");code.push(x);for(let m=0;m<1<<d;m++)if(4*pop(m)<=d)covered[x^m]=1;}
 ck(code.length*V>=1<<d&&covered.every(x=>x),"packing greedy volume bound");I.cubeCodeChecks++;}
console.log(JSON.stringify({I,assertions:assertion},null,2));