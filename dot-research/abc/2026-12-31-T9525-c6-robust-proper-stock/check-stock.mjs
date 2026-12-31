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
 for(let l of L){let a=P[l.e[0]],b=P[l.e[1]],u=sub(scale(b.slice(0,3),a[3]),scale(a.slice(0,3),b[3]));ck(u.some(x=>x!==0n),"line endpoints distinct");for(let j of l.e.slice(2)){let p=P[j],v=sub(scale(p.slice(0,3),a[3]),scale(a.slice(0,3),p[3]));ck(cross(u,v).every(x=>x===0n),"all four points exactly collinear")}}
 let bad=[],pairs=0;for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){let a=bounds[i].e,b=bounds[j].e,common=a.filter(x=>b.includes(x)),x=homogeneousIntersection(P[a[0]],P[a[3]],P[b[0]],P[b[3]]);ck(!x?.collinear,"distinct supporting lines");let hits=!!x&&cmp(x.t,Q(0n))>=0&&cmp(x.t,Q(1n))<=0&&cmp(x.z,Q(0n))>=0&&cmp(x.z,Q(1n))<=0;
 if(hits!==!!common.length)bad.push([i,j,common,hits]);if(common.length)ck(common.length===1,"linear hypergraph");pairs++}
 if(requireProper)ck(!bad.length,"actual full proper segment arrangement");
 let count=[];for(let t=0;t<4;t++)count.push(L.map((l,i)=>l.e.includes(21*t)&&bounds[i].e[0]!==21*t&&bounds[i].e[3]!==21*t).filter(x=>x).length);
 return {bounds:bounds.map(x=>x.e),bad,count,pairs}
}
function det4(A){return A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(...A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function meet(A){return norm(Array.from({length:4},(_,j)=>(j%2?-1n:1n)*det(...A.map(r=>r.filter((_,k)=>k!==j)))))}

let RR=[0n,321867n,880733n,1000000n],KK=[[794644n,254250n,-48894n],[747775n,152423n,-20706n],[162005n,-383073n,508237n],[155673n,-399272n,563714n]],AA=KK.map(x=>x.reduce((s,y)=>s+y,0n));
let A0=KK.map((x,i)=>[1n,-x[1],-x[2],-RR[i]]),P=words.map(([i,j,k])=>meet([A0[Number(i)],add(A0[Number(j)],[0n,AA[Number(j)],0n,0n]),add(A0[Number(k)],[0n,0n,AA[Number(k)],0n])]));
ck(P.every(x=>x[3])&&new Set(P.map(x=>x.join())).size===64,"K-bank labels finite distinct");
let bank=inspect(P,false),cubes=[];
for(let s=0;s<4;s++)for(let t=s+1;t<4;t++){
 let signs=[],Mvals=[];
 for(let mask=0;mask<8;mask++){let label=[0,1,2].map(i=>mask>>i&1?s:t),p=P[16*label[0]+4*label[1]+label[2]],M=KK[t].reduce((a,x,i)=>a+(mask>>i&1?x:KK[s][i]),0n),Lt=qsub(Q(dot(A0[t],p),AA[t]*p[3]),Q(dot(A0[s],p),AA[s]*p[3]));ck(M!==0n&&cmp(Lt,Q(RR[s]-RR[t],M))===0,"exact K formula");
 signs.push(sg(M));Mvals.push(String(M));
 }
 let n=signs.filter(x=>x<0).length;ck(n<=1||n>=7,"all six binary-cube cuts legal");cubes.push({s,t,signs,Mvals})}
ck(bank.count.every(c=>c<7)&&bank.bad.length===0,"proper stock no seven-straddle");
console.log(JSON.stringify({r:RR.map(String),K:KK.map(x=>x.map(String)),A:AA.map(String),P:P.map(x=>x.map(String)),bank,cubes,checks}));
