// Exact finite-field quadratic Boolean section rigidity, small coefficient exhaustions.
// Actual labels are abstract F3 syndrome vectors; no physical carrier/target claim.
"use strict";
const mod=x=>((x%3)+3)%3,z=n=>Array(n).fill(0),add=(a,b)=>a.map((v,i)=>mod(v+b[i])),sub=(a,b)=>a.map((v,i)=>mod(v-b[i])),scale=(a,c)=>a.map(v=>mod(v*c)),dot=(a,b)=>mod(a.reduce((s,v,i)=>s+v*b[i],0)),key=a=>a.join("");
function all(n){let A=[[]];for(let i=0;i<n;i++)A=A.flatMap(a=>[0,1,2].map(x=>[...a,x]));return A;}
function pivot(a){return a.findIndex(Boolean);}
function rank(A){const B=[];for(let x of A){x=x.slice();for(const b of B){const p=pivot(b);x=sub(x,scale(b,x[p]));}const p=pivot(x);if(p>=0){if(x[p]===2)x=scale(x,2);for(let i=0;i<B.length;i++)if(B[i][p])B[i]=sub(B[i],scale(x,B[i][p]));B.push(x);B.sort((a,b)=>pivot(a)-pivot(b));}}return B.length;}
function findCoords(v,B){for(const a of all(B.length))if(key(B.reduce((s,w,i)=>add(s,scale(w,a[i])),z(v.length)))===key(v))return a;return null;}
function setup(r){const G=all(r),lines=G.filter(v=>pivot(v)>=0&&v[pivot(v)]===1),mon=[[],...Array.from({length:r},(_,i)=>[i]),...Array.from({length:r},(_,i)=>Array.from({length:r-i},(_,j)=>[i,i+j])).flat()],d=mon.length;
 const phi=G.map(v=>mon.map(S=>S.reduce((s,i)=>mod(s*v[i]),1))),Boolean=[],constant=0;
 // independently enumerate every reduced degree2 coefficient vector
 for(const p of all(d)){if(phi.every(a=>dot(p,a)<2))Boolean.push(p);}
 const truths=new Set(Boolean.map(p=>key(phi.map(a=>dot(a,p))))),rank1=new Set([key(G.map(()=>0)),key(G.map(()=>1))]);for(const l of lines)for(let c=0;c<3;c++)for(const e of [0,1])rank1.add(key(G.map(v=>{const t=mod(dot(l,v)+c),a=mod(t*t);return e?1-a:a;})));
 if(truths.size!==Boolean.length||truths.size!==rank1.size||[...truths].some(k=>!rank1.has(k)))throw Error("quadratic binary class");
 return {r,G,lines,mon,d,phi,Boolean,checked:3**d};
}
function targetCoeff(S){const t=z(S.r*S.d);for(let i=0;i<S.r;i++)t[i*S.d+i+1]=1;return t;}
function sectionMITM(S,C){const r=S.r,d=S.d,L=r*d,target=targetCoeff(S),m=C.length/2,vals=C.map(v=>S.Boolean.map(p=>v.flatMap(a=>p.map(c=>mod(a*c))))),powers=Array.from({length:L},(_,i)=>3**i);
 if(powers[L-1]*3>Number.MAX_SAFE_INTEGER)throw Error("key range");
 const enc=a=>a.reduce((s,v,i)=>s+v*powers[i],0),set=new Set();let l=0,rr=0;
 function left(i,v){if(i===m){set.add(enc(v));l++;return;}for(const w of vals[i])left(i+1,add(v,w));}
 left(0,z(L));let ok=false;function right(i,v){if(ok)return;if(i===C.length){rr++;if(set.has(enc(sub(target,v))))ok=true;return;}for(const w of vals[i]){right(i+1,add(v,w));if(ok)return;}}
 right(m,z(L));return {ok,left:l,right:rr,signatures:set.size};
}
function sums(C){let M=new Map([[key(z(C[0].length)),z(C[0].length)]]);for(const v of C){const A=new Map(M);for(const w of M.values()){const a=add(w,v);A.set(key(a),a);}M=A;}return M.size;}
const S2=setup(2),S3=setup(3);let controls=0,yes=0,negative=0,allMasks=0,leftTotal=0,rightTotal=0;
function combos(st,A){if(A.length===4){if(rank(A)<2)return;const R=sectionMITM(S2,A),count=new Map();for(const v of A)count.set(key(v),(count.get(key(v))??0)+1);const paired=count.size===2&&[...count.values()].every(c=>c===2);
 if(R.ok!==paired)throw Error("rank2 minimal classification");controls++;if(R.ok)yes++;else negative++;leftTotal+=R.left;rightTotal+=R.right;return;}for(let j=st;j<S2.lines.length;j++)combos(j,[...A,S2.lines[j]]);}
combos(0,[]);
let distinct=null,scans=0;function pick(st,A){if(distinct)return;if(A.length===6){scans++;if(rank(A)===3&&sums(A)===27)distinct=A;return;}for(let j=st;j<=S3.lines.length-(6-A.length);j++){pick(j+1,[...A,S3.lines[j]]);if(distinct)return;}}
pick(0,[]);if(!distinct)throw Error("no strict surjective six");const bad=sectionMITM(S3,distinct);if(bad.ok)throw Error("strict no quadratic section");
// Construct 3 disjoint rank2 circuit line sections on nine distinct projective directions.
const groups=[[[1,0,0],[0,1,0],[1,1,0]],[[0,0,1],[1,0,1],[1,0,2]],[[0,1,1],[1,1,1],[1,2,2]]];
if(new Set(groups.flat().map(key)).size!==9||groups.some(G=>rank(G)!==2||G.some((_,i)=>rank(G.filter((_,j)=>j!==i))!==2)))throw Error("strict circuits");
let reference=z(3),directions=[],orient=[],restr=[];
for(const C of groups){const alpha=all(3).find(a=>a.every(Boolean)&&a[0]===2&&!C.reduce((s,v,i)=>add(s,scale(v,a[i])),z(3)).some(Boolean));if(!alpha)throw Error("circuit relation");const sign=[1,1,1];for(let i=1;i<3;i++)sign[i]=alpha[i]; // designated coefficient -1, others positive after flip
 const w=C.map((v,i)=>scale(v,sign[i]));if(key(add(w[1],w[2]))!==key(w[0]))throw Error("line section equality");
 directions.push(w[0]);orient.push(sign);const ref=sign.map(s=>s===2?1:0);reference=add(reference,C.reduce((a,v,i)=>add(a,scale(v,ref[i])),z(3)));
 const flip=[[0,0,0],[0,1,1],[1,1,1]],states=flip.map(f=>f.map((b,i)=>b^ref[i]));restr.push(states);for(let c=0;c<3;c++){const s=states[c].reduce((a,v,i)=>add(a,scale(C[i],v)),z(3)),r=ref.reduce((a,v,i)=>add(a,scale(C[i],v)),z(3));if(key(sub(s,r))!==key(scale(w[0],c)))throw Error("actual subset line");}
 if(sums(C)<=3)throw Error("not strict restricted group");
}
if(rank(directions)!==3)throw Error("section directions basis");
const labels=groups.flat(),outTruth=Array.from({length:9},()=>[]);for(const t of S3.G){const a=findCoords(sub(t,reference),directions),bits=restr.flatMap((M,i)=>M[a[i]]);if(key(labels.reduce((s,v,i)=>add(s,scale(v,bits[i])),z(3)))!==key(t))throw Error("actual nine-vector section");bits.forEach((v,i)=>outTruth[i].push(v));}
const booleanTruth=new Set(S3.Boolean.map(p=>key(S3.phi.map(a=>dot(p,a)))));if(outTruth.some(a=>!booleanTruth.has(key(a))))throw Error("section not quadratic");
return {quadraticClass:[{r:2,checked:S2.checked,boolean:S2.Boolean.length},{r:3,checked:S3.checked,boolean:S3.Boolean.length}],rank2Banks:controls,rank2QuadraticYes:yes,rank2QuadraticNo:negative,rank2MITMLeft:leftTotal,rank2MITMRight:rightTotal,strictR3Distinct:distinct,strictR3SubsetSupport:sums(distinct),strictR3Scans:scans,strictR3QuadraticSection:bad,strictCircuitGroups:groups,restrictedStates:restr,sectionDirections:directions,allNineSubsetSupport:sums(labels),quadraticSectionTargetChecks:S3.G.length,quadraticSectionFunctions:outTruth.length};
