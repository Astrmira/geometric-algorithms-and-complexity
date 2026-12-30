'use strict';
const result=(()=>{
/* Exact transportation-tree and equal-axis threshold audit; integer/rational only. */
let stats={asserts:0,trees:0,treeStocks:0,rowEdges:0,weightedPairs:0,objectiveChecks:0,starEqualities:0,overflowControls:0,m3Grid:0,m3SupportChecks:0,tangentEndpoints:0,ceilChecks:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},B=BigInt;
const sum=a=>a.reduce((s,x)=>s+x,0n),sq=x=>x*x,range=n=>Array.from({length:n},(_,i)=>i);
function tree(m,k){let seq=[];for(let i=0;i<m-2;i++){seq.push(k%m);k=Math.floor(k/m)}let d=Array(m).fill(1),E=[];for(let i of seq)d[i]++;for(let i of seq){let j=d.indexOf(1);E.push([j,i]);d[i]--;d[j]--}E.push(range(m).filter(i=>d[i]===1));return E}
function bfs(adj,r){let d=Array(adj.length).fill(-1),q=[r];d[r]=0;for(let i=0;i<q.length;i++)for(let j of adj[q[i]])if(d[j]<0){d[j]=d[q[i]]+1;q.push(j)}return d}
let treeBanks=[];
for(let m=3;m<=7;m++){let t=m-1,treeCount=m**(m-2),Wlist=[Array(m).fill(1n),range(m).map(i=>B(i+1)),range(m).map(i=>i===0?B(2*m):1n)],stockResults=[];
for(let weights of Wlist){let W=sum(weights),M=weights.reduce((a,b)=>a>b?a:b),S=weights.map(x=>W-x),C=sum(S.map(sq)),pair=0n;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)pair+=weights[i]*weights[j];
let Wstar=2n*pair-M*(W-M),min=null,max=null;
for(let k=0;k<treeCount;k++){let E=tree(m,k),adj=range(m).map(()=>[]);for(let [i,j] of E){adj[i].push(j);adj[j].push(i)}let root=weights.indexOf(M),parent=Array(m).fill(-1),q=[root];parent[root]=root;for(let i=0;i<q.length;i++)for(let j of adj[q[i]])if(parent[j]<0){parent[j]=q[i];q.push(j)}A(q.length===m);let sub=weights.slice(),cols=Array(m).fill(0n),Anum=0n,cut=0n;
for(let i of q.slice(1).reverse()){let j=parent[i],w=sub[i];A(w>0n&&w<W);cols[i]+=W-w;cols[j]+=w;Anum+=sq(w)+sq(W-w);cut+=w*(W-w);sub[j]+=w;stats.rowEdges++}
A(cols.every((x,i)=>x===S[i]),"col sums");A(Anum===B(t)*W*W-2n*cut);let direct=0n;
for(let i=0;i<m;i++){let d=bfs(adj,i);for(let j=i+1;j<m;j++){direct+=B(d[j])*weights[i]*weights[j];stats.weightedPairs++}}
A(direct===cut,"Wiener cut");A(cut>=Wstar);if(E.every(e=>e.includes(root))){A(cut===Wstar);stats.starEqualities++}min=min===null||cut<min?cut:min;max=max===null||cut>max?cut:max;
for(let tau of [m,m+1,2*m,m*m]){let T=B(tau),den=T*B(m)-2n,F=B(t)*((1n-T)*den+sq(T-1n));A((Anum-T*C)*den<=F*W*W,"support");stats.objectiveChecks++}stats.treeStocks++}
A(min===Wstar);stockResults.push({weights:weights.map(String),W:String(W),min:String(min),max:String(max),star:String(Wstar)})}
stats.trees+=treeCount;treeBanks.push({m,trees:treeCount,stocks:stockResults})}
// Explicit maximizer and the overflow derivative independent integer checks.
let supports=[];
for(let m=3;m<=64;m++){let t=B(m-1);for(let tau of [m,m+1,2*m,m*m,100*m]){let T=B(tau),den=T*B(m)-2n,b=T-1n,p=den-b,An=t*(p*p+b*b),Cn=t*p*p+t*t*b*b,F=t*((1n-T)*den+sq(T-1n));A(An-T*Cn===F*den);A(p+b===den&&b*B(m)<den&&t*b<den&&p>0n);stats.starEqualities++;if(m<=8)supports.push({m,tau,b:[String(b),String(den)],A:[String(An),String(den*den)],C:[String(Cn),String(den*den)]})}
let den=B(3*m),rows=range(m-1).map((a)=>range(m).map(i=>i===0?den:0n));let cols=range(m).map(i=>sum(rows.map(r=>r[i]))),T=B(m+1);A(cols[0]>=den&&cols[1]*B(m)<=B(m-1)*den);for(let a of range(m-1)){let diff=rows[a][1]-rows[a][0]+T*(cols[0]-cols[1]);A(diff>0n);stats.overflowControls++}}
// Independent two-row ternary denominator-grid and exact star support for rational tau>=2.
let m3Banks=[];
for(let W of [4,8,12,16]){let rows=[];for(let i=0;i<=W;i++)for(let j=0;j<=W-i;j++)rows.push([B(i),B(j),B(W-i-j)]);let w=B(W),maxs=Array(5).fill(null),ts=[[2n,1n],[5n,2n],[3n,1n],[4n,1n],[9n,1n]];
for(let a of rows)for(let b of rows){let An=sum(a.map(sq))+sum(b.map(sq)),Cn=sum(a.map((x,i)=>sq(x+b[i])));for(let k=0;k<ts.length;k++){let [p,q]=ts[k],den=3n*p-2n*q,v=An*q-Cn*p,F=2n*((q-p)*den+sq(p-q));A(v*den<=F*w*w,"m3");maxs[k]=maxs[k]===null||v>maxs[k]?v:maxs[k];stats.m3SupportChecks++}stats.m3Grid++}
for(let [p,q] of ts){let den=3n*p-2n*q,b=p-q,u=den-b,An=2n*(u*u+b*b),Cn=2n*u*u+4n*b*b,F=2n*((q-p)*den+sq(p-q));A((q*An-p*Cn)===F*den)}m3Banks.push({W,rows:rows.length,pairs:rows.length**2,maxObjectiveNumerators:maxs.map(String)})}
// Exact symbolic expansion and shift of the tangent endpoint numerator.
const polyAdd=(p,q)=>range(Math.max(p.length,q.length)).map(i=>(p[i]||0n)+(q[i]||0n));
const polyMul=(p,q)=>{let r=Array(p.length+q.length-1).fill(0n);for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]+=p[i]*q[j];return r};
const polypow=(p,k)=>{let q=[1n];for(let i=0;i<k;i++)q=polyMul(q,p);return q};
const p=[0n,1n],t=[-1n,1n],m2=[-2n,0n,1n],t2=polypow(t,2),prod=polyMul(polyMul([0n,-8n,4n],m2),polyAdd(polyMul(polyAdd(t2,[-1n]),m2),t2)),P=polyAdd(prod,polyMul([-1n,0n,-4n],polypow(t,6)));
let shifted=[0n];for(let i=P.length-1;i>=0;i--)shifted=polyAdd(polyMul(shifted,[4n,1n]),[P[i]]);
while(shifted.length>1&&shifted.at(-1)===0n)shifted.pop();
A(P.map(String).join(",")==="-1,22,5,4,-111,134,-57,8,0");A(shifted.map(String).join(",")==="6823,22526,28309,18388,6809,1454,167,8");A(shifted.every(x=>x>0n));
let tangentSamples=[];
for(let M=4;M<=1024;M++){let m=B(M),t=m-1n,den=m*m-2n,Ynum=den-t*t,Yden=t*t*den; // theta = [Yden-(1+m(m-2))Ynum]/(Yden-Ynum)
let thN=Yden-t*t*Ynum,thD=Yden-Ynum;A(thN>0n&&thD>0n);A(thN*den===t*t*Yden,"theta identity");let numerator=4n*m*(m-2n)*thD*thD*Yden,denominator=thN*thN*(Yden-Ynum);A(numerator>(4n*m*m+1n)*denominator);let direct=4n*m*(m-2n)*den*((t*t-1n)*den+t*t)-(4n*m*m+1n)*t**6n;A(direct===P.reduceRight((s,x)=>s*m+x,0n));A(direct>0n);stats.tangentEndpoints++;if([4,5,6,8,16,64,1024].includes(M))tangentSamples.push({m:M,P:String(direct),theta:[String(thN),String(thD)],strictLower:[String(numerator),String(denominator)]})}
// Exact ceil: excess = 2 m^2 (sqrt(1+m^-3)-1)+1/m, compare squares.
for(let M=3;M<=1024;M++){let m=B(M); // sqrt(1+m^-3)<1+(1-1/m)/(2m²)=(2m³+m-1)/(2m³)
let den=2n*m**3n,nu=den+(m-1n);A(nu*nu>den*den+4n*m**3n);A(m>0n);stats.ceilChecks++}
return {stats,treeBanks,supports,m3Banks,polynomial:P.map(String),shifted:shifted.map(String),tangentSamples};
})();
console.log(JSON.stringify(result));