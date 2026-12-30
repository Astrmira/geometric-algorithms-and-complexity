/* Exact four-point global-Delaunay residual obstruction. */
const assert=(x,s)=>{if(!x)throw Error(s||"assert")},dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],sq=a=>dot(a,a),dist=(a,b)=>sq(sub(a,b)),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],orient=(a,b,c)=>cross(sub(b,a),sub(c,a));
function incircle(a,b,c,t){let u=sub(a,t),v=sub(b,t),w=sub(c,t);return sq(u)*cross(v,w)-sq(v)*cross(u,w)+sq(w)*cross(u,v)}
function run(H){let z=H*H+1n,L=12n*z,P=[[0n,0n],[12n*H,12n],[L,0n],[8n*z,-9n*H*z]],edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([i,j]);
let D=P.map(a=>P.map(b=>dist(a,b))),ds=edges.map(([i,j])=>D[i][j]);assert(new Set(ds.map(String)).size===6);
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)assert(orient(P[i],P[j],P[k])<0n);
let edge=(i,j)=>edges.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)),bit=(i,j)=>1<<edge(i,j),F=0,nearest=[];
for(let t=0;t<4;t++){let a=[0,1,2,3].filter(i=>i!==t).sort((i,j)=>D[t][i]<D[t][j]?-1:1);assert(D[t][a[0]]<D[t][a[1]]);nearest.push(a[0]);F|=bit(t,a[0])}
assert(F===(bit(0,1)|bit(1,2)|bit(2,3)));
function unpaid(M){let u=[];for(let s=0;s<4;s++)for(let t=0;t<4;t++)if(s!==t){let ok=false;for(let v=0;v<4;v++)if(s!==v&&(M&bit(s,v))&&D[v][t]<D[s][t])ok=true;if(!ok)u.push([s,t]);}return u}
assert(JSON.stringify(unpaid(F))==="[[0,3]]");
assert(JSON.stringify([1,2,3].filter(v=>D[v][3]<D[0][3]))==="[2,3]");
let alpha=108n*H,beta=64n+81n*H*H,den=12n*(9n*H*H+8n),nh=sq(P[1]),nb=sq(P[2]),nt=sq(P[3]);
assert(alpha>0n&&beta>0n&&alpha+beta<den);
for(let i=0;i<2;i++)assert(alpha*P[1][i]*nb*nt+beta*P[3][i]*nh*nb===den*P[2][i]*nh*nt);
let cAB=incircle(P[0],P[1],P[2],P[3]);assert(cAB*orient(P[0],P[1],P[2])>0n,"ab excludes");
assert(incircle(P[0],P[1],P[3],P[2])*orient(P[0],P[1],P[3])<0n);
assert(incircle(P[1],P[2],P[3],P[0])*orient(P[1],P[2],P[3])<0n);
let DT=F|bit(0,3)|bit(1,3),ab=bit(0,2),at=bit(0,3);
function plane(M){return !(M&ab)||!(M&bit(1,3))}
let feasible=0,planeFeasible=0,delaunayFeasible=0,edgeChecks=0;for(let M=0;M<64;M++){let u=unpaid(M);edgeChecks+=12;if(u.length)continue;feasible++;assert((M&F)===F&&(M&(ab|at)));if(plane(M))planeFeasible++;if((M&~DT)===0){assert(M&at);delaunayFeasible++}}
assert(unpaid(F|ab).length===0&&plane(F|ab)&&unpaid(F|at).length===0&&plane(F|at)&&((F|at)&~DT)===0);
assert(D[0][2]===L*L&&D[0][3]>D[0][2]);
return {H:String(H),scale:String(L),P:P.map(p=>p.map(String)),nearest,forced:F,unpaid:unpaid(F),weightsSquared:ds.map(String),inverseCoefficients:[alpha,beta,den].map(String),incircle:String(cAB),feasible,planeFeasible,delaunayFeasible,edgeChecks,Uresidual:"1",DresidualSquared:[String(64n+81n*H*H),"144"]}
}
let vals=[8n,9n,10n,16n,100n,10000n,2n**32n,2n**128n,2n**512n],R=vals.map(run);
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("A3DelaunayFourResult",R);text(R.map(({H,feasible,planeFeasible,delaunayFeasible,edgeChecks,DresidualSquared})=>({H,feasible,planeFeasible,delaunayFeasible,edgeChecks,DresidualSquared})))}
