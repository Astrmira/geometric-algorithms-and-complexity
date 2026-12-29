
function audit(Z){
const req=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),sub=(a,b)=>a.map((x,j)=>x-b[j]),norm=p=>dot(p,p),gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a};
function sqrt(n){let a=0n,b=1n<<BigInt(Math.ceil(n.toString(2).length/2)+1);while(b-a>1n){let c=(a+b)>>1n;if(c*c<=n)a=c;else b=c}return a}
function det(A){let n=A.length;if(n===1)return A[0][0];let B=A.map(r=>[...r]),d=1n,s=1n;
 for(let j=0;j<n-1;j++){let i=B.findIndex((r,k)=>k>=j&&r[j]!==0n);if(i<0)return 0n;if(i!==j){[B[i],B[j]]=[B[j],B[i]];s=-s}let p=B[j][j];for(let k=j+1;k<n;k++){for(let l=j+1;l<n;l++){let x=p*B[k][l]-B[k][j]*B[j][l];req(x%d===0n,"nonexact determinant");B[k][l]=x/d}B[k][j]=0n}d=p}return s*B[n-1][n-1]}
const n=16,all=1<<n,P=Z.P.map(p=>p.map(BigInt)),N=P.map(norm),pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
const Q4=comb(4),Q5=comb(5),T=comb(3),bank=new Map(),D=new Map();
for(let [I,m] of Q4){let d=det(I.map(i=>[1n,...P[i]]));req(d!==0n,"not generic");D.set(m,d)}
for(let [I,m] of Q5){
 let w=I.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n)),R=det(I.map(i=>[1n,...P[i],N[i]]));
 req(R===w.reduce((v,x,j)=>v+x*N[I[j]],0n),"independent norm residue");
 for(let s of [1n,-1n]){let p=0,q=0,v=0n,W=w.map(x=>s*x);for(let j=0;j<5;j++){if(W[j]>0n){p|=1<<I[j];v+=W[j]}else q|=1<<I[j]}let r=s*R;
  for(let [_,t] of T)if((p&t)===p&&!(q&t)){let C=bank.get(t);if(!C||r*C.den>C.num*v)bank.set(t,{num:r,den:v,I,W})}
 }
}
let signs={positive:0,negative:0,zero:0,disjoint:560-bank.size},primalChecks=0;
function center(t){
 let Z=bank.get(t),pos=Z.I.filter((i,j)=>Z.W[j]>0n),neg=Z.I.filter((i,j)=>Z.W[j]<0n),eq=[];
 // Keep equations with a common anchor on each side, as opposed to all cross pairs.
 for(let i of pos)eq.push({u:sub(P[i],P[neg[0]]),b:Z.den*(N[i]-N[neg[0]])-Z.num});
 for(let j of neg.slice(1))eq.push({u:sub(P[pos[0]],P[j]),b:Z.den*(N[pos[0]]-N[j])-Z.num});
 let rows=[];for(let a=0;a<eq.length&&!rows.length;a++)for(let b=a+1;b<eq.length&&!rows.length;b++)for(let c=b+1;c<eq.length;c++)if(det([eq[a].u,eq[b].u,eq[c].u])!==0n){rows=[eq[a],eq[b],eq[c]];break}
 req(rows.length===3,"missing independent equations");
 let A=rows.map(r=>r.u.map(x=>2n*Z.den*x)),d=det(A),c=[0,1,2].map(k=>det(A.map((r,i)=>r.map((x,j)=>j===k?rows[i].b:x))));
 if(d<0n){d=-d;c=c.map(x=>-x)}
 let h=P.map((p,i)=>d*N[i]-2n*dot(c,p)),u=null,l=null;
 for(let i=0;i<n;i++)if(t&(1<<i)){if(u===null||h[i]>u)u=h[i]}else if(l===null||h[i]<l)l=h[i];
 req((u-l)*Z.den===Z.num*d,"optimal gap primal/dual mismatch");
 for(let i=0;i<n;i++)if(t&(1<<i))for(let j=0;j<n;j++)if(!(t&(1<<j))){req((h[i]-h[j])*Z.den<=Z.num*d,"gap inequality");primalChecks++}
 let radiusNumerator=d*(u+l)+2n*norm(c);
 return {...Z,c,d,r2num:radiusNumerator};
}
for(let [m,z] of bank){center(m);signs[z.num>0n?"positive":z.num<0n?"negative":"zero"]++}
req(JSON.stringify(signs)===JSON.stringify(Z.reference.signs)&&primalChecks===Z.reference.primalChecks,"gap sign census");
const traces=T.map(x=>x[1]).filter(t=>!bank.has(t)||bank.get(t).num<0n),safe5=Q5.map(x=>x[1]).filter(m=>!traces.some(t=>(t&m)===t));
req(traces.length===Z.reference.traces&&JSON.stringify(safe5)===JSON.stringify(Z.reference.safe5),"reference catalogue");
let targets=new Set();for(let m of safe5)for(let t=m;t;t=(t-1)&m)if(pc[t]===3)targets.add(t);
let minimum=null;for(let t of targets){let v=bank.get(t);if(minimum===null||v.num*minimum.den<minimum.num*v.den)minimum={t,num:v.num,den:v.den};}
const M=Z.reference.minimumGap;req(minimum.t===M.target&&minimum.num*BigInt(M.denominator)===minimum.den*BigInt(M.numerator),"minimum normalized gap");
let C=center(minimum.t),rd=BigInt(M.centerDen);req(C.c.every((x,j)=>x*rd===BigInt(M.center[j])*C.d),"minimum center");
function catalogue(R){
 const N=R.map(norm),D=new Map(),V=R.map(p=>[1n,...p]);
 for(let [I,m] of Q4)D.set(m,det(I.map(i=>V[i])));
 let bad=new Uint8Array(all);
 function forbid(p,q){let k=pc[p];if(k===3){bad[p]=1;return}if(k>3||k===0)return;let rest=(all-1)^(p|q);
  if(k===2){for(let m=rest;m;m&=m-1)bad[p|(m&-m)]=1}
  else for(let [_,t] of T)if((t&p)===p&&!(t&q))bad[t]=1;
 }
 for(let [I,m] of Q5){
  let W=I.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n)),p=0,q=0,r=0n;
  for(let i=0;i<I.length;i++){if(W[i]>0n)p|=1<<I[i];else if(W[i]<0n)q|=1<<I[i];r+=W[i]*N[I[i]]}
  if(!p&&!q)continue;if(r>=0n)forbid(p,q);if(r<=0n)forbid(q,p)
 }
 let t=T.map(x=>x[1]).filter(m=>!bad[m]),s=Q5.reduce((z,[_,m])=>z+(!t.some(x=>(x&m)===x)?1:0),0);
 return {traces:t.length,score:s};
}
let hist={},min=Infinity,physicalSigns=0,seen=new Set(),Q=1000000n;
for(let W of Z.corrections.controls){
 let t=W.t;req(targets.has(t)&&!seen.has(t),"unexpected correction target");seen.add(t);let R=center(t),P2=[],ks=[];
 for(let i=0;i<n;i++){
  let v=P[i].map((x,j)=>x*R.d-R.c[j]),N=norm(v),k=Q,w=Boolean(t&(1<<i));
  if(w&&2n*N>=R.r2num)k=sqrt((Q*Q*R.r2num-1n)/(2n*N));
  if(!w&&2n*N<=R.r2num){req(N>0n,"zero outside radius");k=sqrt(Q*Q*R.r2num/(2n*N))+1n}
  req((2n*k*k*N<Q*Q*R.r2num)===w&&2n*k*k*N!==Q*Q*R.r2num,"new strict physical triple");physicalSigns++;
  P2.push(v.map((x,j)=>Q*R.c[j]+k*x));ks.push(String(k));
 }
 let d=P2.flat().reduce((s,x)=>gcd(s,x),0n);if(d>1n)P2=P2.map(p=>p.map(x=>x/d));
 req(new Set(P2.map(p=>p.join(","))).size===16,"coincident");
 let S=catalogue(P2);req(S.score===W.score&&S.traces===W.traces,"exact corrected catalogue differs");
 if(t===Z.corrections.first.t)req(JSON.stringify(ks)===JSON.stringify(Z.corrections.first.ks)&&JSON.stringify(P2.map(p=>p.map(String)))===JSON.stringify(Z.corrections.first.physicalP),"explicit radial witness");
 hist[S.score]=(hist[S.score]||0)+1;min=Math.min(min,S.score);
}
req(seen.size===targets.size&&seen.size===Z.corrections.count&&min===Z.corrections.min&&Object.entries(hist).every(([k,v])=>Z.corrections.hist[k]===v)&&Object.entries(Z.corrections.hist).every(([k,v])=>hist[k]===v),"corrected stock census");
return {signs,primalChecks,referenceTriples:traces.length,referenceSafe5:safe5.length,minimumGapTarget:minimum.t,correctedStocks:seen.size,physicalSigns,minimumCorrectedSafe5:min,hist};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));