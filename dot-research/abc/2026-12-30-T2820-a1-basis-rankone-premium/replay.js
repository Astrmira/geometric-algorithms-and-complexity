function replay(){
const A=(v,m)=>{if(!v)throw Error(m)},abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);A(b,"division");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>Q(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},eq=(x,y)=>cmp(x,y)==0,sq=x=>mul(x,x),sum=a=>a.reduce(add,Q(0)),dot=(u,v)=>sum(u.map((x,i)=>mul(x,v[i]))),scale=(u,c)=>u.map(x=>mul(x,c)),vadd=(u,v)=>u.map((x,i)=>add(x,v[i])),vsub=(u,v)=>u.map((x,i)=>sub(x,v[i])),max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b,S=x=>x.map(String),trans=M=>M[0].map((_,i)=>M.map(v=>v[i])),mult=(X,Y)=>{let T=trans(Y);return X.map(v=>T.map(u=>dot(u,v)))},I=d=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Q(i==j?1:0)));
const data={banks:[],angleBanks:[],counts:{physicalComparisons:0,cubeVertices:0,matrixIdentities:0,sineMatrixEntries:0,trigAngleControls:0,rankTwoBoundControls:0}};
function inv(M){let d=M.length,W=M.map((v,i)=>v.concat(I(d)[i]));for(let i=0;i<d;i++){let j=i;while(j<d&&eq(W[j][i],Q(0)))j++;if(j==d)return null;[W[i],W[j]]=[W[j],W[i]];W[i]=scale(W[i],div(Q(1),W[i][i]));for(let k=0;k<d;k++)if(k!=i)W[k]=vsub(W[k],scale(W[i],W[k][i]));}return W.map(v=>v.slice(d))}
function unit(t){let den=add(Q(1),sq(t));return[div(sub(Q(1),sq(t)),den),div(mul(Q(2),t),den)]}
function atanInv(q,n){let a=sum(Array.from({length:n},(_,i)=>Q(i%2?-1:1,BigInt(2*i+1)*BigInt(q)**BigInt(2*i+1)))),b=add(a,Q(n%2?-1:1,BigInt(2*n+1)*BigInt(q)**BigInt(2*n+1)));return[min(a,b),max(a,b)]}
let p=atanInv(5,12),r=atanInv(239,6),pi=[sub(mul(Q(16),p[0]),mul(Q(4),r[1])),sub(mul(Q(16),p[1]),mul(Q(4),r[0]))];
function cosBounds(x,n=9){let t=Q(1),a=t;for(let j=1;j<=n;j++){t=div(mul(t,neg(sq(x))),Q((2*j-1)*(2*j)));a=add(a,t)}let b=add(a,div(mul(t,neg(sq(x))),Q((2*n+1)*(2*n+2))));return[min(a,b),max(a,b)]}
function factor(m){let lo=cosBounds(div(pi[1],Q(m)))[0],hi=cosBounds(div(pi[0],Q(m)))[1];return[mul(Q(m*m,4),sub(Q(1),hi)),mul(Q(m*m,4),sub(Q(1),lo))]}
function actual(U){let d=U.length,us=trans(U),bound=us.map(u=>sum(u.map(x=>Q(abs(x[0]),x[1])))).reduce(max),q=Array.from({length:d},(_,i)=>div(Q(i+1,100*d*d),add(Q(1),bound)));for(let u of us){let t=div(add(Q(2),mul(Q(2),dot(q,u))),dot(u,u)),z=scale(u,t),g=sub(dot(vsub(z,q),vsub(z,q)),dot(q,q));A(cmp(g,Q(0))>0&&eq(g,mul(Q(2),t)),'positive exact actual slack');A(z.every((x,i)=>eq(div(mul(Q(2),x),g),u[i])),'physical normalized normal');data.counts.physicalComparisons++}}
function value(M,B){return sum(M.map((u,i)=>dot(u,B[i])))}
function cubeMax(P){let d=P.length,ps=trans(P),s=ps.reduce(vadd).map(neg),best=dot(s,s),sign=0,last=0;for(let id=0;id<(1<<d);id++){if(id){let code=id^(id>>1),bit=code^last,j=Math.log2(bit);s=vadd(s,scale(ps[j],Q(code&bit?2:-2)));last=code;}let q=dot(s,s);if(cmp(q,best)>0){best=q;sign=last}data.counts.cubeVertices++}let control=mult(P,Array.from({length:d},(_,j)=>[Q(sign&(1<<j)?1:-1)] )).map(a=>a[0]);A(eq(dot(control,control),best),'independent maximizer sign');return{best,sign}}
for(let m=2;m<=12;m++){
 let C=factor(m),cUpper=Q((C[1][0]*1000000000n+C[1][1]-1n)/C[1][1],1000000000),cLower=Q(C[0][0]*1000000000n/C[0][1],1000000000);if(m==2){cLower=cUpper=Q(1)}if(m==3){cLower=cUpper=Q(9,8)}
 for(let kind=0;kind<4;kind++){
  let b=Array.from({length:m},(_,i)=>{let a=Math.PI*i/m+(kind==3?(i%3-1)*.08/m:0);return unit(Q(Math.round(1e7*Math.tan(a/2)),10000000))}),B=b.map(v=>b.map(u=>dot(u,v))),eps=Q(1,kind==0?100:kind==1?10000:kind==2?1000000:20),P=I(m).map((row,i)=>row.map((z,j)=>add(mul(eps,z),i<2?b[j][i]:Q(0)))),Pi=inv(P);A(Pi,'invertible rational generators');
  let U=trans(Pi),M=mult(trans(P),P);
  let id=mult(P,Pi);for(let i=0;i<m;i++)for(let j=0;j<m;j++){A(eq(id[i][j],Q(i==j?1:0)),'exact independent basis inverse');data.counts.matrixIdentities++}
  let orbit=cubeMax(P),T=value(M,B),ratio=div(T,orbit.best);A(cmp(ratio,cUpper)<=0,'rank-two Gram bound');if(kind==2)A(cmp(ratio,sub(cLower,Q(1,1000)))>=0,'rational near-extremal basis');data.counts.rankTwoBoundControls++;
  // Double-angle integral identity uses exact chord directions, independent of matrix/cube control.
  let D=Array.from({length:2},()=>Array.from({length:2},()=>Q(0))),mass=Q(0);
  for(let i=0;i<m;i++){let u=b[i],v=i+1<m?b[i+1]:scale(b[0],Q(-1)),s=sub(mul(u[0],v[1]),mul(u[1],v[0])),ch=vsub(v,u),n=dot(ch,ch);A(cmp(s,Q(0))>0&&cmp(n,Q(0))>0,'positive strict angular gap');mass=add(mass,s);for(let j=0;j<2;j++)for(let k=0;k<2;k++)D[j][k]=add(D[j][k],div(mul(s,mul(ch[j],ch[k])),n))}
  for(let j=0;j<2;j++)for(let k=0;k<2;k++){A(eq(D[j][k],j==k?div(mass,Q(2)):Q(0)),'exact sine-weighted isotropy');data.counts.sineMatrixEntries++}
  actual(U);data.banks.push({m,kind,epsilon:S(eps),basisDeterminable:true,cUpper:S(cUpper),cLower:S(cLower),cubeMaximum:S(orbit.best),sign:orbit.sign,rank2Value:S(T),ratio:S(ratio)});
 }
 // Genuine tangent-angle controls: sum arctan(t_i)=pi/2 by exact positive tangent addition.
 for(let seed=0;seed<20;seed++){
  let t=[],total=Q(0);
  for(let i=0;i<m-1;i++){let x=Q(1+((seed*19+i*7)%19),100*m);let den=sub(Q(1),mul(total,x));A(cmp(den,Q(0))>0,'partial angle sum below pi/2');total=div(add(total,x),den);t.push(x)}
  t.push(div(Q(1),total));let AA=sum(t),BB=sum(t.map(x=>div(x,add(Q(1),sq(x))))),prod=mul(AA,BB);A(cmp(prod,mul(Q(2),cUpper))<=0,'trigonometric product bound');if(m==2)A(eq(prod,Q(2)),'two-angle equality');data.counts.trigAngleControls++;data.angleBanks.push({m,seed,product:S(prod)});
 }
}
return data
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
