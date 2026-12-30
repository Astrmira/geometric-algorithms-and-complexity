/* Exact 1D relative-distance oracle cap controls. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),z=R(0),one=R(1),half=R(1,2),min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,d=(a,b)=>{let v=sub(a,b);return sgn(v)<0?neg(v):v},ser=a=>a.map(String);
function intersect(A,B){let out=[];for(let [a,b] of A)for(let [c,d] of B){let x=max(a,c),y=min(b,d);if(cmp(x,y)<=0)out.push([x,y])}out.sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));let M=[];for(let i of out){if(M.length&&cmp(i[0],M[M.length-1][1])<=0)M[M.length-1][1]=max(i[1],M[M.length-1][1]);else M.push(i)}return M}
function compatible(P,e,S){let C=[[sub(P[0],one),add(P[P.length-1],one)]];for(let i=0;i<P.length;i++){let lo=div(S[i],add(one,e)),hi=div(S[i],sub(one,e));C=intersect(C,[[sub(P[i],hi),sub(P[i],lo)],[add(P[i],lo),add(P[i],hi)]]);}return C}
function bad(P,C,rank,right){let i=right?P.length-1:0,j=right?i-1:1,p=P[i],delta=d(p,P[j]),th=div(delta,R(2)),tie=rank[j]<rank[i];let A=C.map(([a,b])=>[sub(a,p),sub(b,p)]),B=C.map(([a,b])=>[sub(p,b),sub(p,a)]),Q=intersect(A,B);return Q.some(([a,b])=>cmp(b,th)>0||(tie&&cmp(b,th)===0&&cmp(a,th)<=0))}
function label(P,q,rank){return P.map((p,i)=>({i,D:d(p,q)})).sort((a,b)=>cmp(a.D,b.D)||rank[a.i]-rank[b.i])[0].i}
function commonReport(P,Q,e){return P.map(p=>{let D=Q.map(q=>d(p,q));let s=mul(add(one,e),D.reduce(min)),lo=mul(sub(one,e),D.reduce(max));assert(cmp(lo,s)<=0,"common report");return lo;})}
function checkCommon(P,Q,e,S){for(let q of Q)for(let i=0;i<P.length;i++){let D=d(q,P[i]);assert(cmp(S[i],mul(sub(one,e),D))>=0&&cmp(S[i],mul(add(one,e),D))<=0)}}
function expectedUpper(a,e){return cmp(a,half)<=0?cmp(e,a)<0:cmp(e,half)<=0}
let seed=7291;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let upper=[];for(let a0 of [[1,8],[1,4],[1,2],[3,5],[3,4],[1,1]]){let a=R(...a0),crit=min(a,half);for(let e of [div(crit,R(3)),sub(crit,div(crit,R(1000))),crit]){if(!expectedUpper(a,e))continue;
let cases=0,oneBad=0,maxPieces=0,tieCases=0;for(let k=0;k<16;k++){let n=2+rnd(4),P=[z];for(let i=1;i<n;i++)P.push(add(P[i-1],add(a,mul(sub(R(2),a),R(rnd(11),10)))));let rank=P.map((_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1),v=rank[i];rank[i]=rank[j];rank[j]=v}
let D=P[n-1],queries=[];for(let i=0;i<18;i++)queries.push(add(neg(one),mul(add(D,R(2)),R(rnd(1001),1000))));
for(let i=0;i<n-1;i++)queries.push(div(add(P[i],P[i+1]),R(2)));
for(let q of queries){let S=P.map((p,i)=>mul(d(p,q),add(one,mul(e,R(rnd(201)-100,100))))),C=compatible(P,e,S);assert(C.some(([a,b])=>cmp(a,q)<=0&&cmp(q,b)<=0));let L=bad(P,C,rank,false),Rr=bad(P,C,rank,true);assert(!(L&&Rr));cases++;if(L||Rr)oneBad++;maxPieces=Math.max(maxPieces,C.length)}
// At the closed threshold, deliberately force each endpoint's midpoint reflection pair.
if(cmp(e,half)===0&&cmp(a,half)>0)for(let side of [false,true]){
let i=side?n-1:0,j=side?n-2:1,p=P[i],r=div(d(p,P[j]),R(2));if(cmp(r,one)>0)continue;let Q=[sub(p,r),add(p,r)];let possible=true,S=[];for(let x of P){let D=Q.map(q=>d(q,x)),lo=mul(sub(one,e),D.reduce(max)),hi=mul(add(one,e),D.reduce(min));if(cmp(lo,hi)>0){possible=false;break}S.push(lo)}
if(possible){let C=compatible(P,e,S),L=bad(P,C,rank,false),Rr=bad(P,C,rank,true);assert(!(L&&Rr));assert((side?Rr:L)===(rank[j]<rank[i]));tieCases++;cases++;if(L||Rr)oneBad++;maxPieces=Math.max(maxPieces,C.length)}
}
}
upper.push({a:ser(a),epsilon:ser(e),cases,oneBad,maxPieces,tieCases})}}
let hard=[];for(let [a0,e0] of [[[1,8],[1,8]],[[1,4],[1,4]],[[1,2],[1,2]],[[1,8],[1,3]],[[1,4],[3,4]],[[3,5],[501,1000]],[[1,1],[500001,1000000]],[[1,1],[9,10]],[[3,4],[2,3]],[[1n,1n<<128n],[1n,1n<<128n]]]){
let a=R(...a0),e=R(...e0);assert(!expectedUpper(a,e));let gap,r;if(cmp(a,half)<=0&&cmp(e,a)>=0){gap=a;r=one}else{gap=one;r=div(add(half,e),R(2))}
let P=[z,gap],Q=[neg(r),r,sub(gap,r),add(gap,r)],S=commonReport(P,Q,e),rank=[0,1];checkCommon(P,Q,e,S);
assert(Q.every(q=>cmp(q,neg(one))>=0&&cmp(q,add(gap,one))<=0));
for(let i=0;i<2;i++){let a=Q[2*i],b=Q[2*i+1];assert(cmp(d(a,P[i]),d(b,P[i]))===0&&label(P,a,rank)!==label(P,b,rank));assert(cmp(d(a,P[0]),d(a,P[1]))!==0&&cmp(d(b,P[0]),d(b,P[1]))!==0)}
let C=compatible(P,e,S);assert(bad(P,C,rank,false)&&bad(P,C,rank,true));hard.push({a:ser(a),epsilon:ser(e),gap:ser(gap),r:ser(r),reports:S.map(ser),queries:Q.map(ser)})}
let zeroCall=[];for(let e of [R(1,100),R(1,2),R(9,10),R(1n,1n<<128n)]){let P=[z,one],j=div(e,R(4)),Q=[sub(half,j),add(half,j)],S=commonReport(P,Q,e);assert(label(P,Q[0],[0,1])!==label(P,Q[1],[0,1]));checkCommon(P,Q,e,S);zeroCall.push({epsilon:ser(e),queries:Q.map(ser),reports:S.map(ser)})}
let result={upper,hard,zeroCall};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1LineOracleData",result);text({upperRegimes:upper.length,upperCases:upper.reduce((s,r)=>s+r.cases,0),oneBad:upper.reduce((s,r)=>s+r.oneBad,0),tieCases:upper.reduce((s,r)=>s+r.tieCases,0),maxPieces:Math.max(...upper.map(r=>r.maxPieces)),hard:hard.length,zeroCall:zeroCall.length})}