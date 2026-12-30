// Fixed dense-L actual full-support rank3 reservoir controls.
// Exact full exterior risk table (finite diagnostic), predeclared seeded KM sample prefixes.
// Original-row verification of actual sampled legal words, no raw or generic proof from samples.
"use strict";
const mod=x=>((x%3)+3)%3,z=d=>Array(d).fill(0),add=(a,b)=>a.map((x,i)=>mod(x+b[i])),sub=(a,b)=>a.map((x,i)=>mod(x-b[i])),scale=(a,c)=>a.map(x=>mod(x*c)),key=a=>a.join(""),dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
function pivot(v){return v.findIndex(x=>x!==0);}
function reduce(v,B){let u=v.slice();for(const w of B){let x=u[pivot(w)];if(x)u=sub(u,scale(w,x));}return u;}
function basis(vs){const B=[];for(const v of vs){let u=reduce(v,B),p=pivot(u);if(p<0)continue;if(u[p]===2)u=scale(u,2);for(let i=0;i<B.length;i++)if(B[i][p])B[i]=sub(B[i],scale(u,B[i][p]));B.push(u);B.sort((a,b)=>pivot(a)-pivot(b));}return B;}
const inSpan=(v,B)=>pivot(reduce(v,B))<0,bkey=B=>B.map(key).join("|");
function nullspace(A,n){const B=basis(A),ps=B.map(pivot),out=[];for(let j=0;j<n;j++)if(!ps.includes(j)){let v=z(n);v[j]=1;for(let i=B.length-1;i>=0;i--)v[ps[i]]=mod(-dot(B[i],v));out.push(v);}return out;}
function lin(B,a){return B.reduce((v,w,i)=>add(v,scale(w,a[i])),z(B[0].length));}
function coords(v,B){
 const P=[];for(let i=0;i<B.length;i++){let u=B[i].slice(),a=z(B.length);a[i]=1;
  for(const [w,c]of P){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=sub(a,scale(c,x));}}
  if(pivot(u)<0)throw Error("dependent coords");if(u[pivot(u)]===2){u=scale(u,2);a=scale(a,2);}
  P.push([u,a]);P.sort((a,b)=>pivot(a[0])-pivot(b[0]));
 }
 let u=v.slice(),a=z(B.length);for(const [w,c]of P){let x=u[pivot(w)];if(x){u=sub(u,scale(w,x));a=add(a,scale(c,x));}}
 return pivot(u)<0?a:null;
}
function all(d,p=3){let a=[[]];for(let i=0;i<d;i++)a=a.flatMap(v=>Array.from({length:p},(_,x)=>[...v,x]));return a;}


const E=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]],res3=all(3),idx=a=>a.reduce((s,b)=>s*3+b,0),modes=Array.from({length:64},(_,m)=>Array.from({length:6},(_,j)=>m>>j&1)),FIB=res3.map(t=>modes.filter(x=>key(x.reduce((s,b,j)=>b?add(s,E[j]):s,z(3)))===key(t)));
if(FIB.some(v=>!v.length))throw Error("full reserve fibers");
function combos(J,k,cb,start=0,p=[]){if(!k){cb(p);return;}for(let a=start;a<=J.length-k;a++)combos(J,k-1,cb,a+1,[...p,J[a]]);}
function support(vs,r){let S=new Map([["0".repeat(r),z(r)]]);for(const M of vs){const T=new Map();for(const u of S.values())for(const v of M){const t=add(u,v);T.set(key(t),t);}S=T;}return S;}
function RNG(seed){let s=seed>>>0;return k=>{const lim=0x100000000-(0x100000000%k);while(true){s^=s<<13;s^=s>>>17;s^=s<<5;s>>>=0;if(s<lim)return s%k;}};}
const cos=[2,-1,-1],pow=[[1,0],[0,1],[-1,-1]];
function run(n){
 const d=4*n,q=d+1,r=3*n,unit=[1,...z(d)],zero=z(q),logical=new Map(),rows=[],XN=[],YN=[],Zs=[];
 const plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),comp=a=>minus(unit,a),neg=a=>a.map(x=>-x),put=(t,v)=>{if(logical.has(t))throw Error("dup");logical.set(t,v);return t;},axis=i=>{let a=z(q);a[i+1]=1;return a;};
 for(const [j,v]of [["F",unit],["a",zero],["b",zero],["c",zero],["Z",zero],["z",zero]])put(j,v);
 rows.push(["F","a","b"],["F","a","c"],["F","b","c"],["F","Z","z"]);
 for(let i=0;i<n;i++)Zs.push(put("Z"+i,axis(i)));
 const L=Zs.reduce((s,j)=>plus(s,logical.get(j)),zero),LP=put("L",L),LM=put("Lm",neg(L));
 const XX=[];
 for(let i=0;i<n;i++){const v=Array(6);for(const [j,k]of [[2,0],[4,1],[5,2]])v[j]=axis(n+3*i+k);v[0]=minus(minus(axis((i+1)%n),v[2]),v[4]);v[1]=minus(minus(axis(i),v[2]),v[5]);v[3]=minus(minus(L,v[4]),v[5]);XX.push(v);for(let j=0;j<6;j++)XN.push(put("X"+(6*i+j),v[j]));}
 function signed(terms,id){let s=zero,old="Z";for(let k=0;k<terms.length;k++){const [t,sign]=terms[k],u=logical.get(t),ss=sign===1?plus(s,u):minus(s,u),next=k+1===terms.length?"Z":put("S"+id+"_"+k,ss),c=put("C"+id+"_"+k,comp(plus(sign===1?s:ss,u)));if(next==="Z"&&ss.some(Boolean))throw Error("sum identity");if(sign===1)rows.push([old,t,c],[next,c,"Z"]);else rows.push([next,t,c],[old,c,"Z"]);s=ss;old=next;}}
 for(let i=0;i<n;i++)for(let h=0;h<3;h++){const terms=[];for(let j=0;j<6;j++)if(E[j][h])terms.push([XN[6*i+j],1]);terms.push([h===0?LP:h===1?Zs[i]:Zs[(i+1)%n],-1]);signed(terms,i+"_"+h);}
 signed([...Zs.map(t=>[t,1]),[LP,-1]],"global");signed([[LP,1],[LM,1]],"neg");
 const sourceM=rows.length,pad=2048;for(const u of [LP,LM])for(let j=0;j<pad;j++){const p=put("P"+u+"_"+j,comp(logical.get(u)));rows.push([u,"Z",p]);}
 const M=rows.length,phys=[],tags=[],materials=[],clones=new Map([...logical.keys()].map(j=>[j,[]])),occ=new Map([...logical.keys()].map(j=>[j,[]])),mat=v=>{materials.push(v);return materials.length-1;};
 for(let a=0;a<rows.length;a++){const row=rows[a],tag=a>=sourceM?1:0;for(const t of row)occ.get(t).push(tag);for(let j=0;j<3;j++){phys.push(row.map(t=>{const v=mat(logical.get(t));clones.get(t).push(v);return v;}));tags.push(tag);}}
 for(const [a,C]of clones){const e=C.length/3,v=logical.get(a);if(occ.get(a).length!==e)throw Error("occ");for(let j=0;j<e;j++)for(let k=0;k<2;k++){const T=k?[C[3*j],C[3*((j+1)%e)+1],C[3*((j+1)%e)+2]]:C.slice(3*j,3*j+3),p=mat(zero),w=mat(comp(v));for(const c of T){phys.push([c,p,w]);tags.push(occ.get(a)[j]);}}}
 const N=phys.length;if(N!==21*M||sourceM!==26*n+10||tags.reduce((s,v)=>s+v,0)!==42*pad||materials.length!==N||phys.some(r=>new Set(r).size!==3)||new Set(phys.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("proper");
 const degree=z(N),owners=Array.from({length:N},()=>[]);for(let j=0;j<N;j++)for(const v of phys[j]){degree[v]++;owners[v].push(j);}if(degree.some(x=>x!==3))throw Error("cubic");
 const seen=new Set([0]),stack=[0];while(stack.length){const a=stack.pop();for(const v of phys[a])for(const k of owners[v])if(!seen.has(k)){seen.add(k);stack.push(k);}}if(seen.size!==N)throw Error("connected");
 for(const row of phys)for(let j=0;j<q;j++)if(row.reduce((s,v)=>s+materials[v][j],0)!==(j===0?1:0))throw Error("actual integer identity");
 const actual=materials.map(v=>v.map(mod)),names=[...XN,...Zs],labels=names.map(t=>logical.get(t).map(mod)),U=labels.map(v=>basis([unit,v])),pool=XN.map((_,i)=>i),ext=Zs.map((_,i)=>pool.length+i);
 if(basis(U.flat()).length!==q||U.some(v=>v.length!==2))throw Error("scope ranks");
 const menu=U.map((V,j)=>all(2).filter(l=>dot(l,coords(unit,V))===1&&(j>=pool.length||dot(l,coords(labels[j],V))<2)).sort((a,b)=>dot(a,coords(labels[j],V))-dot(b,coords(labels[j],V))));if(menu.some((M,j)=>M.length!==(j>=pool.length?3:2)))throw Error("actual mode");
 const LJ=U.map(V=>{const B=[unit],L=[];for(const v of V)if(!inSpan(v,basis(B))){B.push(v);L.push(v);}return L;}),cols=LJ.flat(),offs=LJ.map((_,j)=>LJ.slice(0,j).reduce((s,L)=>s+L.length,0)),ker=nullspace(Array.from({length:q-1},(_,i)=>cols.map(v=>v[i+1])),cols.length),rhs=ker.map(a=>{const v=lin(cols,a);if(v.slice(1).some(Boolean))throw Error("K offset");return v[0];});
 const con=menu.map((M,j)=>M.map(l=>ker.map(a=>LJ[j].reduce((s,v,i)=>mod(s+a[offs[j]+i]*dot(l,coords(v,U[j]))),0)))),ref=con.map(M=>M[0]),target=ref.reduce((a,b)=>sub(a,b),rhs.slice()),dif=con.map((M,j)=>M.map(a=>sub(a,ref[j]))),DD=basis(dif.flat()),delta=DD.length;if(delta!==r||ker.length!==r||target.some(Boolean))throw Error("syndrome rank");
 const dv=dif.map(M=>M.map(v=>coords(v,DD))),poolv=pool.map(j=>dv[j][1]);if(basis(poolv).length!==r)throw Error("pool span");
 const spaces=new Map();for(let k=1;k<=3;k++)combos(pool,k,J=>{const B=basis(J.map(j=>poolv[j]));if(B.length===k)spaces.set(bkey(B),B);});
 let candidates=[],tests=0;for(const B of spaces.values()){const J=pool.filter(j=>inSpan(poolv[j],B)),b=B.length;if(J.length<Math.ceil(b*Math.log2(3)))continue;for(let k=Math.ceil(b*Math.log2(3));k<=Math.min(6,J.length);k++)combos(J,k,L=>{tests++;if(support(L.map(j=>dv[j].map(v=>coords(v,B))),b).size===3**b)candidates.push({J:L,B});});}
 candidates.sort((a,b)=>a.J[0]-b.J[0]||a.J.length-b.J.length);const G=[],W=[],used=new Set();for(const g of candidates)if(g.J.every(j=>!used.has(j))&&basis([...W,...g.B]).length===W.length+g.B.length){W.push(...g.B);g.J.forEach(j=>used.add(j));G.push(g);}
 if(W.length!==r||G.length!==n||used.size!==pool.length||G.some((g,i)=>g.J.some((j,k)=>j!==6*i+k)))throw Error("actual reserve grouping");
 const ec=ext.map(j=>dv[j].map(v=>coords(v,W))),Ls=[];let fiberChecks=0;
 for(let i=0;i<n;i++){const V=G[i].J.map(j=>coords(dv[j][1],W).slice(3*i,3*i+3)),B=[V[3],V[1],V[0]];for(let j=0;j<6;j++)if(key(coords(V[j],B))!==key(E[j]))throw Error("actual E maps");for(const t of res3){const F=modes.filter(x=>key(x.reduce((a,b,j)=>b?add(a,V[j]):a,z(3)))===key(lin(B,t)));if(FIB[idx(t)].length!==F.length||F.some(x=>!FIB[idx(t)].some(y=>key(x)===key(y))))throw Error("actual fiber support");fiberChecks++;}
  const A=Array.from({length:3},(_,h)=>ext.map((_,j)=>{const got=coords(scale(ec[j][1].slice(3*i,3*i+3),2),B)[h],expect=(h===0||h===1&&j===i||h===2&&j===(i+1)%n)?1:0;if(got!==expect)throw Error("actual dense residue map");return got;}));Ls.push(A);
 }
 const residueRank=Ls.reduce((s,A)=>s+basis(A).length,0),combinedRank=basis(Ls.flat()).length;if(residueRank!==3*n||combinedRank!==n)throw Error("large κ");
 // Dedup ORIGINAL rows by affine expressions and padding origin. Assign actual risk to exterior or one group.
 const grouped=new Map();for(let j=0;j<N;j++){const A=phys[j].map(v=>actual[v]).sort((a,b)=>key(a).localeCompare(key(b))),k=tags[j]+"|"+A.map(key).join("|");if(!grouped.has(k))grouped.set(k,{A,w:0,tag:tags[j]});grouped.get(k).w++;}
 const extRisk=[],local=Array.from({length:n},()=>[]);for(const o of grouped.values()){const S=Array.from({length:n},(_,i)=>i).filter(i=>o.A.some(a=>a.slice(1+n+3*i,1+n+3*i+3).some(Boolean)));if(S.length>1)throw Error("actual risk not one group");if(S.length){if(o.tag)throw Error("pad local");local[S[0]].push(o);}else extRisk.push(o);}
 function rr(o,z,x,i=-1){const a=o.A.map(v=>mod(v[0]+z.reduce((s,b,j)=>s+b*v[1+j],0)+(i>=0?x[2]*v[1+n+3*i]+x[4]*v[2+n+3*i]+x[5]*v[3+n+3*i]:0)));return o.w*Number(a.some(v=>v===2)||a.reduce((s,v)=>s+v,0)!==1);}
 const phases=all(n),D=[],scaleMean=12,meanNums=[];let supportCount=0n,localOracleChecks=0;
 for(const z0 of phases){const L=mod(z0.reduce((s,x)=>s+x,0)),t=Ls.map(A=>A.map(a=>dot(a,z0))),base=extRisk.reduce((s,o)=>s+rr(o,z0),0),padBad=extRisk.filter(o=>o.tag).reduce((s,o)=>s+rr(o,z0),0);if(padBad!==(L?15*pad:0)||base-padBad>21*sourceM)throw Error("actual pad risk identity");let p0=0,p1=0;for(const o of extRisk.filter(o=>o.tag)){const C=o.A.map(v=>mod(v[0]+z0.reduce((s,b,j)=>s+b*v[j+1],0))),w=C.reduce((s,b)=>s+(b===1?1:0),0);if(w===0)p0+=o.w;else if(w===1)p1+=o.w;else throw Error("pad after clamp overfull");}if(p0!==(L?15*pad:0)||p1!==42*pad-p0||2*21*sourceM>15*pad)throw Error("actual pad legal distribution");
  const A=t.map((v,i)=>FIB[idx(v)].map(x=>{const risk=local[i].reduce((s,o)=>s+rr(o,z0,x,i),0);localOracleChecks++;return {x,risk};}));const num=base*12+A.reduce((s,L)=>{if(12%L.length)throw Error("fiber denominator");return s+L.reduce((a,x)=>a+x.risk,0)*12/L.length;},0);
  if(num>12*N||num<0)throw Error("risk bounds");meanNums.push(num);supportCount+=A.reduce((s,L)=>s*BigInt(L.length),1n);D.push({z:z0,base,A,L,num});
 }
 const denom=12*N*phases.length,rootNum=meanNums.reduce((s,x)=>s+x,0),parts=(h,v)=>D.filter(a=>dot(h,a.z)===v),meanNum=L=>L.reduce((s,a)=>s+a.num,0),meanRaw=L=>[meanNum(L),12*N*L.length],mean=L=>meanNum(L)/(12*N*L.length),dense=z(n).map(()=>1),tau=.05,eps=.05,denseMeans=[0,1,2].map(v=>mean(parts(dense,v))),coord=[];
 for(let j=0;j<n;j++){const h=z(n);h[j]=1;for(let v=0;v<3;v++)coord.push({j,v,mean:mean(parts(h,v)),num:meanNum(parts(h,v)),h});}
 const best=coord.reduce((a,b)=>a.num<=b.num?a:b),denseRaw=[0,1,2].map(v=>meanRaw(parts(dense,v)));
 if(!(20*denseRaw[0][0]<=denseRaw[0][1]&&10*best.num>12*N*parts(best.h,best.v).length&&10*rootNum>denom))throw Error("strict hidden comparator means");
 // Exact full Fourier transform on FINITE small exterior for independent KM prefix energy diagnostic.
 const Co=[];for(const h of phases){let a=[0,0];for(let j=0;j<phases.length;j++){const w=pow[mod(-dot(h,phases[j]))];a[0]+=w[0]*meanNums[j];a[1]+=w[1]*meanNums[j];}Co.push(a);}
 const mag=Co.map(([a,b])=>BigInt(a)*BigInt(a)-BigInt(a)*BigInt(b)+BigInt(b)*BigInt(b)),den2=BigInt(denom)**2n;
 function energy(a){let u=0n;for(let j=0;j<phases.length;j++)if(a.every((v,i)=>phases[j][i]===v))u+=mag[j];return u;}
 const exactKm=[];let P=[[]];for(let j=1;j<=n;j++){const C=P.flatMap(a=>[0,1,2].map(v=>[...a,v]));P=C.filter(a=>energy(a)*4n*240n*240n>=3n*den2);exactKm.push({queried:C.length,kept:P.length});}
 if(!P.some(h=>key(h)===key(dense)))throw Error("theorem threshold exact KM misses dense");
 // Empirical predeclared stronger signal threshold theta=1/15, samples32768 per prefix.
 // This strict padded carrier analytically has |rhat(L)|>=15*pad/(3N)-21*sourceM/N >1/15.
 const samples=32768,thetaDen=15; if(!(thetaDen*(5*pad-21*sourceM)>N))throw Error("strong coefficient analytic bound");
 const rng=RNG(0x5a17c000+n),pickRisk=(z0,rng)=>{const e=D[idx(z0)];return e.base+e.A.reduce((s,L)=>s+L[rng(L.length)].risk,0);},sampleKM=[];let kept=[[]],maxDeviation=0,sampleCalls=0,accurate=0,totalPrefix=0;
 for(let j=1;j<=n;j++){const C=kept.flatMap(a=>[0,1,2].map(v=>[...a,v])),next=[];let trueKept=0;
  for(const a of C){let sum=0;for(let k=0;k<samples;k++){const y=Array.from({length:n-j},()=>rng(3)),x=Array.from({length:j},()=>rng(3)),xx=Array.from({length:j},()=>rng(3)),s=dot(a,sub(x,xx)),v=pickRisk([...x,...y],rng),w=pickRisk([...xx,...y],rng);sum+=cos[s]*v*w;}sampleCalls+=2*samples;totalPrefix++;if(!Number.isSafeInteger(sum))throw Error("exact sample aggregation");const keep=BigInt(sum)*BigInt(4*thetaDen*thetaDen)>=BigInt(3*2*samples)*BigInt(N)**2n,truth=Number(energy(a))/Number(den2),est=sum/(2*N*N*samples),dev=Math.abs(est-truth);maxDeviation=Math.max(maxDeviation,dev);const de=BigInt(sum)*den2-energy(a)*BigInt(2*samples)*BigInt(N)**2n,abs=de<0n?-de:de;if(abs*BigInt(4*thetaDen*thetaDen)<=den2*BigInt(2*samples)*BigInt(N)**2n)accurate++;if(energy(a)*4n*BigInt(thetaDen*thetaDen)>=3n*den2)trueKept++;if(keep)next.push(a);}
  if(next.length>2*thetaDen*thetaDen)throw Error("KM deterministic cap");kept=next;sampleKM.push({queried:C.length,kept:next.length,exactAtSameThreshold:trueKept});
 }
 const can=new Map();for(const h of kept){const j=pivot(h);if(j<0)continue;const v=h[j]===2?scale(h,2):h;can.set(key(v),v);}
 const candidates2=[];for(const h of can.values())for(let v=0;v<3;v++)candidates2.push({h,v,mean:mean(parts(h,v)),num:meanNum(parts(h,v))});
 const chosen=candidates2.length?candidates2.reduce((a,b)=>a.num<=b.num?a:b):null;const empiricalSuccess=!!chosen&&40*chosen.num<=3*12*N*parts(chosen.h,chosen.v).length;const exactNormals=new Map();for(const h of P){const j=pivot(h);if(j<0)continue;const v=h[j]===2?scale(h,2):h;exactNormals.set(key(v),v);}const exactCandidates=[];for(const h of exactNormals.values())for(let v=0;v<3;v++)exactCandidates.push({h,v,mean:mean(parts(h,v)),num:meanNum(parts(h,v))});const exactChosen=exactCandidates.reduce((a,b)=>a.num<=b.num?a:b);if(40*exactChosen.num>3*12*N*parts(exactChosen.h,exactChosen.v).length)throw Error("exact KM control misses low mean");
 // Actual concrete sample from root, best coordinate comparator and dense KM low-mean branch.
 function output(entries,seed){const rng=RNG(seed),a=entries[rng(entries.length)],chosen=a.A.map(L=>L[rng(L.length)]),X=chosen.flatMap(o=>o.x),phase=[1,...a.z,...chosen.flatMap(o=>[o.x[2],o.x[4],o.x[5]])];for(let j=0;j<6*n;j++)if(dot(logical.get(XN[j]).map(mod),phase)!==X[j])throw Error("actual sampled mode backfill");let syndrome=z(r);for(let j=0;j<6*n;j++)syndrome=add(syndrome,dv[j][X[j]]);for(let j=0;j<n;j++)syndrome=add(syndrome,dv[ext[j]][a.z[j]]);if(syndrome.some(Boolean))throw Error("actual sampled full relation");
  const y=actual.map(v=>dot(v,phase)),R=phys.filter(row=>row.some(j=>y[j]===2)||row.reduce((s,j)=>s+y[j],0)!==1).length;if(R!==a.base+chosen.reduce((s,o)=>s+o.risk,0))throw Error("actual oracle physical risk");const x=y.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const D=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||D>2*R)throw Error("legal");return {z:a.z,L:a.L,R,W:w,D,drop,originalRowsChecked:N};}
 const rootSample=output(D,0xbad10000+n),coordSample=output(parts(best.h,best.v),0xbad20000+n),denseSample=output(parts(exactChosen.h,exactChosen.v),0xbad30000+n),empiricalSample=empiricalSuccess?output(parts(chosen.h,chosen.v),0xbad30000+n):null;if(10*denseSample.R>N||empiricalSample&&10*empiricalSample.R>N)throw Error("actual low-mean acceptance");
 const known=materials.map(v=>v[0]);if(known.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+known[j],0)!==1))throw Error("known exact");
 const k=idx(dense),amp=Math.sqrt(Number(mag[k]))/denom;
 return {n,N,M,sourceRows:21*sourceM,padPerSign:pad,padFailureRows:15*pad,nonzeroLGuaranteedLegalDefectLower:15*pad,zeroLGuaranteedLegalDefectUpper:2*21*sourceM,canonicalGF3Dim:d,scopes:U.length,pool:pool.length,groups:G.length,spaces:spaces.size,supportTests:tests,syndromeRank:r,fiberChecks,residueRankSum:residueRank,combinedResidueRank:combinedRank,kappa:residueRank-combinedRank,afterDensePinKappa:Ls.reduce((s,A)=>s+basis([...A,dense]).length-1,0)-(combinedRank-1),rowExpressionGroups:grouped.size,externalExpressionGroups:extRisk.length,exteriorPhaseDiagnostics:phases.length,localOracleChecks,supportCount:String(supportCount),tau,eps,rootMean:rootNum/denom,rootMeanFraction:[rootNum,denom],denseMeans,denseMeanFractions:denseRaw,coordinateMeanRange:[Math.min(...coord.map(a=>a.mean)),Math.max(...coord.map(a=>a.mean))],bestCoordinate:{j:best.j,v:best.v,mean:best.mean},knownAnalyticHeavyLower:15*pad/(3*N)-21*sourceM/N,denseFourierAmplitude:amp,exactGenericKM:exactKm,exactGenericLeaves:P.length,empiricalThreshold:"1/15",samplesPerPrefix:samples,sampleKM,sampleCalls,accuratePrefixes:accurate,totalPrefix,maxDeviation,empiricalNormals:[...can.values()],empiricalSuccess,chosen,exactChosen,rootSample,coordSample,denseSample,empiricalSample,knownTargetRows:N};
}
return [run(4),run(6)];