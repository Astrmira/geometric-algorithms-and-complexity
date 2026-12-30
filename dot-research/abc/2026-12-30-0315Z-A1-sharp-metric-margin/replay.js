/* Exact controls for sharp metric external-query margin bound 2/eta-1. */
const assert=(c,m)=>{if(!c)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),sq=a=>mul(a,a),z=R(0),one=R(1),V=(a,b)=>[a,b],vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>add(sq(a[0]),sq(a[1])),d2=(a,b)=>norm(vs(a,b)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),N=[[1,3],[0,2],[1,3],[0,2]],S=0,U=1,T=2,VV=3;
const ser=a=>a.map(String);function row(P,s,t){return N[s].map(u=>({u,d:d2(P[u],P[t])})).sort((a,b)=>cmp(a.d,b.d))[0]}
function checkMargin(P,eta){let count=0,delta=sub(one,eta);for(let s=0;s<4;s++)for(let t=0;t<4;t++)if(s!==t){let e=row(P,s,t),D=d2(P[s],P[t]);assert(cmp(e.d,mul(sq(delta),D))<=0);count++}return count}
function stop(P,q,strict){let Ds=d2(q,P[S]),Dt=d2(q,P[T]);assert(N[S].every(u=>strict?cmp(Ds,d2(q,P[u]))<0:cmp(Ds,d2(q,P[u]))<=0));assert([S,U,VV].every(u=>cmp(Dt,d2(q,P[u]))<0));return div(Ds,Dt)}
function base(eta){let delta=sub(one,eta),a=div(delta,R(2));return [V(one,z),V(neg(delta),z),V(z,z),V(one,a)]}
let exact=[];for(let eta0 of [[1,1000],[1,16],[1,8],[1,3],[1,2],[3,4],[9,10],[999,1000],[(1n<<128n)-1n,1n<<128n],[1n,1n<<128n]]){let eta=R(...eta0),P=base(eta),q=V(div(eta,R(2)),z),count=checkMargin(P,eta),e=row(P,S,T);assert(e.u===U&&cmp(div(e.d,d2(P[S],P[T])),sq(sub(one,eta)))===0);
let r=stop(P,q,false),bound=sq(sub(div(R(2),eta),one));assert(cmp(r,bound)===0);exact.push({eta:ser(eta),rows:count,ratio2:ser(r)})}
function proper(P,a,b,c,d){return ori(P[a],P[b],P[c])*ori(P[a],P[b],P[d])<0&&ori(P[c],P[d],P[a])*ori(P[c],P[d],P[b])<0}
let near=[];for(let eta0 of [[1,10],[1,3],[1,2],[9,10]])for(let h of [8,16,32,64,128]){
let eta=R(...eta0),gap=div(sub(one,eta),R(1n<<BigInt(h))),ee=add(eta,gap),P=base(ee),v=P[VV][1],delta=neg(P[U][0]),height=mul(sq(gap),div(mul(delta,v),R(2)));
P[T]=V(z,height);let q=V(add(div(ee,R(2)),height),z),count=checkMargin(P,eta),r=stop(P,q,true);
let bound=sq(sub(div(R(2),eta),one));assert(cmp(r,bound)<0);
let orientations=[],pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){pairs.push(ser(d2(P[i],P[j])).join("/"));for(let k=j+1;k<4;k++)orientations.push(ori(P[i],P[j],P[k]))}
assert(orientations.every(Boolean)&&new Set(pairs).size===6);
assert(!proper(P,0,1,2,3)&&!proper(P,1,2,3,0));assert(ori(P[U],P[S],P[T])>0&&ori(P[S],P[VV],P[T])>0&&ori(P[VV],P[U],P[T])>0);
near.push({eta:ser(eta),h,etaNominal:ser(ee),height:ser(height),rows:count,ratio2:ser(r),bound2:ser(bound),orientations})}
let result={exact,near};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1SharpMarginData",result);text({exact:exact.length,near:near.length,rows:12*(exact.length+near.length),orientationChecks:4*near.length,distinctDistanceChecks:15*near.length,planePairs:2*near.length})}