const out=(()=>{

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d};if(!d)throw Error('zero rational');let g=gcd(n,d);return[n/g,d/g]};
const qa=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qn=a=>q(-a[0],a[1]),qs=(a,b)=>qa(a,qn(b)),qm=(a,b)=>q(a[0]*b[0],a[1]*b[1]),qd=(a,b)=>q(a[0]*b[1],a[1]*b[0]),qz=a=>a[0]===0n,qe=(a,b)=>qz(qs(a,b)),qshow=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const f=(a=0,b=0)=>[q(a),q(b)],fa=(a,b)=>[qa(a[0],b[0]),qa(a[1],b[1])],fn=a=>[qn(a[0]),qn(a[1])],fs=(a,b)=>fa(a,fn(b)),fm=(a,b)=>[qa(qm(a[0],b[0]),qm(q(2),qm(a[1],b[1]))),qa(qm(a[0],b[1]),qm(a[1],b[0]))],fi=a=>{let n=qs(qm(a[0],a[0]),qm(q(2),qm(a[1],a[1])));return [qd(a[0],n),qn(qd(a[1],n))]},fd=(a,b)=>fm(a,fi(b)),fz=a=>qz(a[0])&&qz(a[1]),fe=(a,b)=>fz(fs(a,b)),fshow=a=>[qshow(a[0]),qshow(a[1])];
const va=(a,b)=>a.map((x,i)=>fa(x,b[i])),vn=a=>a.map(fn),vs=(a,b)=>va(a,vn(b)),vm=(a,t)=>a.map(x=>fm(x,t)),dot=(a,b)=>a.reduce((s,x,i)=>fa(s,fm(x,b[i])),f()),cross=(a,b)=>[fs(fm(a[1],b[2]),fm(a[2],b[1])),fs(fm(a[2],b[0]),fm(a[0],b[2])),fs(fm(a[0],b[1]),fm(a[1],b[0]))],ve=(a,b)=>a.every((x,i)=>fe(x,b[i]));
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],patterns=[[1,0,0],[1,1,0],[1,2,0],[1,1,2]],keys=new Set();
for(let t of patterns)for(let p of perms)for(let m=0;m<8;m++){let a=p.map((i,j)=>t[i]*((m>>j&1)?-1:1));if(a.find(x=>x!==0)<0)a=a.map(x=>-x);keys.add(a.join(','))}
const symbolic=[...keys].map(k=>k.split(',').map(Number)).sort((a,b)=>a.join(',').localeCompare(b.join(',')));
if(symbolic.length!==33)throw Error('ray count');
const convert=x=>Math.abs(x)===2?f(0,Math.sign(x)):f(x,0),rays=symbolic.map(a=>a.map(convert)),pairs=[],triads=[],isOrth=new Set();
for(let i=0;i<33;i++)for(let j=i+1;j<33;j++)if(fz(dot(rays[i],rays[j]))){pairs.push([i,j]);isOrth.add(i+','+j)}
const covered=new Set();
for(let i=0;i<33;i++)for(let j=i+1;j<33;j++)for(let k=j+1;k<33;k++)if(isOrth.has(i+','+j)&&isOrth.has(i+','+k)&&isOrth.has(j+','+k)){triads.push([i,j,k]);for(let [a,b] of [[i,j],[i,k],[j,k]]){let key=a+','+b;if(covered.has(key))throw Error('two third rays');covered.add(key)}}
const uncovered=pairs.filter(p=>!covered.has(p.join(','))),contexts=triads.map(t=>t.slice()),allRays=rays.slice();
for(let [a,b] of uncovered){let c=cross(rays[a],rays[b]);if(c.every(fz))throw Error('zero cross');contexts.push([a,b,allRays.length]);allRays.push(c)}
if(pairs.length!==72||triads.length!==16||uncovered.length!==24||allRays.length!==57||contexts.length!==40)throw Error('Peres counts');
const anchor=[f(1),f(),f()],V=allRays.map(r=>vm(r,fd(dot(r,anchor),dot(r,r)))),Z=V.map(v=>vs(vm(v,f(2)),anchor));
let unitChecks=0,rowChecks=0;
for(let i=0;i<57;i++){if(!fe(dot(V[i],V[i]),dot(V[i],anchor))||!fe(dot(Z[i],Z[i]),f(1)))throw Error('unit projector');unitChecks++;}
for(let row of contexts){for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(!fz(dot(allRays[row[i]],allRays[row[j]])))throw Error('context orth');if(!ve(row.reduce((s,i)=>va(s,V[i]),[f(),f(),f()]),anchor))throw Error('basis projector');if(!ve(row.reduce((s,i)=>va(s,Z[i]),anchor),[f(),f(),f()]))throw Error('anchor row');rowChecks++;}
const witness=[];for(let dir=0;dir<3;dir++){let v=anchor.map((x,j)=>f(j===dir?1:0));let i=Z.findIndex(z=>ve(z,v));if(i<0)throw Error('rank witness');witness.push(i);}
const constraints=[...triads.map(t=>({v:t,kind:1})),...uncovered.map(t=>({v:t,kind:0}))];
function assess(c,assign){let t=c.v.filter(v=>assign[v]===1).length,u=c.v.filter(v=>assign[v]===-1);
 if(t>1||c.kind===1&&t===0&&u.length===0)return{bad:true};
 if(t===1&&u.length)return{force:[u[0],0]};
 if(c.kind===1&&t===0&&u.length===1)return{force:[u[0],1]};
 return{}}
let nodes=0,forces=0,leaves=0;
function prove(A){let x=A.slice(),f=[];nodes++;
 while(true){let found=false;
  for(let k=0;k<constraints.length;k++){let chk=assess(constraints[k],x);
   if(chk.bad){leaves++;return{f,bad:k}}
   if(chk.force){let [v,b]=chk.force;if(x[v]!==-1)throw Error('force assigned');x[v]=b;f.push([v,b,k]);forces++;found=true;break}
  }if(!found)break;
 }
 let v=x.indexOf(-1);if(v<0)throw Error('valuation exists');
 let y0=x.slice(),y1=x.slice();y0[v]=0;y1[v]=1;return{f,v,l:prove(y0),r:prove(y1)};
}
const tree=prove(Array(33).fill(-1));
/* Separate verifier uses direct legal truth-table implications, not assess() */
let verNodes=0,verForces=0,verLeaves=0;
function possible(c,A){let res=[];
 for(let m=0;m<1<<c.v.length;m++){let count=0,ok=true;for(let j=0;j<c.v.length;j++){let b=m>>j&1,countx=A[c.v[j]];count+=b;if(countx>=0&&countx!==b)ok=false}if(ok&&(c.kind===1?count===1:count<=1))res.push(m)}return res;}
function verify(node,A){let x=A.slice();verNodes++;
 for(let [v,b,k] of node.f){if(x[v]!==-1||!constraints[k].v.includes(v))throw Error('bad verification force');let c=constraints[k],pos=c.v.indexOf(v),P=possible(c,x);if(!P.length||P.some(m=>(m>>pos&1)!==b))throw Error('unjustified force');x[v]=b;verForces++;}
 if(node.bad!==undefined){if(possible(constraints[node.bad],x).length)throw Error('unjustified conflict');verLeaves++;return;}
 let v=node.v;if(x[v]!==-1)throw Error('bad branch');let a=x.slice(),b=x.slice();a[v]=0;b[v]=1;verify(node.l,a);verify(node.r,b);
}
verify(tree,Array(33).fill(-1));
if(nodes!==verNodes||forces!==verForces||leaves!==verLeaves)throw Error('tree counts');
let allUsed=new Set(contexts.flat()),connected=new Set([0]);while(true){let old=connected.size;for(let r of contexts)if(r.some(i=>connected.has(i)))for(let i of r)connected.add(i);if(connected.size===old)break;}if(allUsed.size!==57||connected.size!==57)throw Error('logical connectivity');

const signQ=a=>a[0]>0n?1:a[0]<0n?-1:0,compareQ=(a,b)=>signQ(qs(a,b));
const signF=a=>{let x=signQ(a[0]),y=signQ(a[1]);if(!x)return y;if(!y||x===y)return x;let t=compareQ(qm(a[0],a[0]),qm(q(2),qm(a[1],a[1])));return !t?0:t>0?x:y};
const center=[[f(),f()],[f(),f()]];let pmin=f();
for(let row of contexts){let p=row.map(i=>dot(V[i],anchor));let m=p.reduce((a,b)=>signF(fs(a,b))<=0?a:b);pmin=fa(pmin,m);
 for(let v of row)for(let i=0;i<2;i++)for(let j=0;j<2;j++)center[i][j]=fa(center[i][j],fm(Z[v][i+1],Z[v][j+1]));}
if(!fe(center[0][0],center[1][1])||!fz(center[0][1])||!fz(center[1][0]))throw Error('center symmetry');
let geometricUnique=0,representatives=[];for(let ray of allRays){if(!representatives.some(a=>cross(a,ray).every(fz)))representatives.push(ray)}
const analytics={coreCenteredMatrix:center.map(r=>r.map(fshow)),corePmin:fshow(pmin),physicalCenteredEachEigenPerCore:fshow(fm(f(5),center[0][0])),physicalPminPerCore:fshow(fm(f(3),pmin)),geometricUniqueRays:representatives.length};

return {analytics,symbolicRays:symbolic,orthogonalPairs:pairs,triads,uncovered,extendedContexts:contexts,addedRays:allRays.slice(33).map(r=>r.map(fshow)),rank3Witness:witness,unitChecks,rowChecks,connected:connected.size,nodes,forces,leaves,independentVerifier:{verNodes,verForces,verLeaves},tree};

})();
console.log(JSON.stringify(out,null,2));
