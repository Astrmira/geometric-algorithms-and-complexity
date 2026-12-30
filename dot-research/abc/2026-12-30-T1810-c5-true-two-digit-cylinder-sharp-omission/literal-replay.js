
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

const bsg=z=>z>0n?1:z<0n?-1:0,abs=z=>z<0n?-z:z;
function det(M){M=M.map(a=>a.slice());let n=M.length,prev=1n,sgn=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn;}let p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=M[i][j]*p-M[i][k]*M[k][j];assert(num%prev===0n,'Bareiss');M[i][j]=num/prev;}M[i][k]=0n;}prev=p;}return sgn*M[n-1][n-1];}
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return abs(a)},lcm=(a,b)=>a/gcd(a,b)*b;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function literalCircuit(m,w){let D=10000n*BigInt(m)**3n,td=D**BigInt(2*m-1),A=[],L=[],xd=[];
for(let i of w.F){let a=BigInt(i%m),b=BigInt(Math.floor(i/m)),tn=a*D**BigInt(2*m-2)+b,W=D**BigInt(4*(i+1)),xN=2n*W,xD=W*W+1n,c=td*td+tn*tn,y=td*td-tn*tn,z=2n*td*tn;xd.push(xD);A.push([xD*c,xN*c,xD*y,xD*z]);L.push([xD*xD*c,xD*xN*c,xD*xD*y,xD*xD*z,(xD*xD+xN*xN)*c]);}
let cof=A.map((_,i)=>det(A.filter((_,j)=>j!==i))*BigInt(i%2?-1:1)),lift=det(L),pred=costSign(m,w.F);assert(bsg(lift)===pred.lift,'literal lift');for(let i=0;i<5;i++)assert(bsg(cof[i])* (i%2?-1:1)===pred.signs[i],'literal affine');for(let k=0;k<4;k++)assert(cof.reduce((s,x,j)=>s+x*A[j][k],0n)===0n,'affine residual');let prod=xd.reduce((s,x)=>s*x,1n),q=cof.reduce((s,x,j)=>s+x*L[j][4]*(prod/xd[j]),0n);assert(q===lift,'quadratic residual');let pos=w.F.filter((v,i)=>bsg(cof[i])*bsg(lift)>0);assert(JSON.stringify(pos)===JSON.stringify(w.T),'physical positive support');return {m,D:String(D),w,signs:pred.signs,lift:pred.lift,pos,affineResiduals:4,liftIdentity:true,digits:cof.map(x=>abs(x).toString().length),liftDigits:abs(lift).toString().length};}

const fs=require("fs"),input=JSON.parse(fs.readFileSync("literal-input.json","utf8"));console.log(JSON.stringify(input.map(([m,w])=>literalCircuit(m,w))));
