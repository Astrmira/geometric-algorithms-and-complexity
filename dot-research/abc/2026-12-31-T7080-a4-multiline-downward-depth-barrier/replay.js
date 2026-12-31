function main(){
let stats={asserts:0,lineBanks:0,lineSlopeSamples:0,lineSinglePairChecks:0,upperHullVertexChecks:0,globalBanks:0,globalSlopeSamples:0,globalPairChecks:0,r3Banks:0,stabilityChecks:0,parallelBanks:0,nonparallelBanks:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)},Z=R(0),O=R(1);
let seed=414519;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function uniq(A){A.sort(rc);return A.filter((x,i)=>!i||rc(A[i-1],x)!==0)}
function reps(A){if(!A.length)return[Z];let out=[ad(A[0],R(-1))];for(let i=1;i<A.length;i++)out.push(dv(ad(A[i-1],A[i]),R(2)));out.push(ad(A.at(-1),O));return out}
function depth(P,scores,mins){
 let n=P.length,ids=P.map((_,i)=>i).sort((a,b)=>cmp(scores[a],scores[b])||a-b),rank=Array(n),w=0;
 for(let i=0;i<n;){let j=i+1;while(j<n&&scores[ids[j]]===scores[ids[i]])j++;for(let k=i;k<j;k++)w+=P[ids[k]].w;for(let k=i;k<j;k++)rank[ids[k]]=w;i=j}
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)mins[i][j]=Math.min(mins[i][j],Math.max(rank[i],rank[j]))
}
function summary(P,M){let s=Math.max(...P.map((_,i)=>M[i][i])),d=P.length===1?s:Math.max(...P.flatMap((_,i)=>P.slice(i+1).map((_,j)=>M[i][i+j+1])));return{s,d}}
function lineDepth(P){
 let n=P.length,M=Array.from({length:n},()=>Array(n).fill(Infinity)),A=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(P[i].t!==P[j].t)A.push(R(P[i].z-P[j].z,P[i].t-P[j].t));
 let u=uniq(A),samples=reps(u).concat(u);for(let a of samples){let sc=P.map(r=>r.z*a[1]-r.t*a[0]);depth(P,sc,M);stats.lineSlopeSamples++}
 let W=P.reduce((s,r)=>s+r.w,0),group=new Map;for(let p of P){let t=p.t.toString(),q=group.get(t);if(q){q.w+=p.w;if(p.z>q.z){q.z=p.z;q.id=P.indexOf(p)}}else group.set(t,{t:p.t,z:p.z,w:p.w,id:P.indexOf(p)})}
 let G=[...group.values()].sort((a,b)=>cmp(a.t,b.t)),omega=Math.min(...G.map(p=>p.w)),H=[];
 function ori(a,b,c){return(b.t-a.t)*(c.z-a.z)-(b.z-a.z)*(c.t-a.t)}
 for(let v of G){while(H.length>=2&&ori(H.at(-2),H.at(-1),v)>=0n)H.pop();H.push(v)}
 let pref=H.map(v=>G.filter(r=>r.t<=v.t).reduce((s,r)=>s+r.w,0)),suf=H.map(v=>G.filter(r=>r.t>=v.t).reduce((s,r)=>s+r.w,0));
 for(let i=0;i<H.length;i++){let v=H[i];ass(M[v.id][v.id]===Math.min(pref[i],suf[i]),"upper chain single exact");stats.upperHullVertexChecks++}
 for(let i=0;i+1<H.length;i++){let u=H[i].id,v=H[i+1].id;ass(M[Math.min(u,v)][Math.max(u,v)]===Math.min(suf[i],pref[i+1]),"adjacent upper chain pair exact");stats.upperHullVertexChecks++}
 let {s,d}=summary(P,M);ass(s+d>=W+omega,"line pair-single bound");stats.lineBanks++;stats.lineSinglePairChecks+=n*(n+1)/2;return{s,d,W,omega}
}
for(let b=0;b<260;b++){
 let n=1+b%12,P=[];for(let i=0;i<n;i++)P.push({t:BigInt(Number(rand()%9)-4),z:BigInt(Number(rand()%31)-15),w:1+Number(rand()%9)});lineDepth(P)
}
function globalDepth(P){
 let n=P.length,M=Array.from({length:n},()=>Array(n).fill(Infinity)),Ax=[],L=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let A=P[i].x-P[j].x,B=P[i].y-P[j].y,C=P[i].z-P[j].z;
  if(B===0n){if(A!==0n)Ax.push(R(C,A))}else L.push({A,B,C})
 }
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  let p=L[i],q=L[j],d=p.A*q.B-q.A*p.B;if(d)Ax.push(R(p.C*q.B-q.C*p.B,d))
 }
 for(let a of reps(uniq(Ax))){
  let B=uniq(L.map(q=>R(q.C*a[1]-q.A*a[0],q.B*a[1])));
  for(let b of reps(B)){
   let scores=P.map(r=>r.z*a[1]*b[1]-r.x*a[0]*b[1]-r.y*b[0]*a[1]);depth(P,scores,M);stats.globalSlopeSamples++
  }
 }
 // Every finite cap trace can be strictified by raising its intercept and
 // then moving slope off equality lines, so open-cell samples suffice.
 let d=summary(P,M).d;ass(Number.isFinite(d),"no global pair depth");stats.globalPairChecks+=n*(n-1)/2;return d
}
for(let b=0;b<26;b++){
 let r=2+b%3,groups=[],P=[],parallel=b%2===0;
 for(let i=0;i<r;i++){
  let G=[],n=2+((b+i)%2);for(let j=0;j<n;j++){
   let t=BigInt(j===0?-2:j===1?2:0),z=BigInt(Number(rand()%41)-20),w=1+Number(rand()%6),x=BigInt(i*3),y=t;
   if(!parallel){x+=t*BigInt(i%2?1:-1);y=BigInt(i*2)+t*BigInt(1+i%3)}
   let q={t,z,w,x,y};G.push(q);P.push(q)
  }groups.push(G)
 }
 let rows=groups.map(lineDepth),W=rows.reduce((s,r)=>s+r.W,0),om=rows.reduce((s,r)=>s+r.omega,0),D=globalDepth(P);
 for(let a of rows){ass(a.d<=D&&a.s<=D&&2*D>=a.W+a.omega,"global local group bound")}
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){ass(D>=rows[i].s+rows[j].s&&3*D>=rows[i].W+rows[i].omega+rows[j].W+rows[j].omega,"global cross group bound")}
 ass(3*r*D>=2*(W+om),"multi-line global bound");
 if(r===3){
  stats.r3Banks++;let ep9=9*D-2*W;ass(ep9>=0&&2*om<=ep9,"omega stability");
  for(let a of rows){ass(3*a.W>=W-ep9&&3*a.W<=W+2*ep9,"mass stability");ass(9*a.s>=W-4*ep9+9*om&&9*a.s<=W+5*ep9-9*om,"single depth stability");ass(9*a.d>=2*W-8*ep9+18*om&&a.d<=D,"pair depth stability");stats.stabilityChecks+=3}
  let slack=rows.reduce((s,a)=>s+a.s+a.d-a.W-a.omega,0);ass(2*slack<=ep9-2*om,"aggregate line slack");stats.stabilityChecks++
 }
 stats.globalBanks++;if(parallel)stats.parallelBanks++;else stats.nonparallelBanks++
}
return{stats}
}
console.log(JSON.stringify(main(),null,2));