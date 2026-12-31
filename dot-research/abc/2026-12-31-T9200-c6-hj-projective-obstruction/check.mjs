const Z=BigInt,abs=x=>x<0n?-x:x,sg=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,t)=>a.map(x=>x*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c);function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const norm=a=>{let g=a.reduce((s,x)=>gcd(s,x),0n)||1n;if((a.find(x=>x)??0n)<0n)g=-g;return a.map(x=>x/g)};
function Q(a,b=1n){if(!b)throw Error("den");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}const cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),qfmt=a=>a.map(String),qsub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),qdiv=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),qmul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qadd=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
let words=Array.from({length:64},(_,i)=>[Z(i>>4),Z((i>>2)&3),Z(i&3)]),L=[];for(let S=1;S<8;S++)for(let p of words){if(p.some((x,k)=>(S>>k&1)&&x!==0n))continue;let e=Array.from({length:4},(_,t)=>p.map((x,k)=>S>>k&1?Z(t):x)).map(([x,y,z])=>Number(16n*x+4n*y+z));L.push({S,e})}ck(L.length===61,"61 lines");
let es=[],by=[[],[],[]],adj=Array.from({length:64},()=>[]);for(let [i,p] of words.entries())for(let k=0;k<3;k++)if(p[k]<3n){let j=i+(k===0?16:k===1?4:1),e=es.length;es.push([i,j,k]);by[k].push(e);adj[i].push([j,e]);adj[j].push([i,e])}
let cuts=[],bad=0;
for(let a of [-1,...by[0]])for(let b of [-1,...by[1]])for(let c of [-1,...by[2]]){let cut=new Set([a,b,c].filter(x=>x>=0)),S=new Int8Array(64).fill(-1),Qq=[0];S[0]=0;let ok=true;for(let k=0;k<Qq.length&&ok;k++)for(let [j,e] of adj[Qq[k]]){let x=S[Qq[k]]^Number(cut.has(e));if(S[j]<0){S[j]=x;Qq.push(j)}else if(S[j]!==x){ok=false;break}}
 if(!ok){bad++;continue}ck(Qq.length===64,"connected grid");let A=Array.from(S).map((s,i)=>s?i:-1).filter(i=>i>=0),B=Array.from(S).map((s,i)=>s?-1:i).filter(i=>i>=0),small=A.length<B.length?A:B;ck(small.length===0||small.length===1&&words[small[0]].every(x=>x===0n||x===3n),"cut singleton corner");cuts.push({edges:[...cut],small})}
ck(cuts.length===9&&bad===49**3-9,"all cut patterns");
function homogeneousIntersection(A,B,C,D){
 // affine endpoints are homogeneous integer with last coordinate nonzero, use exact rational solve.
 let p=A.slice(0,3).map(x=>Q(x,A[3])),b=B.slice(0,3).map(x=>Q(x,B[3])),q=C.slice(0,3).map(x=>Q(x,C[3])),d=D.slice(0,3).map(x=>Q(x,D[3])),u=b.map((x,i)=>qsub(x,p[i])),v=d.map((x,i)=>qsub(x,q[i])),w=q.map((x,i)=>qsub(x,p[i]));
 let r=-1,s=-1,delta=null;for(let i=0;i<3&&r<0;i++)for(let j=i+1;j<3;j++){let z=qsub(qmul(u[j],v[i]),qmul(u[i],v[j]));if(z[0]){r=i;s=j;delta=z;break}}
 if(r<0){ // parallel; distinct unless w parallel u.
 let k=u.findIndex(x=>x[0]);if(k<0)throw Error("zero segment");let t=qdiv(w[k],u[k]);if(w.every((x,i)=>cmp(x,qmul(t,u[i]))===0))return {collinear:true};return null}
 let t=qdiv(qsub(qmul(w[s],v[r]),qmul(w[r],v[s])),delta),z=qdiv(qsub(qmul(u[r],w[s]),qmul(u[s],w[r])),delta);
 if(w.every((x,i)=>cmp(x,qsub(qmul(t,u[i]),qmul(z,v[i])))===0))return {t,z};return null
}
function inspect(P,requireProper=true){
 let bounds=L.map(l=>{let a=P[l.e[0]],b=P[l.e[1]],k=[0,1,2].find(j=>a[j]*b[3]!==b[j]*a[3]);ck(k!==undefined,"distinct line labels");let e=l.e.slice().sort((i,j)=>cmp(Q(P[i][k],P[i][3]),Q(P[j][k],P[j][3])));return {k,e}});
 let bad=[],pairs=0;for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){let a=bounds[i].e,b=bounds[j].e,common=a.filter(x=>b.includes(x)),x=homogeneousIntersection(P[a[0]],P[a[3]],P[b[0]],P[b[3]]);ck(!x?.collinear,"distinct supporting lines");let hits=!!x&&cmp(x.t,Q(0n))>=0&&cmp(x.t,Q(1n))<=0&&cmp(x.z,Q(0n))>=0&&cmp(x.z,Q(1n))<=0;
 if(hits!==!!common.length)bad.push([i,j,common,hits]);if(common.length)ck(common.length===1,"linear hypergraph");pairs++}
 if(requireProper)ck(!bad.length,"actual full proper segment arrangement");
 let count=[];for(let t=0;t<4;t++)count.push(L.map((l,i)=>l.e.includes(21*t)&&bounds[i].e[0]!==21*t&&bounds[i].e[3]!==21*t).filter(x=>x).length);
 return {bounds:bounds.map(x=>x.e),bad,count,pairs}
}
let charts=[];
for(let c of cuts){let corner=c.small[0],h=corner===undefined?[1n,1n,1n,1n]:[...words[corner].map(x=>x===0n?2n:-2n),2n*words[corner].reduce((s,x)=>s+x,0n)-1n];
 let P=words.map(p=>[...p,dot(h,[...p,1n])]);ck(P.every(p=>p[3]!==0n),"finite chart labels");let R=inspect(P);ck(R.count[1]===7||R.count[2]===7,"internal all-seven star survives");charts.push({corner:corner??null,h:h.map(String),...R})}
function det4(A){return A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(...A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function meet(A){return norm(Array.from({length:4},(_,j)=>(j%2?-1n:1n)*det(...A.map(r=>r.filter((_,k)=>k!==j)))))}
let seed=838519;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Z((seed>>>10)%41-20)}
let normalBanks=[];
for(let bank=0;bank<8;bank++){let D1=[0n,1000n,0n,0n],D2=[0n,0n,1000n,0n],A;do{A=Array.from({length:4},(_,i)=>[1000n+rnd(),rnd(),rnd(),-1000n*Z(i)])}while(!det4(A));let P=words.map(([i,j,k])=>meet([A[Number(i)],add(A[Number(j)],D1),add(A[Number(k)],D2)]));ck(P.every(p=>p[3]!==0n)&&new Set(P.map(x=>x.join())).size===64,"normal-form finite injective bank");let Q=inspect(P);ck(!Q.bad.length&&Q.count[1]===7&&Q.count[2]===7,"near-affine proper nonprojective bank");
 for(let t=0;t<4;t++){let T=[A[t],add(A[t],D1),add(A[t],D2)];for(let l of L.filter(x=>x.e.includes(21*t)))for(let j of l.e.filter(j=>j!==21*t)){let v=T.map(h=>dot(h,P[j])),w=v.find((_,i)=>l.S>>i&1);ck(w!==0n&&v.every((x,i)=>x===(l.S>>i&1?w:0n)),"local binary projective directions exact")}}
 normalBanks.push({A:A.map(x=>x.map(String)),D1:D1.map(String),D2:D2.map(String),det:String(det4(A)),P:P.map(x=>x.map(String)),count:Q.count})}
 // exact 2D grid plus-diagonal counterexample to naive endpoint coherence
let r=[-10n,-9n,-10n,7n],c=[10n,4n,3n,9n],Y=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>Q(Z(j-i),r[i]-c[j]))),X=Y.map((row,i)=>row.map(q=>qadd(Q(Z(i)),qmul(Q(r[i]),q))));
function rng(Qs){let a=Qs.slice().sort(cmp);return [a[0],a.at(-1)]}
let R=Y.map(rng),C=Array.from({length:4},(_,j)=>rng(Y.map(a=>a[j])));
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let [v,B] of [[r,R],[c,C]])if(v[i]!==v[j]){let z=Q(Z(j-i),v[i]-v[j]);ck(!(cmp(z,B[i][0])>=0&&cmp(z,B[i][1])<=0&&cmp(z,B[j][0])>=0&&cmp(z,B[j][1])<=0),"planar same-family segments disjoint")}
ck(C[2][1][0]===0n,"middle diagonal symbol endpoint in col2");let planar={r:r.map(String),c:c.map(String),X:X.map(a=>a.map(qfmt)),Y:Y.map(a=>a.map(qfmt)),R:R.map(a=>a.map(qfmt)),C:C.map(a=>a.map(qfmt))};

let Pairs=Array.from({length:64},()=>Array(64).fill(-1));for(let [i,l] of L.entries())for(let a of l.e)for(let b of l.e)if(a!==b){ck(Pairs[a][b]<0,"unique pair line");Pairs[a][b]=i}
let tri=0,same=0,longBySize=[0,0,0,0],perPair={};const pc=m=>[0,1,2].filter(k=>m>>k&1).length;
for(let a=0;a<64;a++)for(let b=a+1;b<64;b++)for(let c=b+1;c<64;c++){let ids=[Pairs[a][b],Pairs[a][c],Pairs[b][c]];if(ids.some(x=>x<0))continue;if(new Set(ids).size===1){same++;continue}ck(new Set(ids).size===3,"distinct combinatorial triangle lines");tri++;let S=ids.map(i=>L[i].S),max=Math.max(...S.map(pc)),ii=S.map(pc).indexOf(max);ck(S.map(pc).filter(x=>x===max).length===1&&max>=2,"unique long edge");let Ends=[[a,b,c],[a,c,b],[b,c,a]][ii],[u,v,w]=Ends,U=words[u],V=words[v],W=words[w],mask=S[ii];ck(U.every((x,k)=>mask>>k&1?(W[k]===x||W[k]===V[k]):W[k]===x)&&W.some((x,k)=>x!==U[k])&&W.some((x,k)=>x!==V[k]),"middle partial change");longBySize[max]++;let key=u+":"+v;perPair[key]=(perPair[key]??0)+1;ck(perPair[key]<=2**max-2,"max choices per long edge")}
let graphTriangles={triples:tri,collinearTriples:same,longBySize,distinctLongEdges:Object.keys(perPair).length,planarRequired:118,planarUpper:12*3*2+3*6};
ck(tri===180&&same===244&&longBySize[2]===144&&longBySize[3]===36,"triangle census");

console.log(JSON.stringify({cuts,bad,charts,normalBanks,planar,graphTriangles,checks}));