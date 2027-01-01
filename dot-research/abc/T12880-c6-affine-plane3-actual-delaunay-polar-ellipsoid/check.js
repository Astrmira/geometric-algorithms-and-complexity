"use strict";
// Certified real algebraic contacts: exact scaled rational intervals at every operation.
// Analytic construction guarantees incidences exactly; intervals prove strict other-power and determinant signs.
const D=10n**70n,Z=[0n,0n],O=[D,D],TWO=[2n*D,2n*D],A=(b,m)=>{if(!b)throw Error(m)};
function f(n,d){A(d>0n,"den");let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function ceil(n,d){return -f(-n,d)}
function R(n,d=1){n=BigInt(n);d=BigInt(d);return [f(n*D,d),ceil(n*D,d)]}
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y),neg=a=>[-a[1],-a[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>add(a,neg(b)),
mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return [f(min(v),D),ceil(max(v),D)]},div=(a,b)=>{A(b[0]>0n||b[1]<0n,"den excludes zero");if(b[1]<0n)return div(neg(a),neg(b));let v=a.flatMap(x=>b.map(y=>[f(x*D,y),ceil(x*D,y)]));return [min(v.map(x=>x[0])),max(v.map(x=>x[1]))]},sq=a=>mul(a,a),
V=(...a)=>a.map(x=>R(x)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,x)=>a.map(v=>mul(v,x)),
dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),
cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],
sgn=a=>a[0]>0n?1:a[1]<0n?-1:0;
function isqrt(n){A(n>=0n,"sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{A(a[0]>=0n,"sqrt interval positive");let l=isqrt(a[0]*D),u=isqrt(a[1]*D);return [l,u+(u*u===a[1]*D?0n:1n)]},unit=a=>scale(a,div(O,sqrt(norm(a)))),pow=(a,n)=>{let b=O;for(let i=0;i<n;i++)b=mul(a,b);return b;};
let seed=123179n;const rand=n=>{seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));};
function det(M){let n=M.length;if(n===1)return M[0][0];let y=Z;for(let j=0;j<n;j++){let t=mul(M[0][j],det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))));y=j%2?sub(y,t):add(y,t);}return y;}

function gauss(M,y){let n=y.length;if(!n)return [];let a=M.map((r,i)=>r.concat(y[i]?[y[i]]:[Z]));for(let i=0;i<n;i++){let j=i;while(j<n&&!sgn(a[j][i]))j++;A(j<n,"Gram rank");[a[i],a[j]]=[a[j],a[i]];let v=a[i][i];a[i]=a[i].map(w=>div(w,v));for(let k=0;k<n;k++)if(k!==i){let t=a[k][i];a[k]=a[k].map((w,l)=>sub(w,mul(t,a[i][l])));}}return a.map(r=>r[n]);}
function prod(A,B){let c=Array.from({length:A.length+B.length-1},()=>Z);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)c[i+j]=add(c[i+j],mul(A[i],B[j]));return c;}

const data=[[["4950938832","12090434701"],["10125228288","12090434701"],["-1594981752","12090434701"],["4074628973","12090434701"]],[["257847296","384498201"],["185903296","384498201"],["68065280","128166067"],["71397913","384498201"]],[["-245547032","2469621993"],["18206414080","22226597937"],["12039725440","22226597937"],["3565023505","22226597937"]],[["100259208","355968755"],["265368618","355968755"],["98295606","355968755"],["191257199","355968755"]],[["1999046656","3933502001"],["2273372352","3933502001"],["2184622080","3933502001"],["1239134769","3933502001"]],[["97689600","443424281"],["366743040","443424281"],["195506400","443424281"],["119827481","443424281"]],[["50285286","148516289"],["106157826","148516289"],["83395332","148516289"],["36113885","148516289"]],[["530604","1527457"],["446148","1527457"],["793152","1527457"],["1106095","1527457"]],[["2760615000","3532262449"],["1949418900","3532262449"],["-867335040","3532262449"],["550798249","3532262449"]]],T=[[0,1,6],[0,2,3],[0,4,5],[0,7,8],[1,2,4],[1,3,7],[1,5,8],[2,5,7],[2,6,8],[3,4,8],[3,5,6],[4,6,7]],facets=[[0,1,4,6],[0,1,4,8],[0,1,5,6],[0,1,5,8],[0,2,3,5],[0,2,3,7],[0,2,5,8],[0,2,7,8],[0,3,4,5],[0,3,4,8],[0,3,7,8],[0,4,5,6],[1,2,4,6],[1,2,4,7],[1,2,6,8],[1,2,7,8],[1,3,4,7],[1,3,4,8],[1,3,7,8],[1,5,6,8],[2,3,5,7],[2,4,6,7],[2,5,6,7],[2,5,6,8],[3,4,5,6],[3,4,6,7],[3,5,6,7]],MatInts=[[24442356,0,0,0],[-22613438,25714170,0,0],[-2529224,4490990,45552427,0],[-6193304,-16015947,59414215,15331764]],cInts=[-178652382,-454036609,-199378401,-363207044],levelInt=551380351;
const ab=x=>x<0n?-x:x,gcd=(a,b)=>{a=ab(a);b=ab(b);while(b){let c=a%b;a=b;b=c;}return a;};
function fr(a,b=1n){a=BigInt(a);b=BigInt(b);A(b!==0n,"rat denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const fa=(a,b)=>fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fn=a=>[-a[0],a[1]],fs=(a,b)=>fa(a,fn(b)),fm=(a,b)=>fr(a[0]*b[0],a[1]*b[1]),fd=(a,b)=>fr(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,F0=fr(0),F1=fr(1),F2=fr(2),fh=fr(1,2),fadd=(a,b)=>a.map((x,i)=>fa(x,b[i])),fsub=(a,b)=>a.map((x,i)=>fs(x,b[i])),fscale=(a,b)=>a.map(x=>fm(x,b)),fdot=(a,b)=>a.reduce((s,x,i)=>fa(s,fm(x,b[i])),F0),fnorm=a=>fdot(a,a),Iv=a=>R(a[0],a[1]),Ivec=a=>a.map(Iv),fmv=(M,x)=>M.map(a=>fdot(a,x));
function idet(M){let a=M.map(x=>x.slice()),s=1n,d=1n,n=a.length;for(let j=0;j<n-1;j++){let k=j;while(k<n&&a[k][j]===0n)k++;if(k===n)return 0n;if(k!==j){[a[k],a[j]]=[a[j],a[k]];s=-s;}let p=a[j][j];for(let i=j+1;i<n;i++)for(let l=j+1;l<n;l++){let q=p*a[i][l]-a[i][j]*a[j][l];A(q%d===0n,"Bareiss");a[i][l]=q/d;}for(let i=j+1;i<n;i++)a[i][j]=0n;d=p;}return s*a[n-1][n-1];}
const P=data.map(a=>a.map(v=>fr(v[0],v[1]))),P0=P.reduce((s,p)=>fadd(s,fscale(p,fr(1,9))),Array(4).fill(F0)),V0=P.map(p=>fsub(p,P0)),Ph=P.map(a=>{let d=a.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);return [d,...a.map(v=>v[0]*d/v[1])];}),Y=facets.map(F=>{let M=F.map(i=>Ph[i]),l=Array.from({length:5},(_,j)=>(j%2?-1n:1n)*idet(M.map(r=>r.filter((_,i)=>i!==j)))),out=Ph.find((_,i)=>!F.includes(i)),s=l.reduce((a,x,i)=>a+x*out[i],0n);A(s!==0n,"facet strict");if(s<0n)l=l.map(x=>-x);let d=fa(fr(l[0]),fdot(l.slice(1).map(x=>fr(x)),P0));A(sg(d)>0,"polar norm");return l.slice(1).map(x=>fd(fr(x),d));});
let polarSigns=0;for(let i=0;i<Y.length;i++)for(let j=0;j<P.length;j++){A(sg(fa(F1,fdot(Y[i],V0[j])))===(facets[i].includes(j)?0:1),"strict polar facet");polarSigns++;}
const M=MatInts.map(a=>a.map(x=>fr(x,100000000))),c=cInts.map(x=>fr(x,100000000)),level=fr(levelInt,100000000),eps=fr(1,2);
function coeff(p,q){let a=fmv(M,fsub(p,c)),d=fmv(M,q);return [fnorm(d),fm(F2,fdot(a,d)),fs(fnorm(a),level)];}
function evalq(C,t){return fa(fm(t,fa(fm(t,C[0]),C[1])),C[2]);}
function interiorSign(C,t,s){let v=t;for(let k=1;k<120;k++){if(sg(v)>0&&sg(fs(F1,v))>0&&sg(evalq(C,v))===s)return v;v=fa(fm(t,fs(F1,fr(1,10n**BigInt(k)))),fm(fh,fr(1,10n**BigInt(k))));}throw Error("no strict interior param");}
function rootBracket(C,a,b){let sa=sg(evalq(C,a)),sb=sg(evalq(C,b));A(sa*sb===-1,"opposite signs");if(sg(fs(a,b))>0){[a,b]=[b,a];[sa,sb]=[sb,sa];}
 for(let k=0;k<210;k++){let m=fm(fh,fa(a,b)),sm=sg(evalq(C,m));if(!sm)return [m,m];if(sm===sa)a=m;else b=m;}return [a,b];}
function intervalP(p,q,B){let t=[Iv(B[0])[0],Iv(B[1])[1]];return plus(Ivec(p),scale(Ivec(q),t));}
let rays=[],edgeChecks=[];
for(let I of T){let F=facets.map((F,j)=>I.every(i=>F.includes(i))?j:-1).filter(j=>j>=0);A(F.length===2,"ridge");let p=Y[F[0]],q=fsub(Y[F[1]],p),C=coeff(p,q),tm=fd(fn(C[1]),fm(F2,C[0]));if(sg(tm)<0)tm=F0;if(sg(fs(tm,F1))>0)tm=F1;let ta=sg(fs(evalq(C,F0),evalq(C,F1)))>0?F0:F1;A(sg(evalq(C,tm))<0&&sg(evalq(C,ta))>0,"strict ellipsoid crossing");let ti=interiorSign(C,tm,-1),to=interiorSign(C,ta,1),B=rootBracket(C,ti,to),U=intervalP(p,q,B);A(sg(B[0])>0&&sg(fs(F1,B[1]))>0,"open edge");
 for(let j=0;j<P.length;j++)if(!I.includes(j))A(sgn(add(O,dot(U,Ivec(V0[j]))))>0,"strict chosen dual support");
 rays.push({I,Y:U,p,q,ti,to});edgeChecks.push({F,insideValue:[evalq(C,ti)[0].toString().length,evalq(C,ti)[1].toString().length],interior:true});
}
// pick a dual ellipsoid null pole in strict polar interior using rational shrink of an edge bracket.
let e=rays[0],vi=fadd(e.p,fscale(e.q,e.ti)),vo=fadd(e.p,fscale(e.q,e.to)),shrink;
for(let k=1;k<100;k++){shrink=fs(F1,fr(1,10n**BigInt(k)));let a=fscale(vi,shrink),b=fscale(vo,shrink);if(sg(coeff(a,Array(4).fill(F0))[2])<0&&sg(coeff(b,Array(4).fill(F0))[2])>0){vi=a;vo=b;break;}A(k<99,"interior pole bracket");}
for(let p of [vi,vo])for(let j=0;j<P.length;j++)A(sg(fa(F1,fdot(p,V0[j])))>0,"polar interior bracket");
let q=fsub(vo,vi),PB=rootBracket(coeff(vi,q),F0,F1),Ypole=intervalP(vi,q,PB),Mi=M.map(Ivec),ci=Ivec(c),l=sqrt(Iv(level)),trans=y=>scale(Mi.map(a=>dot(a,minus(y,ci))),div(O,l)),Up=trans(Ypole),U=rays.map(a=>trans(a.Y));
let angleDen=U.map(u=>sub(O,dot(u,Up)));A(angleDen.every(x=>sgn(x)>0),"pole distinct");
let X4=U.map((u,i)=>scale(minus(u,scale(Up,dot(u,Up))),div(O,angleDen[i]))),ownerS=[],poleSigns=0,analyticSigns=0,analyticInc=0,analyticVolumes=0;
// algebraic sphere power formula in tangent R^3 realized as Up^perp in R^4
let MT=Array.from({length:4},(_,i)=>Mi.map(x=>x[i]));
for(let i=0;i<P.length;i++){
 let v=Ivec(V0[i]),aa=scale(gauss(MT,v),l),b=add(O,dot(ci,v)),ap=dot(aa,Up),d=add(b,ap);A(sgn(d)>0,"pole positive support");poleSigns++;let aPerp=minus(aa,scale(Up,ap)),C=scale(aPerp,neg(div(O,d))),h=div(sub(b,ap),d),r2=sub(norm(C),h);A(sgn(r2)>0,"real positive sphere radius");ownerS.push({C,r2});
 for(let j=0;j<X4.length;j++){let v=sub(norm(minus(X4[j],C)),r2);if(T[j].includes(i)){A(v[0]<=0n&&v[1]>=0n,"analytic incidence enclosure");analyticInc++;}else{A(sgn(v)>0,"actual strict algebraic sphere power");analyticSigns++;}}
 let Pts=X4.filter((_,j)=>T[j].includes(i)),D0=Pts.slice(1).map(p=>minus(p,Pts[0])),G=D0.map(p=>D0.map(q=>dot(p,q)));A(sgn(det(G))>0,"affine independent real contacts");analyticVolumes++;
}
let basis=[];for(let i=0;i<4;i++){let v=Array.from({length:4},(_,j)=>i===j?O:Z);v=minus(v,scale(Up,dot(v,Up)));for(let q of basis)v=minus(v,scale(q,dot(v,q)));if(sgn(norm(v))>0)basis.push(unit(v));if(basis.length===3)break;}A(basis.length===3,"tangent basis");let X=X4.map(p=>basis.map(b=>dot(b,p)));
// Rationalize the actual sites and independently recompute all their circumspheres using integer determinants.
let den=10n**12n,Pi=X.map(x=>x.map(v=>((v[0]+v[1])*den)/(2n*D))),Si=Pi.length,U0=Array.from({length:Si},(_,i)=>i),subI=(a,b)=>a.map((x,i)=>x-b[i]),addI=(a,b)=>a.map((x,i)=>x+b[i]),scaleI=(a,b)=>a.map(x=>x*b),dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),crossI=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],normI=a=>dotI(a,a);
let allSphere=0,volumes=0,all4=0,all5=0,gp4=0,gp5=0,H=Array.from({length:P.length},(_,i)=>T.map((t,k)=>t.includes(i)?k:-1).filter(k=>k>=0));
for(let i=0;i<H.length;i++){let Q=H[i].map(k=>Pi[k]),p=Q[0],a=Q.slice(1).map(x=>subI(x,p)),y=a.map(normI),d=2n*dotI(a[0],crossI(a[1],a[2])),N=addI(addI(scaleI(crossI(a[1],a[2]),y[0]),scaleI(crossI(a[2],a[0]),y[1])),scaleI(crossI(a[0],a[1]),y[2]));A(d!==0n,"rounded tetra volume");if(d<0n){d=-d;N=scaleI(N,-1n);}for(let j=0;j<Si;j++){let q=subI(Pi[j],p),g=d*normI(q)-2n*dotI(N,q);A(H[i].includes(j)?g===0n:g>0n,"rounded actual strict sphere");allSphere++;}volumes++;}
function comb(a,r,f,p=[],i=0){if(!r){f(p);return;}for(let j=i;j<=a.length-r;j++)comb(a,r-1,f,[...p,a[j]],j+1);}
comb(U0,4,I=>{let p=I.map(i=>Pi[i]);all4++;if(dotI(subI(p[1],p[0]),crossI(subI(p[2],p[0]),subI(p[3],p[0])))!==0n)gp4++;});
comb(U0,5,I=>{let p=I.map(i=>[1n,...Pi[i],normI(Pi[i])]);all5++;if(idet(p)!==0n)gp5++;});
A(gp4===all4&&gp5===all5,"rounded stock global GP");
console.log(JSON.stringify({owners:P.length,sites:T.length,polarSigns,edgeInteriors:edgeChecks.length,poleSigns,analyticSigns,analyticInc,analyticVolumes,rounded:{denominator:String(den),sphereSigns:allSphere,volumes,all4,gp4,all5,gp5,coordinates:Pi.map(p=>p.map(String)),tetrahedra:H},ellipsoidM:MatInts,ellipsoidCenter:cInts,ellipsoidLevel:levelInt,parameterDenominator:100000000},null,2));
