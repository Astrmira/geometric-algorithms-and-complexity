// Run: node audit.js input.json
const fs=require('fs');
function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(), hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,hull:[...hull].sort((a,b)=>a-b)};
}
function hullRowAudit(item,C){
 const {h,x,P}=item,Q=P.map(p=>p.map(BigInt)),n=P.length,pc=m=>{let p=0;for(;m;m&=m-1)p++;return p},choose=(m,k)=>{let out=[];function rec(i,A){if(A.length===k){out.push(A.slice());return}for(let j=i;j<=m-(k-A.length);j++){A.push(j);rec(j+1,A);A.pop()}}rec(0,[]);return out},det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),diff=(a,b)=>a.map((u,i)=>u-b[i]),orient=A=>det(diff(A[1],A[0]),diff(A[2],A[0]),diff(A[3],A[0])),bit=A=>A.reduce((a,i)=>a|(1<<i),0),pairs=new Set(C.pairs),tri=new Set(C.triples),inside=[],faces=[],edges=new Set(),cnt={supportSigns:0,sectorDet:0,fullRow:0,crossPairs:0,crossTriples:0,outsidePairs:0,outsideTriples:0,degreeBound:0};
 if(x!==h||C.hull.join()!==Array.from({length:h},(_,i)=>i).join())throw Error("hull mismatch");for(let F of choose(h,3)){let signs=[];for(let k=0;k<n;k++)if(!F.includes(k)){let u=orient(F.concat([k]).map(i=>Q[i]));if(!u)throw Error("non GP");signs.push(u>0n?1:-1);cnt.supportSigns++}if(signs.every(a=>a===signs[0])){faces.push(F);for(let [i,j] of [[0,1],[0,2],[1,2]])edges.add(bit([F[i],F[j]]))}}
 if(faces.length!==2*h-4||edges.size!==3*h-6)throw Error("hull combinatorics");
 for(let e of edges){cnt.fullRow++;if(!tri.has(e|(1<<x)))throw Error("missing hull edge row");}
 const sector=new Map();for(let y=h+1;y<n;y++){let S=[];for(let j=0;j<faces.length;j++){let V=[x,...faces[j]].map(i=>Q[i]),D=orient(V),ok=true;for(let t=0;t<4;t++){let U=V.map((v,i)=>i===t?Q[y]:v),det0=orient(U);cnt.sectorDet++;if(det0*D<=0n)ok=false}if(ok)S.push(j)}if(S.length!==1)throw Error("not unique sector");sector.set(y,S[0]);}
 let counts=faces.map((_,j)=>[...sector.values()].filter(i=>i===j).length),occ=counts.map((q,i)=>q?i:-1).filter(i=>i>=0),deg=Array.from({length:n},(_,i)=>C.pairs.filter(t=>t&(1<<i)).length),H=(1<<h)-1;
 for(let [y,j] of sector){let F=faces[j];cnt.degreeBound++;if(deg[y]>counts[j]+3)throw Error("sector degree");for(let v=0;v<h;v++)if(!F.includes(v)){cnt.outsidePairs++;if(pairs.has(bit([y,v])))throw Error("outside facet pair");for(let w=0;w<n;w++)if(w!==x&&w!==v&&w!==y&&!F.includes(w)){cnt.outsideTriples++;if(tri.has(bit([y,v,w])))throw Error("outside facet mixed triple")}}
 for(let [z,k] of sector)if(z>y&&j!==k){cnt.crossPairs++;if(pairs.has(bit([y,z])))throw Error("cross sector pair");for(let w of sector.keys())if(w!==y&&w!==z){cnt.crossTriples++;if(tri.has(bit([y,z,w])))throw Error("cross sector triple")}}}
 let firstSafe=null,form=null;
 if(h===15){let Hpair=C.pairs.filter(t=>!(t&(1<<x)));if(Hpair.length!==edges.size||Hpair.some(t=>!edges.has(t)))throw Error("hull pair graph mismatch");for(let T of C.safe)if(!(T&(1<<x))){let v=Array.from({length:h},(_,i)=>i).filter(i=>T&(1<<i));if(v.every(i=>Hpair.filter(e=>(T&e)===e&&(e&(1<<i))).length<=1)){firstSafe=T;form="planar dissociation";break}}if(firstSafe===null)throw Error("missing planar dissociation")}
 else if(counts.some(q=>q===1)){if([...sector].filter(([y,j])=>counts[j]===1).some(([y])=>deg[y]>4))throw Error("singleton degree");form="singleton degree";}
 else {for(let T of C.safe)if(!(T&(1<<x))){let chosenHull=Array.from({length:h},(_,i)=>i).filter(i=>T&(1<<i)),chosenIn=[...sector].filter(([y])=>T&(1<<y)),groups=[...new Set(chosenIn.map(([y,j])=>j))];
 if(chosenHull.every(v=>groups.every(j=>!faces[j].includes(v)))){firstSafe=T;form="union of sector-safe and outside-face hull-safe sets";break}
 // special two-sector 5+5 or 5+4 H6 argument
 if(h<=6&&occ.length===2&&chosenHull.length===1&&chosenIn.length===4){let v=chosenHull[0],A=groups.find(j=>!faces[j].includes(v)),B=groups.find(j=>j!==A);if(A!==undefined&&B!==undefined&&counts[B]===5&&chosenIn.filter(([y,j])=>j===A).length===2&&chosenIn.filter(([y,j])=>j===B).length===2){firstSafe=T;form="six-point special two-sector";break}}
 }if(firstSafe===null)throw Error("constructive form missing")}
 return {h,key:item.key??"one-cap-"+h,faces:faces.length,edges:edges.size,occupied:occ.map(j=>({face:faces[j],size:counts[j]})),cnt,safe:C.safe.length,pairs:C.pairs.length,triples:C.triples.length,minDegree:Math.min(...deg),form,firstSafe};
}
const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let out=[];for(let item of data){let C=sphereCatalog(item.P);if(C.stats.zeroD||C.stats.zeroP)throw Error("non GP");out.push({stats:C.stats,...hullRowAudit(item,C)})}console.log(JSON.stringify(out,null,2));