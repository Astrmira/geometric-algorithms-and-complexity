// Fixed synthetic/source controls for GF(2^4) affine local syndrome filters and cubic singled-occurrence projections.
const result=(function(){
const ok=(z,m)=>{if(!z)throw Error(m)};
function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&16)a^=19}return z}
function pow(a,n){let z=1;while(n){if(n&1)z=mul(z,a);a=mul(a,a);n>>=1}return z}
function inv(a){ok(a,'inverse nonzero');return pow(a,14)}
function det(A){let a=A.map(r=>r.slice()),z=1;for(let i=0;i<a.length;i++){let p=i;while(p<a.length&&!a[p][i])p++;if(p===a.length)return 0;[a[i],a[p]]=[a[p],a[i]];let d=a[i][i],u=inv(d);z=mul(z,d);for(let j=i+1;j<a.length;j++)if(a[j][i]){let c=mul(a[j][i],u);for(let k=i;k<a.length;k++)a[j][k]^=mul(c,a[i][k]);}}return z;}
function build(A){let vars=[...new Set(A.flat())].sort((a,b)=>a-b),index=new Map(vars.map((v,i)=>[v,i])),occ=vars.map(()=>[]),rows=A.map((r,a)=>r.map((v,b)=>{let i=index.get(v),j=occ[i].length,o={r:a,b,v:i,j};occ[i].push(o);return o}));for(let b of occ){let d=b.length;for(let o of b)o.p=o.j===d-1?(1<<(d-1))-1:1<<o.j}return {A,rows,vars,occ,m:A.length,n:vars.length};}
const cyc=(n,k)=>Array.from({length:n},(_,i)=>[i,(i+1)%n,(i+k)%n]);
let seed=88319021;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n}
function lin(a,s){let z=a[0];for(let j=1;j<a.length;j++)if(s>>(j-1)&1)z^=a[j];return z}
function evalDirect(G,W,L){let s=Array(G.n).fill(0),z=0,c=0;function rec(r,w){if(r===G.m){let x=w;for(let i=0;i<G.n;i++)x=mul(x,L[i](s[i]));z^=x;c++;return}for(let o of G.rows[r]){s[o.v]^=o.p;rec(r+1,mul(w,W[r][o.b]));s[o.v]^=o.p}}rec(0,1);return {z,c}}
function evalDet(G,W,L,forced=null){let good=Array.from({length:G.n},(_,i)=>i).filter(v=>!forced||forced[v]===undefined),gi=new Map(good.map((v,i)=>[v,G.m+i])),D=Array.from({length:G.m+good.length},()=>Array(G.m+good.length).fill(0));
 for(let v of good)D[gi.get(v)][gi.get(v)]=L[v](0);
 for(let [r,row]of G.rows.entries()){
  let yes=row.filter(o=>forced&&forced[o.v]===1);if(yes.length>1)return 0;
  if(yes.length){D[r][r]=W[r][yes[0].b];continue}
  let a=0;for(let o of row){if(!gi.has(o.v))continue;let w=W[r][o.b];a^=w;let j=gi.get(o.v),e=mul(w,L[o.v](0)^L[o.v](o.p));D[r][j]^=pow(e,8);D[j][r]=D[r][j]}D[r][r]=a;
 }
 return det(D);
}
function exactLogical(G){let a=[];for(let z=0;z<1<<G.n;z++)if(G.rows.every(row=>row.reduce((s,o)=>s+(z>>o.v&1),0)===1))a.push(z);return a}
let detChecks=0,detNonzero=0,modeCount=0,coeffChecks=0,coeffNonzero=0,nonlinear=0, cases=[];
for(let A of [cyc(6,2),cyc(6,3),cyc(7,3),cyc(8,2),cyc(9,2),cyc(9,3),[[0,1,1],[0,2,3],[0,2,4],[1,2,4],[3,4,4]]]){
 let G=build(A),checks=0,logical=exactLogical(G);
 for(let t=0;t<12;t++){let W=G.rows.map(row=>row.map(()=>rand(16))),L=G.occ.map(b=>{let a=b.map(()=>rand(16));return s=>lin(a,s)});let J=evalDirect(G,W,L),z=evalDet(G,W,L);ok(J.z===z,'direct affine filter vs determinant');detChecks++;detNonzero+=Number(!!z);modeCount+=J.c;checks++;
  let c=1+rand(Math.min(3,G.n)),I=[];while(I.length<c){let i=rand(G.n);if(!I.includes(i))I.push(i)}let K=L.map((f,v)=>I.includes(v)?s=>Number(!s):f),H=evalDirect(G,W,K);let z2=0;
  for(let b=0;b<1<<c;b++){let F=Array(G.n).fill(undefined);for(let [j,v]of I.entries())F[v]=b>>j&1;z2^=evalDet(G,W,L,F)}ok(H.z===z2,'true local delta coefficient by branching');coeffChecks++;coeffNonzero+=Number(!!z2);modeCount+=H.c;nonlinear+=c;
 }
 cases.push({n:G.n,m:G.m,degrees:G.occ.map(x=>x.length),checks,logical});
}
let pfChecks=0;for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++)for(let d=0;d<16;d++){let e=a^b^c^d, rhs=mul(e,a^b)^mul(e,a^c)^mul(e,a^d);ok(rhs===mul(e,e),'four-terminal obstruction square');pfChecks++}
function incidenceGirth(G){let A=Array.from({length:G.m+G.n},()=>[]);for(let row of G.rows)for(let o of row){let u=o.r,v=G.m+o.v;A[u].push(v);A[v].push(u)}let best=Infinity;for(let root=0;root<A.length;root++){let d=Array(A.length).fill(-1),p=Array(A.length).fill(-1),Q=[root];d[root]=0;for(let u of Q)for(let v of A[u])if(d[v]<0){d[v]=d[u]+1;p[v]=u;Q.push(v)}else if(v!==p[u]&&u!==p[v])best=Math.min(best,d[u]+d[v]+1)}return best}
function liftGraph(G,S){let req=Array(G.m).fill(true),sing=Array.from({length:G.m},()=>[]),E=G.occ.map((b,v)=>{let q=b[S[v]],r=b.filter(o=>o!==q);req[q.r]=false;sing[q.r].push(q);return {v,u:r[0].r,w:r[1].r,slots:r}});return {req,sing,E}}
function cyclic(G,H){let A=Array.from({length:G.m},()=>[]);for(let e of H.E)if(H.req[e.u]&&H.req[e.w]){A[e.u].push(e.w);A[e.w].push(e.u)}let seen=new Set,bad=new Set;for(let u=0;u<G.m;u++)if(H.req[u]&&!seen.has(u)){let Q=[u];seen.add(u);let d=0;for(let v of Q){d+=A[v].length;for(let w of A[v])if(!seen.has(w)){seen.add(w);Q.push(w)}}if(d/2>=Q.length)for(let v of Q)bad.add(v);}return bad}
function ctl(G,S){let H=liftGraph(G,S),bad=cyclic(G,H),need=H.req.reduce((z,b,i)=>b&&!bad.has(i)?z|(1<<i):z,0),best=null;
 for(let x=0;x<1<<H.E.length;x++){let used=0,b=true;for(let i=0;i<H.E.length;i++)if(x>>i&1){let e=H.E[i],y=(1<<e.u)|(1<<e.w);if(used&y){b=false;break}used|=y}if(b&&(used&need)===need){best={x,used};break}}
 ok(best!==null,'matching saturates nonpaid forest required');let sel=Array.from({length:G.m},()=>null);for(let e of H.E)if(best.x>>e.v&1)for(let o of e.slots){ok(!sel[o.r],'matching disjoint');sel[o.r]=o}
 for(let r=0;r<G.m;r++)if(!sel[r]&&H.sing[r].length)sel[r]=H.sing[r][0];
 let missing=0,inc=0;for(let r=0;r<G.m;r++)if(!sel[r]){ok(bad.has(r),'unmatched only paid required');missing++}
 for(let v=0;v<G.n;v++){let b=G.occ[v],s=b.map(o=>Number(sel[o.r]===o)),r=b.filter(o=>o.j!==S[v]);ok(s[r[0].j]===s[r[1].j],'literal paired occurrence equality');if(new Set(s).size>1)inc++}
 return {bad:bad.size,missing,inc};
}
function paths(G,R){let list=[];function rec(rr,vs){if(vs.length===R){let M=new Map;for(let [i,v]of vs.entries()){let b=G.occ[v],j=b.find(o=>o.r!==rr[i]&&o.r!==rr[i+1]).j;ok(!M.has(v),'distinct path edge materials');M.set(v,1<<j)}
  for(let i of rr)for(let o of G.rows[i])if(!vs.includes(o.v)){ok(!M.has(o.v),'distinct unused material labels');M.set(o.v,7^(1<<o.j));}ok(M.size===2*R+3,'exact path labels');list.push({root:rr[0],M});return}
 for(let o of G.rows[rr.at(-1)])if(!vs.includes(o.v))for(let q of G.occ[o.v])if(!rr.includes(q.r))rec(rr.concat(q.r),vs.concat(o.v))}
 for(let r=0;r<G.m;r++)rec([r],[]);return list}
function bitwt(x){let z=0;while(x){z++;x&=x-1}return z}
function countPaths(P,S){return P.filter(p=>[...p.M].every(([v,b])=>b>>S[v]&1)).length}
function CE(G,P){let S=Array(G.n).fill(-1);
 function value(){let n=S.filter(x=>x<0).length,z=0n;for(let p of P){let k=0,v=1n;for(let [i,b]of p.M){if(S[i]>=0){if(!(b>>S[i]&1)){v=0n;break}}else{k++;v*=BigInt(bitwt(b));}}if(v)z+=v*3n**BigInt(n-k)}return z}
 let num=value(),den=3n**BigInt(G.n),last=num;for(let i=0;i<G.n;i++){let val=[];for(let j=0;j<3;j++){S[i]=j;val.push(value())}ok(val.reduce((a,b)=>a+b,0n)===last,'CE exact common denominator');let j=0;for(let k=1;k<3;k++)if(val[k]<val[j])j=k;S[i]=j;last=val[j]}
 ok(Number(last)===countPaths(P,S),'CE final path count');return {S,num:String(num),den:String(den),count:Number(last)}}
function GQ(){let pts=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)pts.push([a,b]);let A=[];for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)for(let k=j+1;k<pts.length;k++)if(new Set([...pts[i],...pts[j],...pts[k]]).size===6)A.push([i,j,k]);return A}
let near=[];for(let A of [cyc(7,3),GQ()]){let G=build(A),g=incidenceGirth(G),R=Math.floor((g-3)/2),P=paths(G,R),C=CE(G,P);ok(P.length===G.m*6*4**(R-1),'full tree path count');let T=ctl(G,C.S),modes=G.n===7?3**G.n:128,paid=0,miss=0,maxBad=0,pc=0;
 for(let k=0;k<modes;k++){let a=k,S=G.n===7?G.occ.map(()=>{let j=a%3;a=Math.floor(a/3);return j}):G.occ.map(()=>rand(3));let J=ctl(G,S),c=countPaths(P,S);ok(J.bad<=c,'cyclic required vertices charged rooted paths');paid+=J.bad;miss+=J.missing;maxBad=Math.max(maxBad,J.bad);pc+=c;}
 near.push({N:G.n,g,R,paths:P.length,CE:{...C,...T},modes,paid,miss,maxBad,pathCount:pc});}
let NO=build(cyc(6,3)),S=NO.occ.map(b=>b.find(o=>o.b===0).j),J=ctl(NO,S);ok(!exactLogical(NO).length&&!J.missing&&J.inc>0,'literal NO exact projected word');
return {detChecks,detNonzero,modeCount,coeffChecks,coeffNonzero,nonlinear,pfChecks,cases,near,strictNO:{A:NO.A,S,...J}};})();
text(result);store("affine_source_projection_result",result);