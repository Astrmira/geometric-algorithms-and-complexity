// Bicolor great-circle depth counterexample with exact halfplane and physical controls.
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b,'den zero');if(b<0n){a=-a;b=-b}let d=gcd(a,b);return[a/d,b/d]},Z=R(0),O=R(1),T=R(2),add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>sg(a[0]*b[1]-a[1]*b[0]),fmt=a=>a[0]+'/'+a[1];
const d3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),sq=a=>dot(a,a),vsub=(a,b)=>a.map((v,i)=>v-b[i]);
function* comb(n,k,l=0,J=[]){if(!k){yield J;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...J,i])}
const mask=J=>J.reduce((s,i)=>s|1<<i,0),intRow=a=>{let d=a.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);return a.map(x=>x[0]*(d/x[1]))};
function make(R0,seed){
 let G=R0+1,h=BigInt(seed),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (h>>32n)%201n-100n};
 // A vertical, B horizontal; each has its own all-positive anchor.
 let C=[[R(1),Z,R(-1),0],[R(-1),R(-1,100),R(-1),0],[Z,R(1),R(-1),1],[R(-1,100),R(-1),R(-1),1]];
 for(let color=0;color<2;color++)for(let side=0;side<2;side++)for(let j=0;j<G;j++){
  let eps=R(j+1,1000000*G*G),t=add(add(R(3),R(j+1,100*G)),R(rand(),100000000*G*G)),s=R(side?-1:1);
  C.push(color?[eps,s,t,color]:[s,eps,t,color])
 }
 let ints=C.map(row=>intRow(row.slice(0,3))),normals=ints.map(([a,b,c])=>[-a,-b,c]);
 for(let [i,j,k] of comb(C.length,3))if(!d3(normals[i],normals[j],normals[k]))return null;
 let anchors=[[R(-2),R(400)],[R(400),R(-2)]];
 for(let [a,b,t,col] of C)assert(cmp(add(mul(a,anchors[col][0]),mul(b,anchors[col][1])),t)<0,'color anchor');
 return {C,ints,normals,anchors,G}
}
function linear1(C){let lo=null,hi=null;for(let [a,b] of C){if(!a){if(b<=0n)return null;continue}let q=R(b,a);if(a>0n){if(!hi||cmp(q,hi)<0)hi=q}else if(!lo||cmp(q,lo)>0)lo=q}if(lo&&hi&&cmp(lo,hi)>=0)return null;return lo&&hi?div(add(lo,hi),T):lo?add(lo,O):hi?sub(hi,O):Z}
function fm(C){let eq=C.filter(r=>!r[1]).map(r=>[r[0],r[2]]),lower=C.filter(r=>r[1]<0n),upper=C.filter(r=>r[1]>0n);
 for(let a of lower)for(let b of upper)eq.push([b[1]*a[0]-a[1]*b[0],b[1]*a[2]-a[1]*b[2]]);
 let x=linear1(eq);if(!x)return null;let y=linear1(C.map(([a,b,c])=>[b*x[1],c*x[1]-a*x[0]]));if(!y)throw Error('FM witness');
 for(let [a,b,c] of C)assert(cmp(add(mul(R(a),x),mul(R(b),y)),R(c))<0,'FM strict');return [x,y]}
function spherical(normals,ints,colors,R0){
 let n=normals.length,mono=0,minDepth=n,tri=0,conflicts=[];
 for(let [i,j] of comb(n,2)){let v=cross(normals[i],normals[j]);assert(v.some(x=>x),'parallel');let d=0;for(let k=0;k<n;k++)if(k!==i&&k!==j){let s=dot(v,normals[k]);assert(s,'non-simple S2');tri++;if(s<0n)d++}if(colors[i]===colors[j]){mono++;minDepth=Math.min(minDepth,d,n-2-d);assert(Math.min(d,n-2-d)>R0,'mono shallow')}}
 for(let J of comb(n,4)){let w=J.map((_,i)=>BigInt(i%2?-1:1)*d3(...J.filter((_,k)=>i!==k).map(i=>normals[i])));if(w.every(x=>x>0n)||w.every(x=>x<0n))conflicts.push(mask(J))}
 let feas=new Map,chis=[],rows=[],checks=0,reverse=0;
 for(let r=0;r<=2;r++){let D0=[];for(let D of comb(n,r)){let m=mask(D),ok=conflicts.every(c=>c&m),C=ints.filter((_,i)=>!D.includes(i)),a=fm(C),b=fm(C.map(t=>t.map(v=>-v)));checks++;assert(ok===(!!a||!!b),'projective circuits/FM disagreement');if(b)reverse++;assert(!b,'reverse low');
   feas.set(m,ok);if(ok){D0.push(m);rows.push({D,c:a.map(fmt)})}
 }
 let M=new Map;for(let D of D0){let delta=new Map([[D,1]]);for(let [E,c] of M){let k=E&D;delta.set(k,(delta.get(k)||0)-c)}for(let [k,c] of delta){let v=(M.get(k)||0)+c;if(v)M.set(k,v);else M.delete(k)}}
 let e=0;for(let [D,c] of M)if(feas.get(D))e+=c;chis.push(e)
 }
 assert(JSON.stringify(chis)==='[0,0,4]','Euler gap');
 let expected=[[0,2],[0,3],[1,2],[1,3]].map(J=>J.join(',')).sort();assert(JSON.stringify(rows.map(x=>x.D.join(',')).sort())===JSON.stringify(expected),'patterns');
 return {n,mono,minDepth,tri,conflicts:conflicts.length,checks,reverse,chis,rows}
}
function intStock(P){let D=P.flat().reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);return{P:P.map(p=>p.map(x=>x[0]*(D/x[1]))),D}}
function d4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1)}
function gp(P){let a=0,b=0;for(let J of comb(P.length,4)){let v=J.slice(1).map(i=>vsub(P[i],P[J[0]]));a++;if(!d3(...v))return null}
 for(let J of comb(P.length,5)){let v=J.slice(1).map(i=>{let r=vsub(P[i],P[J[0]]);return [...r,sq(r)]});b++;if(!d4(v))return null}return{a,b}}
function project(P){let d=vsub(P[1],P[0]),k=2,t=BigInt(sg(d[k]));assert(t,'pivot');let rows=P.slice(2).map(p=>{let e=vsub(p,P[0]);return [2n*t*(d[2]*e[0]-e[2]*d[0]),2n*t*(d[2]*e[1]-e[2]*d[1]),t*(d[2]*sq(e)-e[2]*sq(d))]});return{rows,normals:rows.map(([a,b,c])=>[-a,-b,c]),center:(x,y)=>{let z=div(sub(R(sq(d)),mul(T,add(mul(R(d[0]),x),mul(R(d[1]),y)))),R(2n*d[2]));return[x,y,z].map((q,j)=>add(q,R(P[0][j])))}}
}
function physical({C,anchors},R0,seed){
 let P=[[...anchors[0],Z],[...anchors[1],O]],groups=[[0],[1]],colors=C.map(x=>x[3]);
 for(let i=0;i<C.length;i++){let [a,b,t,g]=C[i],[x,y]=anchors[g],gap=sub(t,add(mul(a,x),mul(b,y))),l=div(mul(T,gap),add(mul(a,a),mul(b,b)));P.push([add(x,mul(l,a)),add(y,mul(l,b)),R(g)]);groups[g].push(i+2)}
 let orig=intStock(P),p1=project(orig.P),origS=spherical(p1.normals,p1.rows,colors,R0),h=BigInt(seed),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (h>>32n)%201n-100n};
 let out=null;
 for(let trial=0;trial<10;trial++){
  let Q=P.map(p=>p.map(x=>add(x,R(rand(),10n**15n)))),q=intStock(Q),check=gp(q.P);if(!check)continue;
  let p2=project(q.P),pertS=spherical(p2.normals,p2.rows,colors,R0),powers=0;for(let row of pertS.rows){
   let [x,y]=row.c.map(x=>R(...x.split('/').map(BigInt))),ctr=p2.center(x,y),norm2=p=>p.reduce((s,x)=>add(s,mul(x,x)),Z),dist=p=>norm2(p.map((v,i)=>sub(R(v),ctr[i]))),r2=dist(q.P[0]);
   assert(cmp(dist(q.P[1]),r2)===0,'owner tie');for(let i=2;i<q.P.length;i++){assert(cmp(dist(q.P[i]),r2)===(row.D.includes(i-2)?-1:1),'literal empty-contact outsider');powers++}
  }
  out={Q:Q.map(p=>p.map(fmt)),gp:check,pertS,powers};break
 }
 assert(out,'actual GP stock');return{P:P.map(p=>p.map(fmt)),groups,origS,...out}
}
let stocks=[];for(let R0 of [2,3,5]){
 let X=null;for(let seed=1;seed<=20;seed++){X=make(R0,seed);if(X)break}assert(X,'simple normals not found');let S=spherical(X.normals,X.ints,X.C.map(x=>x[3]),R0);
 let phys=R0<=3?physical(X,R0,3+R0):null;
 stocks.push({R0,G:X.G,C:X.C.map(([a,b,c,g])=>[fmt(a),fmt(b),fmt(c),g]),anchors:X.anchors.map(v=>v.map(fmt)),S,phys})
}
console.log(JSON.stringify(stocks,null,2));
