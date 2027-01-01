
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

console.log(JSON.stringify([globalCheck(1,true),globalCheck(2,true),globalCheck(5,false)],null,2));
