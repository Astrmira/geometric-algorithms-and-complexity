// Deterministic heavy Fourier products/collision nullity on fixed dense actual carriers.
// No full exterior phase scan: independent per-row profile Fourier oracle and exact CE.
// Abstract multi-factor collision/pruning verification below.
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

const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
const er=(a,b,d=1n)=>{const g=gcd(gcd(a,b),d)||1n;return [a/g,b/g,d/g];},e0=er(0n,0n),e1=er(1n,0n),epow=[e1,er(0n,1n),er(-1n,-1n)];
const ea=(a,b)=>er(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),em=(a,b)=>er(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1],a[2]*b[2]),es=(a,k,d=1n)=>er(a[0]*k,a[1]*k,a[2]*d),nonzero=a=>a[0]||a[1],eqE=(a,b)=>a[0]*b[2]===b[0]*a[2]&&a[1]*b[2]===b[1]*a[2],lessE=(a,b)=>a[0]*b[2]<b[0]*a[2],magNum=a=>a[0]*a[0]-a[0]*a[1]+a[1]*a[1],heavy=(a,t)=>magNum(a)*t[2]*t[2]>=t[0]*t[0]*a[2]*a[2],fnum=a=>Number(a[0])/Number(a[2]);
const riskFourier=all(2).filter(k=>k.every(v=>v<3)).map(k=>{let s=e0;for(const v of all(2))if(v[0]>1||v[1]>1||mod(1-v[0]-v[1])>1)s=ea(s,epow[mod(-dot(v,k))]);return es(s,1n,9n);});
function affineChart(pins,n){const A=pins.map(o=>[...o.h,o.v]);let row=0,ps=[];for(let j=0;j<n;j++){let h=row;while(h<A.length&&!A[h][j])h++;if(h===A.length)continue;[A[h],A[row]]=[A[row],A[h]];if(A[row][j]===2)A[row]=scale(A[row],2);for(let i=0;i<A.length;i++)if(i!==row&&A[i][j])A[i]=sub(A[i],scale(A[row],A[i][j]));ps.push(j);row++;}if(row!==pins.length)throw Error("independent affine pins");const z0=z(n),free=Array.from({length:n},(_,i)=>i).filter(i=>!ps.includes(i));for(let i=0;i<row;i++)z0[ps[i]]=A[i][n];const T=free.map(j=>{const v=z(n);v[j]=1;for(let i=0;i<row;i++)v[ps[i]]=mod(-A[i][j]);return v;});return {z0,T,dim:T.length,project:h=>T.map(v=>dot(h,v))};}
function supportData(entries,dim){if(!entries.length)return {entries,B:[],offset:z(dim),map:new Map()};const offset=entries[0].v,B=basis(entries.map(o=>sub(o.v,offset)));return {entries,B,offset,map:new Map(entries.map(o=>[key(o.v),o.c]))};}
function solveCols(cols,b){if(!cols.length)return b.some(Boolean)?null:{p:[],K:[]};const B=[],ids=[];for(let i=0;i<cols.length;i++)if(!inSpan(cols[i],basis(B))){B.push(cols[i]);ids.push(i);}const c=B.length?coords(b,B):b.some(Boolean)?null:[];if(c===null)return null;const p=z(cols.length);ids.forEach((i,j)=>p[i]=c[j]);const K=nullspace(Array.from({length:b.length},(_,j)=>cols.map(v=>v[j])),cols.length);return {p,K};}
function factorTerm(w,ell,F){if(F.some(f=>!f.entries.length)||!nonzero(w))return null;const cols=F.flatMap(f=>f.B),k=cols.length-basis(cols).length,off=F.reduce((s,f)=>add(s,f.offset),ell.slice());return {w,ell,F,cols,k,off};}
function termCoeff(t,u,stats=null){const sol=solveCols(t.cols,sub(u,t.off));if(!sol)return e0;if(sol.K.length!==t.k)throw Error("actual kernel dimension");let C=e0;for(const a of all(sol.K.length)){if(stats)stats.freqSolutions++;const x=sol.K.length?add(sol.p,lin(sol.K,a)):sol.p;let off=0,v=e1;for(const f of t.F){const y=f.B.length?add(f.offset,lin(f.B,x.slice(off,off+f.B.length))):f.offset;off+=f.B.length;const c=f.map.get(key(y));if(!c){v=e0;break;}v=em(v,c);}C=ea(C,v);}return em(C,t.w);}
function largeProducts(t,theta,stats){const threshold=es(theta,1n,3n**BigInt(t.k));let S=[{v:t.ell,c:e1}];for(const f of t.F){const D=[];for(const a of S)for(const b of f.entries){stats.productTests++;const c=em(a.c,b.c);if(heavy(c,threshold))D.push({v:add(a.v,b.v),c});}S=D;stats.maxLive=Math.max(stats.maxLive,S.length);if(BigInt(S.length)*threshold[0]*threshold[0]>threshold[2]*threshold[2])throw Error("Parseval prefix cap");}
 return S.map(a=>a.v);}
function exactLocalDFT(Y,X,c,groupPin){const V=X.map(t=>{const L=groupPin===undefined?FIB[idx(t)]:[groupPin];if(!L.every(x=>FIB[idx(t)].some(y=>key(y)===key(x))))throw Error("actual restricted fiber");let s=e0;for(const x of L)s=ea(s,epow[dot(c,x)]);return es(s,1n,BigInt(L.length));});return Y.map(a=>es(V.reduce((s,v,j)=>ea(s,em(v,epow[mod(-dot(a,Y[j]))])),e0),1n,BigInt(Y.length)));}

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

 // Row-expression char factor acquisition from actual coefficient forms.
 const OR=[...grouped.values()],rowTerms=[],merged=new Map();for(const o of OR){const a=o.A[0],b=o.A[1],s=Array.from({length:n},(_,i)=>i).filter(i=>o.A.some(v=>v.slice(1+n+3*i,1+n+3*i+3).some(Boolean)));if(s.length>1)throw Error("one group readout");rowTerms.push({a,b,i:s.length?s[0]:-1,w:o.w,tag:o.tag});
  for(let j=0;j<9;j++){const w=riskFourier[j];if(!nonzero(w))continue;const [x,y]=all(2)[j],A=a.map((v,h)=>mod(x*v+y*b[h])),ell=A.slice(1,1+n),F=[];for(let i=0;i<n;i++){const c=z(6);c[2]=A[1+n+3*i];c[4]=A[2+n+3*i];c[5]=A[3+n+3*i];if(c.some(Boolean))F.push({i,c});}if(F.length>1)throw Error("one group char");const wt=em(es(w,BigInt(o.w),BigInt(N)),epow[A[0]]),k=key(ell)+"|"+F.map(o=>o.i+":"+key(o.c)).join("|");if(!merged.has(k))merged.set(k,{ell,F,w:e0});const t=merged.get(k);t.w=ea(t.w,wt);}
 }
 const baseTerms=[...merged.values()].filter(t=>nonzero(t.w)),stats={contexts:0,termsCompiled:0,tables:0,maxKappa:0,rootTermMaxKappa:0,maxTableRank:0,productTests:0,maxLive:0,rawCandidates:0,heavyVerified:0,freqSolutions:0,coefficientChecks:0,directProfileRows:0,meanChecks:0,cePartitions:0,externalScan:0,maxJointRank:0};
 function build(pins,mpins){
  stats.contexts++;const A=affineChart(pins,n),P=Ls.map(L=>{const C=L.map(A.project),B=basis(C),off=L.map(v=>dot(v,A.z0)),V=C.map(v=>B.length?coords(v,B):[]),Y=all(B.length),X=Y.map(y=>add(off,V.map(v=>dot(v,y))));return {C,B,off,V,Y,X};}),cache=Array.from({length:n},()=>new Map());
  function get(i,c){const k=key(c);if(cache[i].has(k))return cache[i].get(k);const g=P[i],A=exactLocalDFT(g.Y,g.X,c,mpins[i]),entry=A.flatMap((a,j)=>nonzero(a)?[{c:a,v:g.B.length?lin(g.B,g.Y[j]):z(P[i].C[0].length)}]:[]),D=supportData(entry,P[i].C[0].length);
   let mass=e0;for(const o of entry)mass=ea(mass,er(magNum(o.c),0n,o.c[2]*o.c[2]));if(lessE(e1,mass))throw Error("local Parseval norm cap");stats.tables++;stats.maxTableRank=Math.max(stats.maxTableRank,D.B.length);cache[i].set(k,D);return D;}
  const terms=[];for(const t of baseTerms){const ell=A.project(t.ell),w=em(t.w,epow[dot(t.ell,A.z0)]),F=t.F.map(o=>get(o.i,o.c)),s=factorTerm(w,ell,F);if(s){terms.push(s);stats.maxKappa=Math.max(stats.maxKappa,s.k);}}
  stats.termsCompiled+=terms.length;return {A,P,terms,mpins};
 }
 // Independent exact Fourier coefficient by each actual row's joint affine profile, no exterior enumeration.
 function direct(C,u){
  const {A,P,mpins}=C;let total=e0;
  for(const row of rowTerms){const {a,b,i,w}=row,a0=mod(a[0]+dot(a.slice(1,1+n),A.z0)),b0=mod(b[0]+dot(b.slice(1,1+n),A.z0)),aN=A.project(a.slice(1,1+n)),bN=A.project(b.slice(1,1+n)),J=basis([aN,bN,u,...(i>=0?P[i].C:[])]),ac=J.length?coords(aN,J):[],bc=J.length?coords(bN,J):[],uc=J.length?coords(u,J):[],ts=i>=0?P[i].C.map(v=>J.length?coords(v,J):[]):[],Y=all(J.length);stats.maxJointRank=Math.max(stats.maxJointRank,J.length);let s=e0;
   for(const y of Y){const t=i>=0?add(P[i].off,ts.map(c=>dot(c,y))):null,F=i>=0?(mpins[i]===undefined?FIB[idx(t)]:[mpins[i]]):[null];let count=0;for(const x of F){if(i>=0&&!FIB[idx(t)].some(z=>key(z)===key(x)))throw Error("fixed profile fiber");const aa=mod(a0+dot(ac,y)+(i>=0?x[2]*a[1+n+3*i]+x[4]*a[2+n+3*i]+x[5]*a[3+n+3*i]:0)),bb=mod(b0+dot(bc,y)+(i>=0?x[2]*b[1+n+3*i]+x[4]*b[2+n+3*i]+x[5]*b[3+n+3*i]:0));if(aa>1||bb>1||mod(1-aa-bb)>1)count++;}
    s=ea(s,es(epow[mod(-dot(uc,y))],BigInt(count),BigInt(F.length)));
   }
   total=ea(total,es(s,BigInt(w),BigInt(Y.length*N)));stats.directProfileRows++;
  }
  return total;
 }
 function coeff(C,u,verify=true){const a=C.terms.reduce((s,t)=>ea(s,termCoeff(t,u,stats)),e0);if(verify&&!eqE(a,direct(C,u)))throw Error("independent exact profile Fourier mismatch");stats.coefficientChecks++;return a;}
 function mean(pins,mpins){const C=build(pins,mpins),f=coeff(C,z(C.A.dim));if(f[1])throw Error("real risk mean");stats.meanChecks++;return f;}
 const empty=Array(n).fill(undefined),root=build([],empty),rootMean=coeff(root,z(n));stats.rootTermMaxKappa=Math.max(...root.terms.map(t=>t.k));if(rootMean[1]||!lessE(er(1n,0n,10n),rootMean)||stats.rootTermMaxKappa!==0)throw Error("strict deterministic root");
 const theta=er(1n,0n,120n),gamma=es(theta,1n,3n),cand=new Map();for(const t of root.terms)for(const u of largeProducts(t,gamma,stats))cand.set(key(u),u);stats.rawCandidates=cand.size;const H=[];for(const u of cand.values()){const a=coeff(root,u);if(u.some(Boolean)&&heavy(a,theta))H.push({u,a:a.map(String)});}if(BigInt(H.length)*theta[0]*theta[0]>theta[2]*theta[2])throw Error("global heavy cap");stats.heavyVerified=H.length;
 const projective=new Map();for(const {u}of H){const j=pivot(u),h=u[j]===2?scale(u,2):u;projective.set(key(h),h);}
 const low=[];for(const h of projective.values())for(let v=0;v<3;v++){const a=mean([{h,v}],empty);low.push({h,v,a});}const chosen=low.reduce((a,b)=>lessE(b.a,a.a)?b:a);if(key(chosen.h)!==key(z(n).map(()=>1))||chosen.v!==0||lessE(er(1n,0n,10n),chosen.a))throw Error("dense region acquisition");
 const coord=[];for(let j=0;j<n;j++){const h=z(n);h[j]=1;for(let v=0;v<3;v++)coord.push({h,v,a:mean([{h,v}],empty),j});}const best=coord.reduce((a,b)=>lessE(b.a,a.a)?b:a);
 if(!lessE(er(1n,0n,10n),best.a))throw Error("coordinate means strict");
 function optimize(startPins,startMean){
  const pins=startPins.slice(),mpins=empty.slice(),before=stats.contexts,checks=stats.directProfileRows;let cur=startMean,ce=0;while(pins.length<n){const B=basis(pins.map(o=>o.h));const h=Array.from({length:n},(_,i)=>{const v=z(n);v[i]=1;return v;}).find(v=>!inSpan(v,B));if(!h)throw Error("independent pin");const Q=[0,1,2].map(v=>mean([...pins,{h,v}],mpins));if(!eqE(Q.reduce(ea,e0),es(cur,3n)))throw Error("actual Fourier ext CE");let k=0;for(let v=1;v<3;v++)if(lessE(Q[v],Q[k]))k=v;pins.push({h,v:k});cur=Q[k];ce++;}
  const z0=affineChart(pins,n).z0,afterExt=cur;
  for(let i=0;i<n;i++){const T=Ls[i].map(v=>dot(v,z0)),F=FIB[idx(T)],Q=[];for(const x of F){mpins[i]=x;Q.push(mean(pins,mpins));}if(!eqE(Q.reduce(ea,e0),es(cur,BigInt(F.length))))throw Error("actual Fourier fiber CE");let k=0;for(let j=1;j<F.length;j++)if(lessE(Q[j],Q[k]))k=j;mpins[i]=F[k];cur=Q[k];ce++;}
  stats.cePartitions+=ce;const X=mpins.flat(),phase=[1,...z0,...mpins.flatMap(x=>[x[2],x[4],x[5]])];for(let j=0;j<6*n;j++)if(dot(logical.get(XN[j]).map(mod),phase)!==X[j])throw Error("actual complete phase");let syndrome=z(r);for(let j=0;j<6*n;j++)syndrome=add(syndrome,dv[j][X[j]]);for(let j=0;j<n;j++)syndrome=add(syndrome,dv[ext[j]][z0[j]]);if(syndrome.some(Boolean))throw Error("actual kernel backfill");
  const y=actual.map(v=>dot(v,phase)),R=phys.filter(row=>row.some(j=>y[j]===2)||row.reduce((s,j)=>s+y[j],0)!==1).length;if(!eqE(cur,er(BigInt(R),0n,BigInt(N))))throw Error("actual R risk");
  const x=y.map(v=>v===2?0:v);let w=x.reduce((s,v)=>s+v,0),drop=0;for(let j=0;j<N&&w>N/3;j++)if(x[j]){x[j]=0;w--;drop++;}const D=phys.filter(row=>row.reduce((s,j)=>s+x[j],0)%2===0).length;if(w>N/3||D>2*R)throw Error("actual legal");
  return {initial:startMean.map(String),afterExt:afterExt.map(String),z:z0,L:mod(z0.reduce((s,x)=>s+x,0)),R,W:w,D,drop,queryContexts:stats.contexts-before,independentProfileRows:stats.directProfileRows-checks,originalRowsChecked:N};
 }
 const dense=optimize([{h:chosen.h,v:chosen.v}],chosen.a),rootCE=optimize([],rootMean),coordCE=optimize([{h:best.h,v:best.v}],best.a);
 const known=materials.map(v=>v[0]);if(known.some(v=>v!==0&&v!==1)||phys.some(row=>row.reduce((s,j)=>s+known[j],0)!==1))throw Error("actual known true");
 return {n,N,M,canonicalGF3Dim:d,groups:G.length,syndromeRank:r,residueRankSum:residueRank,globalKappa:residueRank-combinedRank,groupFiberChecks:fiberChecks,expressionGroups:OR.length,mergedFactors:baseTerms.length,theta:"1/120",gamma:"1/360",heavy:H,rootMean:rootMean.map(String),rootMeanDecimal:fnum(rootMean),chosen:{h:chosen.h,v:chosen.v,mean:chosen.a.map(String),decimal:fnum(chosen.a)},bestCoordinate:{j:best.j,v:best.v,mean:best.a.map(String),decimal:fnum(best.a)},dense,rootCE,coordCE,stats,knownTargetRows:N};
}
function abstract(g){
 const d=3*g-1,Fs=[];for(let i=0;i<g;i++){const B=Array.from({length:3},(_,h)=>{const v=z(d);if(i===g-1&&h===0){for(let j=0;j<g-1;j++)v[3*j]=2;}else{const j=3*i+h-(i===g-1?1:0);v[j]=1;}return v;}),Y=all(3),D=exactLocalDFT(Y,Y,[0,0,0,0,1,0]),A=D.flatMap((c,j)=>nonzero(c)?[{c,v:lin(B,Y[j])}]:[]);Fs.push(supportData(A,d));}
 const T=factorTerm(e1,z(d),Fs),stats={productTests:0,maxLive:0,freqSolutions:0},gamma=er(1n,0n,50n),C=new Map();for(const u of largeProducts(T,gamma,stats))C.set(key(u),u);const full=new Map(),collision=new Map();
 function go(i,v,c){if(i===Fs.length){const k=key(v);full.set(k,ea(full.get(k)||e0,c));collision.set(k,(collision.get(k)||0)+1);return;}for(const o of Fs[i].entries)go(i+1,add(v,o.v),em(c,o.c));}go(0,z(d),e1);
 const actual=[...full].filter(([_,a])=>heavy(a,gamma)).map(([k])=>k).sort(),got=[...C].filter(([_,v])=>heavy(termCoeff(T,v,stats),gamma)).map(([k])=>k).sort();
 if(actual.join("|")!==got.join("|")||T.k!==1||actual.length===0||Math.max(...collision.values())>3||[...collision.values()].reduce((a,b)=>a+b,0)!==15625)throw Error("independent full product heavy support");
 for(const k of C.keys())if(!eqE(termCoeff(T,C.get(k),stats),full.get(k)||e0))throw Error("actual convolution coefficient check");
 return {groups:g,frequencyAmbient:d,localSupport:Fs.map(f=>f.entries.length),deficiency:T.k,fullTupleCount:Fs.reduce((s,f)=>s*f.entries.length,1),distinctOutputFrequencies:full.size,maxCollisionMultiplicity:Math.max(...collision.values()),threshold:"1/50",rawCandidates:C.size,heavyCount:got.length,stats};
}
return {abstract:abstract(3),actual:[run(4),run(6)]};