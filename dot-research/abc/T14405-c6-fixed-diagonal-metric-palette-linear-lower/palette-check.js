
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}

function comb(n,k){let a=[],r=[];function f(i){if(a.length===k){r.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1);a.pop()}}f(0);return r}
const C=[[32n,126n],[-50n,120n],[-112n,-66n],[78n,-104n]].map(a=>a.map(x=>100n*x)),R=13000n,aD=10000n,bN=1000000n;
let seed=917245;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function jit(){return BigInt(rnd()%101-50)}
function mk(){let P=C.map(x=>x.slice());let X=C.map(p=>p[0]).sort((a,b)=>a<b?-1:1),Y=C.map(p=>p[1]).sort((a,b)=>a<b?-1:1);
for(let i=0;i<3;i++){let z=(X[i]+X[i+1])/2n;P.push([z+jit(),100000n+jit()],[z+jit(),-100000n+jit()]);}
for(let i=0;i<3;i++){let z=(Y[i]+Y[i+1])/2n;P.push([100000n+jit(),z+jit()],[-100000n+jit(),z+jit()]);}
return P}
let sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function dif(A,B,C,D){let u=sub(B,A),v=sub(D,C),w=sub(C,A),d=cross(u,v),s=cross(w,v),r=cross(w,u);if(d<0n){d=-d;s=-s;r=-r}if(!(d>0n&&s>0n&&s<d&&r>0n&&r<d))return null;return [0,1].map(i=>(d-s)*A[i]**2n+s*B[i]**2n-(d-r)*C[i]**2n-r*D[i]**2n)}
function baseCheck(P){if(P.slice(4).some(([x,y])=>x*x+y*y<=R*R))throw Error("inside blocker");
let rows=[],minX=null,minY=null;for(let I of comb(4,2)){let [i,j]=I,L=P[i],M=P[j],got=[null,null];for(let h=0;h<6;h++){let d=dif(L,M,P[4+2*h],P[5+2*h]);if(!d)continue;let [x,y]=d;if(h<3&&x>0n&&aD*x+y>0n)got[0]={h,x:x.toString(),y:y.toString(),margin:(aD*x+y).toString()};if(h>=3&&y>0n&&x+bN*y>0n)got[1]={h,x:x.toString(),y:y.toString(),margin:(x+bN*y).toString()};}
if(got.some(v=>!v))throw Error("no cut proof");rows.push({I,vertical:got[0],horizontal:got[1]})}
let rank=det(P.slice(0,4).map(([x,y])=>[1n,x,y,x*x]));if(!rank)throw Error("rank");return {rows,rank:rank.toString()}}
function globalCheck(g,full){let P=Array.from({length:g},mk),base=P.map(baseCheck),S=1000000n**BigInt(g-1),Q=[],Ax=[];for(let j=0;j<g;j++){let s=1000000n**BigInt(j),shift=400000n*BigInt(j);Ax.push({s,shift});for(let [x,y] of P[j])Q.push([(x+shift)*S,y*(S/s)]);}
let checks=0;for(let j=0;j<g;j++){let {s,shift}=Ax[j];for(let i=0;i<Q.length;i++){let [X,Y]=Q[i],v=(X-shift*S)**2n+(s*Y)**2n-(R*S)**2n,mark=i>=16*j&&i<16*j+4;if(mark?v!==0n:v<=0n)throw Error("bad global support");checks++}}
let H=Q.map(([x,y])=>[S*S,x*S,y*S,x*x,y*y]),gp=0,zero=0,proj=0,projZero=0;if(full){for(let I of comb(Q.length,5)){gp++;if(!det(I.map(i=>H[i])))zero++;}for(let I of comb(Q.length,3)){proj++;if(!det(I.map(i=>H[i].slice(0,3))))projZero++;}}
return {g,points:Q.length,base,checks,gp,zero,proj,projZero,bank:P.map(B=>B.map(p=>p.map(String))),intervals:Ax.map(({s})=>[[(s*s).toString(),aD.toString()],[(bN*s*s).toString(),"1"]])}}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a}
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function cmp(a,b){let s=a[0]*b[1]-b[0]*a[1];return s<0n?-1:s>0n?1:0}
function txt(a){return a===null?null:a.map(String)}
function allIntervals(P){let N=P.length,I=new Map(),constraints=0,empty=0;let dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let u=sub(P[j],P[i]),D=dot(u,u),Q=[],R=[],L=rat(0n),H=null,ok=true;
function cut(a,b){constraints++;if(b===0n){if(a<0n)ok=false;return}let x=rat(-a,b);if(b>0n){if(cmp(x,L)>0)L=x}else if(H===null||cmp(x,H)<0)H=x}
for(let k=0;k<N;k++)if(k!==i&&k!==j){let v=sub(P[k],P[i]),s=dot(u,v),h=cross(u,v),r=[0,1].map(d=>D*(P[k][d]**2n-P[i][d]**2n)-s*(P[j][d]**2n-P[i][d]**2n));if(h>0n)Q.push([h,r]);else if(h<0n)R.push([h,r]);else cut(...r)}
for(let [a,A] of R)for(let [b,B] of Q)cut(b*A[0]-a*B[0],b*A[1]-a*B[1]);
if(H!==null&&(cmp(H,L)<0||cmp(H,rat(0n))<=0))ok=false;
I.set(i+","+j,ok?[L,H]:null);if(!ok)empty++;}
return {I,constraints,empty}}
function allFaces(P,intervals){let rows=P.map(([x,y])=>[1n,x,y,x*x,y*y]),N=P.length,F=[],count=0;
const subcol=(r,c)=>r.slice(0,3).concat(r[c]);let abs=x=>x<0n?-x:x;
for(let J of comb(N,4)){let W=J.map(i=>rows[i]),a=det(W.map(r=>subcol(r,3))),b=det(W.map(r=>subcol(r,4)));if(a*b>=0n)continue;let A=abs(b),B=abs(a),t=rat(B,A),base=det(W.slice(0,3).map(r=>r.slice(0,3)));if(!base)throw Error("collinear");let q=W.slice(0,3).map(r=>r.slice(0,3).concat(A*r[3]+B*r[4])),ok=true;
for(let j=0;j<N;j++)if(!J.includes(j)){let r=rows[j],D=det([...q,r.slice(0,3).concat(A*r[3]+B*r[4])]);if(D*base<=0n){ok=false;break}}
if(!ok)continue;let l=null,h=null,inf=false;for(let [i,j] of comb(4,2)){let w=intervals.get(J[i]+","+J[j]);if(!w||cmp(t,w[0])<0||w[1]!==null&&cmp(t,w[1])>0)throw Error("facet misses pair interval");count++;
if(l===null||cmp(w[0],l)<0)l=w[0];if(w[1]===null)inf=true;else if(h===null||cmp(w[1],h)>0)h=w[1];}
F.push({J,t,L:l,H:inf?null:h})}
return {F,count}}
function palette(F){let rem=F.slice(),times=[],cert=[];while(rem.length){let best=null;for(let x of rem)if(x.H!==null&&(best===null||cmp(x.H,best.H)<0))best=x;
let t;if(best!==null)t=best.H;else{best=rem[0];let mx=rat(0n);for(let x of rem)if(cmp(x.L,mx)>0)mx=x.L;t=rat(mx[0]+mx[1],mx[1])}
times.push(t);cert.push(best);rem=rem.filter(x=>cmp(t,x.L)<0||x.H!==null&&cmp(t,x.H)>0)}
for(let i=1;i<cert.length;i++){if(cert[i-1].H===null||cmp(cert[i].L,cert[i-1].H)<=0)throw Error("not disjoint")}
return {times:times.map(txt),witness:cert.map(x=>x.J)}}
function fullPalette(bank){let S=1000000n**BigInt(bank.length-1),P=[];for(let j=0;j<bank.length;j++){let scale=1000000n**BigInt(j),shift=400000n*BigInt(j);for(let [x,y] of bank[j])P.push([(BigInt(x)+shift)*S,BigInt(y)*(S/scale)])}
let {I,constraints,empty}=allIntervals(P),{F,count}=allFaces(P,I),p=palette(F);return {N:P.length,intervals:I.size,constraints,empty,facets:F.length,pairTests:count,palette:p,marked:F.filter(x=>x.J.every((v,i)=>v===16*Math.floor(v/16)+i)&&Math.floor(x.J[0]/16)===Math.floor(x.J[3]/16)).map(x=>({J:x.J,t:txt(x.t),L:txt(x.L),H:txt(x.H)}))}}

const BANKS=[[[["3200","12600"],["-5000","12000"],["-11200","-6600"],["7800","-10400"],["-8069","100005"],["-8078","-100007"],["-910","100011"],["-926","-100021"],["5498","100030"],["5506","-100035"],["99987","-8482"],["-99975","-8478"],["99962","2726"],["-100046","2736"],["100004","12338"],["-100032","12343"]]],[[["3200","12600"],["-5000","12000"],["-11200","-6600"],["7800","-10400"],["-8135","100015"],["-8062","-100013"],["-937","99983"],["-851","-100049"],["5512","99972"],["5489","-99973"],["100003","-8477"],["-99987","-8460"],["100030","2703"],["-99970","2672"],["100009","12289"],["-100009","12272"]],[["3200","12600"],["-5000","12000"],["-11200","-6600"],["7800","-10400"],["-8134","100038"],["-8115","-100005"],["-861","99974"],["-925","-99979"],["5542","99956"],["5492","-99966"],["100015","-8450"],["-100050","-8496"],["100033","2705"],["-99961","2709"],["99986","12343"],["-99990","12277"]]]];
console.log(JSON.stringify(BANKS.map(fullPalette),null,2));
