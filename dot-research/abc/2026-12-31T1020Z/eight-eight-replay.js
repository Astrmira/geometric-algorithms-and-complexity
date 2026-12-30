// Exact BigInt rational strict/weak nearest-contact sphere interval classifier.
// Run node replay.js > results.json or with a JSON config array argument.
const qg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=qg(a,b);return [a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sg=a=>a[0]>0n?1:a[0]<0n?-1:0, cmp=(a,b)=>sg(sub(a,b));
const Z=R(0),O=R(1),T=R(2);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])), sq=a=>dot(a,a);
const exp=(q,k)=>k<0?R(1n,q**BigInt(-k)):R(q**BigInt(k));
const fmt=a=>a[0]+'/'+a[1];

const A=[[0,0],[4,0],[0,4],[1,1],[100,0],[104,0],[100,4],[101,1]].map(p=>p.map(BigInt)),B=A.map(([x,y])=>[x-500n,y+30n]);
function* comb(n,k,a=[],j=0){if(!k){yield a;return}for(let i=j;i<=n-k;i++)yield*comb(n,k-1,[...a,i],i+1)}
const d=(a,b)=>a[0]*b[1]-a[1]*b[0],dp=(a,b)=>a[0]*b[0]+a[1]*b[1];
function constraints(G,T,offset=0){return T.flatMap(i=>G.map((p,j)=>!T.includes(j)?[2n*(p[0]-G[i][0]),2n*(p[1]-G[i][1]),dp(p,p)-dp(G[i],G[i]),i+offset,j+offset]:null).filter(Boolean))}
function inf(C){for(let i=0;i<C.length;i++)if(!C[i][0]&&!C[i][1]&&C[i][2]<=0n)return {inds:[i],w:[1n]};
 for(let [i,j] of comb(C.length,2)){let a=C[i],b=C[j];if(d(a,b)===0n&&dp(a,b)<0n){let k=a[0]!==0n?0:1,w=[b[k]<0n?-b[k]:b[k],a[k]<0n?-a[k]:a[k]];if(w[0]*a[2]+w[1]*b[2]<=0n)return {inds:[i,j],w}}}
 for(let [i,j,k] of comb(C.length,3)){let a=C[i],b=C[j],c=C[k],w=[d(b,c),d(c,a),d(a,b)];if(w.every(x=>x>0n)||w.every(x=>x<0n)){if(w[0]<0n)w=w.map(x=>-x);if(w[0]*a[2]+w[1]*b[2]+w[2]*c[2]<=0n)return{inds:[i,j,k],w}}}return null}
function strict1(C){let lo=null,hi=null;for(let [a,b] of C){if(!a){if(b<=0n)return null;continue}let q=R(b,a);if(a>0n){if(!hi||cmp(q,hi)<0)hi=q}else if(!lo||cmp(q,lo)>0)lo=q}
 if(lo&&hi&&cmp(lo,hi)>=0)return null;return lo&&hi?div(add(lo,hi),T):lo?add(lo,O):hi?sub(hi,O):Z}
function FM(C){let eq=C.filter(r=>!r[1]).map(r=>[r[0],r[2]]),lower=C.filter(r=>r[1]<0n),upper=C.filter(r=>r[1]>0n);
 for(let a of lower)for(let b of upper)eq.push([b[1]*a[0]-a[1]*b[0],b[1]*a[2]-a[1]*b[2]]);
 let x=strict1(eq);if(!x)return null;
 let y=strict1(C.map(([a,b,c])=>[b*x[1],c*x[1]-a*x[0]]));if(!y)throw Error('FM witness');
 for(let [a,b,c] of C)if(cmp(add(mul(R(a),x),mul(R(b),y)),R(c))>=0)throw Error('inequality');return [x,y]
}
function chk(C,cert){let acc=[0n,0n,0n];for(let i=0;i<cert.inds.length;i++){let row=C[cert.inds[i]],w=cert.w[i];if(w<=0n)throw Error('wrong Farkas weight');for(let j=0;j<3;j++)acc[j]+=w*row[j]}if(acc[0]||acc[1]||acc[2]>0n)throw Error('wrong Farkas certificate');return {rows:cert.inds.map(i=>C[i].map(String)),weights:cert.w.map(String),rhs:String(acc[2])}}
const max=a=>a.reduce((x,y)=>cmp(x,y)>0?x:y),min=a=>a.reduce((x,y)=>cmp(x,y)<0?x:y);
function threshold(G,T,c){if(!T.length)return R(-1);let vals=G.map(p=>sq(diff(p.map(x=>R(x)),c))),a=max(T.map(i=>vals[i])),rest=vals.filter((_,i)=>!T.includes(i));return rest.length?div(add(a,min(rest)),TWO):add(a,O)}
const X=[...A.map(p=>[...p,0n]),...B.map(p=>[...p,1n])],TWO=R(2);
let triples=[],bad={},physicalChecks=0;
for(let J of comb(16,3)){
 let I=J.filter(i=>i<8),K=J.filter(i=>i>=8).map(i=>i-8),C=[...constraints(A,I),...constraints(B,K,8)],cert=inf(C),p=FM(C);
 if(!!p===!!cert)throw Error('two exact methods disagree');
 if(cert){bad[J.join(',')]=chk(C,cert);continue}
 let ta=threshold(A,I,p),tb=threshold(B,K,p),[x,y]=p,z=div(sub(add(tb,O),ta),TWO),rs=add(ta,mul(z,z)),c=[x,y,z];
 for(let i=0;i<X.length;i++){if(cmp(sq(diff(X[i].map(q=>R(q)),c)),rs)!==(J.includes(i)?-1:1))throw Error('actual sphere');physicalChecks++}
 triples.push({J,c:c.map(fmt),rs:fmt(rs)})
}
let has=new Set(triples.map(t=>t.J.join(','))),holes=[];for(let S of comb(16,5))if([...comb(5,3)].every(T=>!has.has(T.map(i=>S[i]).join(','))))holes.push(S);
let planar=[],spherical=[];
for(let G of [A,B]){
 let pairRows=[];for(let I of comb(8,2)){let C=constraints(G,I),q=FM(C),cert=inf(C);if(!!q===!!cert)throw Error('pair mismatch');if(!q)continue;let r=threshold(G,I,q),checks=0;for(let i=0;i<8;i++){if(cmp(sq(diff(G[i].map(x=>R(x)),q)),r)!==(I.includes(i)?-1:1))throw Error('pair actual disk');checks++}
 pairRows.push({I,c:q.map(fmt),r:fmt(r),checks});
 // Map the very same strict disk trace to a strict ball on the unit sphere.
 let S=G.map(p=>{let x=R(p[0]),y=R(p[1]),rho=add(mul(x,x),mul(y,y)),den=add(O,rho);return [div(mul(TWO,x),den),div(mul(TWO,y),den),div(sub(rho,O),den)]});
 let d0=sub(sq(q),r),a=[neg(mul(TWO,q[0])),neg(mul(TWO,q[1])),sub(O,d0)],b=add(O,d0),c=a.map(t=>neg(div(t,TWO))),rs=sub(add(O,sq(c)),b);
 if(sg(rs)<=0)throw Error('sphere cap radius');for(let i=0;i<8;i++)if(cmp(sq(diff(S[i],c)),rs)!==(I.includes(i)?-1:1))throw Error('sphere cap');
 spherical.push({group:planar.length,I,c:c.map(fmt),rs:fmt(rs)});
 }
 let pair=new Set(pairRows.map(t=>t.I.join(',')));if([...comb(8,3)].some(I=>[...comb(3,2)].every(c=>!pair.has(c.map(j=>I[j]).join(',')))))throw Error('alpha≥3');
 planar.push(pairRows)
}
let omit=holes[0],safeCertificates=[...comb(5,3)].map(C=>{let J=C.map(i=>omit[i]);return {J,cert:bad[J.join(',')]}});
console.log(JSON.stringify({n:16,P:X.map(p=>p.map(String)),triples,physicalChecks,holes:holes.length,witness:omit,safeCertificates,pairRows:planar,sphericalPairRows:spherical},null,2));
