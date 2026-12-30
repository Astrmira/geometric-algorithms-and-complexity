
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0;
function sharpChain(m,g=Math.floor(Math.sqrt(m))){let A=m-3*g-1;assert(A>=g,'too few active');let parts=[],lo=1;for(let j=0;j<g;j++){let L=Math.floor(A/g)+(j<A%g?1:0);parts.push(Array.from({length:L},(_,i)=>lo+i));lo+=L+3;}assert(parts.at(-1).at(-1)===m-4,'reserve');let rows=[],R=0;for(let phase=0;phase<4;phase++){let chains=parts.map(P=>P.filter((_,i)=>i%4===phase)),L=Math.max(...chains.map(C=>C.length));for(let z=0;z<L-1;z++){if(rows.length)rows.push([]);for(let C of chains){let i=C.length-1-z;if(i>=1){rows.push([C[i-1],C[i]]);R++;}}}}
assert(rows.length<=m-1,'row count');let S=[];for(let r=0;r<rows.length;r++){let row=rows[r];if(row.length){assert(row.length===2&&row[1]-row[0]===4&&row[0]>=1&&row[1]<=m-4,'row');if(r&&rows[r-1].length)assert(row[0]-rows[r-1][1]>=4,'row ascent');for(let j of row)S.push(r*m+j);}}
let cols=Array.from({length:m},()=>[]);for(let a of S)cols[a%m].push(Math.floor(a/m));for(let j=0;j<m;j++){let Rs=cols[j];assert(Rs.length<=2,'repeat');if(Rs.length===2){assert(Rs[1]-Rs[0]>=2&&rows[Rs[0]][0]===j,'repeat condition');}}
return {m,g,A,parts,rows,R,S};}
function* triples(A){for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++)yield [A[i],A[j],A[k]];}
function witness(m,T){let [a,b,c]=T,ca=a%m,cb=b%m,cc=c%m,ra=Math.floor(a/m),rb=Math.floor(b/m),rc=Math.floor(c/m),u=null,q=null,type;
for(let d=1;d<=3;d++)if(ca+d!==cb&&ca+d!==cc){u=a+d;break;}
assert(u!==null&&u<b&&Math.floor(u/m)===ra,'u');
let cu=u%m;
if(cb===cc){q=(rb+1)*m+cb;type='repeated-tail';assert(rb+1<rc,'middle');}
else if(Math.min(cb,cc)<cu&&cu<Math.max(cb,cc)){q=(m-1)*m;type='extreme';}
else{for(let d=Math.min(cb,cc)+1;d<Math.max(cb,cc);d++)if(d!==ca&&d!==cu){q=(m-1)*m+d;type='interior';break;}
 if(q===null){q=(rc+(cc>cb?-1:1))*m+cc;type=cc>cb?'predecessor':'successor';}}
assert(q>u&&q>=0&&q<m*m&&!T.includes(q),'q order');
let F=[a,u,b,c,q].sort((a,b)=>a-b);assert(F[0]===a&&F[1]===u,'first pair');
let count=new Map;for(let z of F)count.set(z%m,(count.get(z%m)||0)+1);assert(count.get(cu)===1,'u singleton');for(let z of F.slice(2))if(count.get(z%m)>1)assert(z-u>m-1,'tail far');
let tOrder=(i,j)=>(i%m-j%m)||Math.floor(i/m)-Math.floor(j/m),G=[u,b,c,q].sort(tOrder),s=G.map(i=>i===u||i===q?0:1);assert(s[0]===s[2]&&s[1]===s[3]&&s[0]!==s[1],'angular alternating');
return {T,u,q,F,type};}
function costSign(m,F){function v3(G){let cost=0,sign=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=G[i],b=G[j];if(a%m===b%m){cost+=m;sign*=sg(Math.floor(b/m)-Math.floor(a/m));}else{cost++;sign*=sg(b%m-a%m);}}return {cost,sign};}
let signs=[],checks=0;for(let q=0;q<5;q++){let G=F.filter((_,i)=>i!==q),arr=G.map((a,i)=>{let V=v3(G.filter((_,j)=>i!==j));return {cost:2*a+V.cost,sign:(i%2?1:-1)*V.sign};});assert(arr.every((a,i)=>i===0||a.cost>arr[0].cost),'affine minimum');signs.push(arr[0].sign);checks+=3;}
let best=null,first=null;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let V=v3(F.filter((_,k)=>k!==i&&k!==j)),cost=4*F[i]+2*F[j]+V.cost,sign=((i+j)%2?-1:1)*V.sign;let z={cost,sign};if(i===0&&j===1)first=z;else{assert(cost>first.cost,'lift minimum');checks++;}}
let pos=[];for(let i=0;i<5;i++)if(signs[i]*first.sign*(i%2?-1:1)>0)pos.push(F[i]);return {signs,lift:first.sign,pos,checks};}
function check(m,g){let S=sharpChain(m,g),stats={},checks=0,n=0,examples={};for(let T of triples(S.S)){let w=witness(m,T),s=costSign(m,w.F);assert(JSON.stringify(s.pos)===JSON.stringify(T),'circuit partition');stats[w.type]=(stats[w.type]||0)+1;checks+=s.checks;n++;if(!(w.type in examples))examples[w.type]={...w,...s};}return {...S,n,checks,stats,examples};}

function bandSet(m,n,L=Math.floor(Math.sqrt(m))){assert(m>=17&&n>=8&&L>=1&&4*L<=m-1,'parameters');let cycle=Array.from({length:L},(_,j)=>1+4*j),C=new Set(cycle),rows=Array.from({length:n},()=>[]);for(let j=1;j<=m-4;j++)if(!C.has(j))rows[2*(j%3)].push(j);for(let r=6;r<=n-2;r++){let i=(r-6)%(L+1);if(i<L)rows[r].push(cycle[i]);}
let S=[],cols=Array.from({length:m},()=>[]);for(let r=0;r<n;r++){let R=rows[r];if(R.length&&r&&rows[r-1].length)assert(R[0]-rows[r-1].at(-1)>=4,'ascending');for(let [k,c] of R.entries()){assert(c>=1&&c<=m-4&&(!k||c-R[k-1]>=3),'column gap');S.push(r*m+c);cols[c].push(r);}}
assert(!rows.at(-1).length,'last row');for(let c=0;c<m;c++)for(let [k,r] of cols[c].entries())if(k+1<cols[c].length){assert(rows[r][0]===c&&cols[c][k+1]-r>=2,'repeat condition');}
assert(S.length===m-4-L+n-7-Math.floor((n-7)/(L+1)),'size');return {m,n,L,cycle,rows,S};}
function bandWitness(m,n,T){let [a,b,c]=T,ca=a%m,cb=b%m,cc=c%m,ra=Math.floor(a/m),rb=Math.floor(b/m),rc=Math.floor(c/m),u=null,q=null,type;
for(let d=1;d<=3;d++)if(a+d<b&&ca+d!==cb&&ca+d!==cc){u=a+d;break;}
assert(u!==null&&u<b&&Math.floor(u/m)===ra,'u');
let cu=u%m;
if(cb===cc){q=(rb+1)*m+cb;type='repeated-tail';assert(rb+1<rc,'middle');}
else if(Math.min(cb,cc)<cu&&cu<Math.max(cb,cc)){q=(n-1)*m;type='extreme';}
else{for(let d=Math.min(cb,cc)+1;d<Math.max(cb,cc);d++)if(d!==ca&&d!==cu){q=(n-1)*m+d;type='interior';break;}
 if(q===null){q=(rc+(cc>cb?-1:1))*m+cc;type=cc>cb?'predecessor':'successor';}}
assert(q>u&&q>=0&&q<m*n&&!T.includes(q),'q order');
let F=[a,u,b,c,q].sort((a,b)=>a-b);assert(F[0]===a&&F[1]===u,'first pair');
let count=new Map;for(let z of F)count.set(z%m,(count.get(z%m)||0)+1);assert(count.get(cu)===1,'u singleton');for(let z of F.slice(2))if(count.get(z%m)>1)assert(z-u>m-1,'tail far');
let tOrder=(i,j)=>(i%m-j%m)||Math.floor(i/m)-Math.floor(j/m),G=[u,b,c,q].sort(tOrder),s=G.map(i=>i===u||i===q?0:1);assert(s[0]===s[2]&&s[1]===s[3]&&s[0]!==s[1],'angular alternating');
return {T,u,q,F,type};}
function checkBand(m,n,L){let S=bandSet(m,n,L),stats={},checks=0,num=0,examples={},allSame=0,allRow=0;for(let T of triples(S.S)){let w=bandWitness(m,n,T),s=costSign(m,w.F);assert(JSON.stringify(s.pos)===JSON.stringify(T),'circuit partition');stats[w.type]=(stats[w.type]||0)+1;checks+=s.checks;num++;if(T.every(x=>x%m===T[0]%m))allSame++;if(T.every(x=>Math.floor(x/m)===Math.floor(T[0]/m)))allRow++;if(!(w.type in examples))examples[w.type]={...w,...s};}return {...S,num,checks,stats,examples,allSame,allRow};}

let C=[[12,1],[20,2],[37,3],[64,8],[81,9],[100,10],[121,11],[144,12],[169,13]].map(x=>check(...x));let B=[[17,8,4],[25,12,5],[37,37,6],[49,31,7],[64,64,8],[31,80,5],[100,40,10]].map(x=>checkBand(...x));console.log(JSON.stringify({C,B}));
