const out=(()=>{

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,eq=(a,b)=>sg(su(a,b))===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const zero=n=>Array.from({length:n},()=>q(0)),dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),q(0)),va=(a,b)=>a.map((x,i)=>ad(x,b[i])),vs=(a,b)=>a.map((x,i)=>su(x,b[i])),sc=(a,t)=>a.map(x=>mu(x,t)),mm=(A,B)=>A.map(r=>B[0].map((_,j)=>dot(r,B.map(b=>b[j])))),mv=(A,x)=>A.map(r=>dot(r,x)),same=(a,b)=>a.every((x,i)=>eq(x,b[i])),matSame=(a,b)=>a.every((r,i)=>same(r,b[i]));
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let k=j;while(k<n&&!sg(M[k][j]))k++;if(k===n)throw Error('singular');[M[j],M[k]]=[M[k],M[j]];let p=M[j][j];M[j]=M[j].map(x=>di(x,p));for(let i=0;i<n;i++)if(i!==j&&sg(M[i][j])){let f=M[i][j];M[i]=M[i].map((x,l)=>su(x,mu(f,M[j][l])));}}return M.map(r=>r[n]);}
function psdRank(A){let M=A.map(r=>r.slice()),rank=0;
 while(M.length){if(M.some((r,i)=>sg(r[i])<0))return{psd:false,rank};let j=M.findIndex((r,i)=>sg(r[i])>0);if(j<0){if(M.some(r=>r.some(sg)))return{psd:false,rank};return{psd:true,rank}}
 [M[0],M[j]]=[M[j],M[0]];for(let r of M)[r[0],r[j]]=[r[j],r[0]];let p=M[0][0];M=M.slice(1).map((r,i)=>r.slice(1).map((x,k)=>su(x,di(mu(r[0],M[0][k+1]),p))));rank++;}
 return{psd:true,rank};}
function monomials(n,k){let a=[[]];for(let i=0;i<n;i++){let old=a.slice();for(let x of old)if(x.length<k)a.push([...x,i]);}return a.sort((a,b)=>a.length-b.length||a.join(',').localeCompare(b.join(',')))}
function control(name,atoms,w,t){
 const n=atoms[0].length,m=atoms.length,one=atoms.map(()=>q(1)),funs=monomials(n,t),vals=S=>atoms.map(a=>q(Number(S.every(i=>a[i])))),inner=(a,b)=>dot(sc(a,q(1)),b.map((x,i)=>mu(x,w[i]))),G=B=>B.map(a=>B.map(b=>inner(a,b)));
 let basis=[],masks=[],r1=0,r2=0,E=null;
 for(let S of funs){let v=vals(S),BB=[...basis,v];let rank=psdRank(G(BB));if(!rank.psd)throw Error('true law not PSD');if(rank.rank===BB.length){basis.push(v);masks.push(S);}}
 r1=masks.filter(s=>s.length<t).length;r2=basis.length;if(r2-r1>1)throw Error('not almost flat');
 const H=basis.slice(0,r1),HG=G(H);
 if(r2===r1+1){let last=basis[r1],coef=solve(HG,H.map(h=>inner(h,last)));let proj=H.reduce((s,h,j)=>va(s,sc(h,coef[j])),zero(m));E=vs(last,proj);basis[r1]=E;if(!sg(inner(E,E)))throw Error('zero E');}
 const FG=G(basis),degree1=basis.slice(0,r1),I=Array.from({length:r2},(_,i)=>Array.from({length:r2},(_,j)=>q(Number(i===j))));
 let blocks=[],active=[];
 for(let i=0;i<n;i++){
  let vi=vals([i]),cols=H.map(h=>solve(FG,basis.map(f=>inner(f,vi.map((x,j)=>mu(x,h[j]))))));let M=Array.from({length:r2},(_,j)=>cols.map(c=>c[j]));
  let T=M.slice(0,r1),B=E?M[r1]:null,bstar=null,D=null;
  if(E){bstar=solve(HG,B.map(b=>mu(b,FG[r1][r1])));if(bstar.some(sg)){let Tb=mv(T,bstar),j=bstar.findIndex(sg),lambda=di(Tb[j],bstar[j]);if(!same(Tb,sc(bstar,lambda))||sg(lambda)<=0||cmp1(lambda)>=0)throw Error('active eigen');D=su(q(1),lambda);active.push(i);}}
  blocks.push({T,B,bstar,D});
 }
 function cmp1(a){return sg(su(a,q(1)))}
 if(E&&!active.length)throw Error('empty active');
 let P=blocks.map((b,i)=>{
  if(!E)return b.T;
  if(b.D===null){let v=blocks[active[0]].bstar,Tv=mv(b.T,v),j=v.findIndex(sg);b.D=di(Tv[j],v[j]);if(!eq(b.D,q(0))&&!eq(b.D,q(1)))throw Error('inactive eigen');if(!same(Tv,sc(v,b.D)))throw Error('inactive line');for(let k of active)if(!same(mv(b.T,blocks[k].bstar),sc(blocks[k].bstar,b.D)))throw Error('inactive mismatch');}
  return [...b.T.map((r,j)=>[...r,b.bstar[j]]),[...b.B,b.D]]
 });
 for(let i=0;i<n;i++){if(!matSame(mm(P[i],P[i]),P[i]))throw Error('not projector');for(let j=0;j<n;j++)if(!matSame(mm(P[i],P[j]),mm(P[j],P[i])))throw Error('not commute')}
 let states=[{v:zero(r2).map((a,i)=>q(Number(i===0))),bits:[]}];
 for(let i=0;i<n;i++){let next=[];for(let st of states){let v1=mv(P[i],st.v),v0=vs(st.v,v1);if(v0.some(sg))next.push({v:v0,bits:[...st.bits,0]});if(v1.some(sg))next.push({v:v1,bits:[...st.bits,1]});}states=next;if(states.length>r2)throw Error('too many atoms');}
 let recovered=states.map(st=>({bits:st.bits.join(''),weight:dot(st.v,mv(FG,st.v))})).sort((a,b)=>a.bits.localeCompare(b.bits)),wanted=atoms.map((a,i)=>({bits:a.join(''),weight:w[i]})).sort((a,b)=>a.bits.localeCompare(b.bits));
 if(recovered.length!==wanted.length||recovered.some((a,i)=>a.bits!==wanted[i].bits||!eq(a.weight,wanted[i].weight)))throw Error('distribution mismatch');
 let parallelPairs=0,nonparallelPairs=0;
 if(E)for(let i of active)for(let j of active)if(i<j){let a=blocks[i].bstar,b=blocks[j].bstar,k=a.findIndex(sg),coeff=di(b[k],a[k]);if(same(b,sc(a,coeff)))parallelPairs++;else nonparallelPairs++;}
 return {name,n,t,atoms:m,rankPrevious:r1,rankTop:r2,active,parallelPairs,nonparallelPairs,inactive:E?blocks.map((v,i)=>active.includes(i)?null:{i,bottom:show(v.D)}).filter(Boolean):[],recovered:recovered.map(a=>({...a,weight:show(a.weight)}))};
}
// Five atom true law with duplicates, complements, inactive nonconstant c, and x+c (supports disjoint).
let base=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1]],A=base.map(([x,y,c])=>[x,y,c,x,1-x,1-y,1-c,x+c,0,1]),w=[1,2,3,4,5].map(x=>q(x,15));
const out1=control('degree4 rankgap1 active parallel/nonparallel inactive',A,w,2);
const A3=Array.from({length:8},(_,i)=>[i&1,i>>1&1,i>>2&1]),w3=A3.map(()=>q(1,8)),out2=control('degree6 rankgap1 threebit cube',A3,w3,3);
const out0=control('flat degree4 two antipodal atoms',[[0,1],[1,0]],[q(1,3),q(2,3)],2);
const ws=A3.map((_,i)=>i===0?q(-1,48):q(7,48));
function mat(k){let S=monomials(3,k),V=S.map(s=>A3.map(a=>q(Number(s.every(i=>a[i])))));return V.map(a=>V.map(b=>dot(a,b.map((x,i)=>mu(x,ws[i])))))}
const r1=psdRank(mat(1)),r2=psdRank(mat(2));if(!r1.psd||!r2.psd||r1.rank!==4||r2.rank!==6)throw Error('sharp');
return{controls:[out0,out1,out2],sharp:{rankPrevious:r1.rank,rankTop:r2.rank,delta000:show(ws[0]),psd:true}};

})();
console.log(JSON.stringify(out,null,2));
