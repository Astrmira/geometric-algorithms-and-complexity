function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const W=[..."01020303214142434"].map(Number),sel=[49,67,33,17,12,47,4,0,18,50,26,8,55,41,34,20,63];let B=1n<<52n,P=rows(W,W.map((_,i)=>B**BigInt(i))),S=sel.map(i=>P[i]);

function decode(v){let p=[];while(v){let k=v%B;if(k>B/2n)k-=B;if(k<-(B/2n))k+=B;p.push(k);v=(v-k)/B;}return p}
function shift(p,base){let v=[];for(let c of p.slice().reverse()){let u=Array(v.length+1).fill(0n);v.forEach((a,i)=>{u[i]+=base*a;u[i+1]+=a});u[0]+=c;v=u}return v}
function sh(p,A,H=1n){return shift(p.map((c,j)=>c*H**BigInt(p.length-1-j)),A)}
function evalp(p,a,b=1n){let v=0n,h=1n;for(let i=p.length-1;i>=0;i--){v=v*a+p[i]*h;h*=b}return v}
function polys(ids,a,b){let M=ids.map(i=>P[i]),det=decode(bareiss(M)),z=evalp(det,a,b)>0n?1n:-1n;
 let xx=Array.from({length:16},(_,j)=>z*bareiss(M.map(row=>row.map((q,h)=>h===j?1n:q))));
 return {D:det.map(v=>z*v),XX:xx.map(decode),G:P.map(row=>decode(row.reduce((s,v,j)=>s+v*xx[j],0n)))}
}

function clean(p){p=p.slice();while(p.length&&!p[0])p.shift();if(!p.length)throw Error("identically zero margin");
 while(evalp(p,1n)===0n){let q=Array(p.length-1).fill(0n),a=0n;for(let i=p.length-1;i>=1;i--){a+=p[i];q[i-1]=a}p=q;}return p;}
function bern(p,a,b,h){let q=sh(p,a,h);return shift(q.map((v,j)=>v*(b-a)**BigInt(j)).reverse(),1n).reverse();}
function verifyRange(G,a,b,h){
 let bad=[],ncoef=0,uni=new Map;for(let [i,p] of G.entries()){let key=p.join(",");if(!uni.has(key)){let f=clean(p),q=bern(f,a,b,h);uni.set(key,q);ncoef+=q.length;}let q=uni.get(key);if(q.some(c=>c<0n)||q[0]<=0n||q.at(-1)<=0n)bad.push(i);}
 return {bad,ncoef,sites:uni.size};
}

function exactdiv(f,g){let a=f.slice(),r=Array(Math.max(0,a.length-g.length+1)).fill(0n);if(!r.length)return null;for(let j=a.length-1;j>=g.length-1;j--){let t=a[j]/g.at(-1),i=j-g.length+1;if(t*g.at(-1)!==a[j])return null;r[i]=t;for(let l=0;l<g.length;l++)a[i+l]-=t*g[l]}return a.some(x=>x)?null:r}

const banks=[[11,10,[4,41,26,18,39,47,28,34,8,67,55,63,17,20,50,12]],[5,4,[41,18,26,20,47,55,50,4,39,8,17,0,12,34,67,63]],[3,2,[41,67,20,12,17,18,8,0,39,50,26,55,33,34,4,63]],[17,10,[49,67,20,8,12,50,4,0,18,26,55,17,33,34,39,63]],[21,10,[50,12,20,67,63,47,4,0,18,49,26,8,17,34,33,55]],[9,4,[49,67,33,17,12,47,4,0,18,50,26,63,55,41,34,20]]],ranges=[[100,113,100],[1130,1485,1000],[148500,165485,100000],[1654850,2056906,1000000],[2056906,2210000,1000000]],critIndex=11;
let checks=0;function ok(v,s){checks++;if(!v)throw Error(s)}
let ps=S.map((_,j)=>decode((j%2?-1n:1n)*bareiss(S.filter((_,i)=>i!==j))));
const crit=ps[critIndex];
function signedShift(p,A,H){return sh(p,A,H).map(c=>c>0n?1:c<0n?-1:0)}
for(let [i,p] of ps.entries()){
 ok(p.every(c=>c>=-20922789888000n&&c<=20922789888000n),"cofactor coefficient bound");let r=signedShift(p,2n,1n).filter(Boolean);
 if([6,7,11].includes(i)){ok(r[0]<0&&r.at(-1)>0&&r.slice(1).filter((v,j)=>v!==r[j]).length===1,"Descartes root");}
 else ok(r.every(a=>a>0),"noncritical cofactor");
 if([6,7].includes(i))ok(evalp(p,9n,4n)>0n,"earlier root positive");
}
ok(evalp(crit,229n,100n)<0n&&evalp(crit,23n,10n)>0n,"critical bracket");
const phi=[null];for(let j=1;j<=10;j++){let q=Array(j+1).fill(0n);q[j]=1n;q[0]=-1n;for(let k=1;k<j;k++)if(j%k===0)q=exactdiv(q,phi[k]);phi.push(q)}
let reduced=crit.slice(139);ok(crit.slice(0,139).every(v=>v===0n),"monomial factor");
for(let [r,count]of [[1,24],[2,10],[3,4],[4,4],[5,3],[9,1],[10,1]])for(let j=0;j<count;j++){reduced=exactdiv(reduced,phi[r]);ok(!!reduced,"cyclotomic division")}
ok(reduced.length===35,"critical residual degree");ok(evalp(reduced,2298803837469n,1000000000000n)<0n&&evalp(reduced,2298803837470n,1000000000000n)>0n,"tight rational root bracket");console.log(JSON.stringify({critical_degree:34,critical_coefficients_ascending:reduced.map(String),isolating_interval:["2298803837469/1000000000000","2298803837470/1000000000000"]}));
let outputs=[];
for(let i=0;i<banks.length;i++){
 let [a,b,I]=banks[i],{D,XX,G}=polys(I,BigInt(a),BigInt(b)),Rtest=BigInt(a),Htest=BigInt(b);
 ok(I.length===16&&new Set(I).size===16,"basis");ok(I.every(j=>G[j]+""===D+""),"active equalities");
 ok(G.flat().every(c=>c>=-355687428096000n&&c<=355687428096000n),"17! encoding bound");
 // Independent Cramer dot-product check at ordinary integer R=2 and R=3.
 for(let r of [2n,3n]){let A=rows(W,W.map((_,s)=>r**BigInt(s))),X=XX.map(p=>evalp(p,r));
  for(let j=0;j<A.length;j++)ok(A[j].reduce((s,v,h)=>s+v*X[h],0n)===evalp(G[j],r),"direct margin readback")}
 if(i<5){let [lo,hi,scale]=ranges[i],v=verifyRange(G,BigInt(lo),BigInt(hi),BigInt(scale));
  ok(!v.bad.length&&v.sites===53,"Bernstein sign");outputs.push({lo:lo+"/"+scale,hi:hi+"/"+scale,distinct_margin_polynomials:v.sites,checked_Bernstein_coefficients:v.ncoef,basis:I});}
 else{
  ok(D+""===crit.map(a=>-a)+"","active margin is minus critical cofactor");
  let count=0,nother=0;for(let j=0;j<68;j++)if(!I.includes(j)){let q=sh(G[j],221n,100n);ok(q.every(v=>v>0n),"inactive margin above 2.21");count+=q.length;nother++}
  ok(nother===52,"fifty-two others");outputs.push({lo:"221/100",hi:"theta (open)",active_margin:"minus critical cofactor",other_strict_margins:nother,positive_shift_coefficients:count,basis:I});
 }
}
for(let o of outputs)console.log(JSON.stringify(o));console.log(JSON.stringify({phase:"strictly feasible exactly for 1 < R < theta",strict_inequalities_per_bank:68,total_assertions:checks}));
