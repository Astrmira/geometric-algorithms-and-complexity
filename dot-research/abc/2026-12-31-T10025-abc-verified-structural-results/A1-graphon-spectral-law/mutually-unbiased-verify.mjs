// Exact binary-symplectic MUETF and finite-field MUB controls with actual compact Gram geometry.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={muBanks:0,characterRows:0,muGramRows:0,muTightEntries:0,muPhysicalStocks:0,mubBanks:0,fieldProducts:0,traceRows:0,characterDifferenceRows:0,characterSummands:0,mubPhysicalStocks:0,actualTypeTriples:0,allSignTriples:0,physicalSiteCount:0,physicalArcs:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
function isqrt(x){if(x<2n)return x;let z=1n<<B(Math.ceil(x.toString(2).length/2));while(true){let y=(z+x/z)>>1n;if(y>=z)return z;z=y;}}
const U=1n<<100n;function root(x){let z=isqrt(x[0]*U*U/x[1]);let lo=q(z,U),hi=q(z+1n,U);ck(cmp(sq(lo),x)<=0&&cmp(sq(hi),x)>0,"exact sqrt interval");return[lo,hi];}
function dot(a,b){return a.reduce((z,x,i)=>z+x*b[i],0);}
function tr(A){return A[0].map((_,i)=>A.map(r=>r[i]));}
function gram(A){return A.map(a=>A.map(b=>dot(a,b)));}
function compactPhysical(N,gam,sign,types,mult,kind){let lo=div(O,mul(q(2*N),gam[1])),hi=div(O,mul(q(2*N),gam[0])),t=div(mul(q(2),hi),sub(O,mul(q(2),hi))),k=mul(mult,hi),Alo=div(sub(sub(O,q(1,N)),hi),q(2)),Ahi=div(sub(sub(O,q(1,N)),lo),q(2)),dmin=sub(O,mul(q(2),hi)),tar=mul(Ahi,sq(t));
 ck(cmp(t,O)<0&&cmp(k,O)<0&&cmp(Alo,Z)>0,"actual compact Gram parameters");
 ck(cmp(mul(sq(k),add(mul(Alo,sq(t)),mul(sub(O,t),dmin))),tar)>0,"actual strict badness for every distinct pair");
 for(let a of [-1,0,1])for(let b of [-1,0,1])for(let c of [-1,0,1]){let gap=mul(q(a-b),a>=b?hi:lo),dsj=sub(O,mul(q(1-c),hi));ck(cmp(mul(t,dsj),gap)>=0,"all possible actual sign overlaps have no third improve");I.allSignTriples++;}
 for(let z=0;z<4096;z++){let i=(z*73+11)%types,s=(z*127+3)%types,j=(z*37+5)%types,a=sign(i,s),b=sign(i,j),c=sign(s,j),D=sub(O,mul(q(1-a),hi));
  ck([-1,0,1].includes(a)&&[-1,0,1].includes(b)&&[-1,0,1].includes(c),"actual type signs");
  let gap=mul(q(a-b),a>=b?hi:lo),dsj=sub(O,mul(q(1-c),hi));
  ck(cmp(mul(t,dsj),gap)>=0&&cmp(mul(sq(k),add(mul(Alo,sq(t)),mul(sub(O,t),D))),tar)>0,"direct physical Gram private query inequalities");I.actualTypeTriples++;
 }
 I.physicalSiteCount+=N;I.physicalArcs+=N*(N-1);if(kind==="mu")I.muPhysicalStocks++;else I.mubPhysicalStocks++;
}
let records=[];
for(let s=2;s<=4;s++){
 let H=1<<s,N=H*H,K=[],L=[],r=(N-1)/3;
 function Q(x){let z=0;for(let i=0;i<2*s;i+=2)z^=((x>>i)&1)*((x>>(i+1))&1);return z;}
 function BB(x,y){let z=0;for(let i=0;i<2*s;i+=2)z^=(((x>>i)&1)*((y>>(i+1))&1))^(((x>>(i+1))&1)*((y>>i)&1));return z;}
 for(let x=0;x<N;x++)(Q(x)?K:L).push(x);
 let k=K.length,l=L.length;ck(k===H*(H-1)/2&&l===H*(H+1)/2,"binary quadratic level counts");let X=K.map(x=>L.map(y=>BB(x,y)?-1:1)),V=gram(X),W=gram(tr(X)),sig=3*N/4;
 for(let i=0;i<k;i++)for(let j=0;j<k;j++){
  ck(V[i][j]===(i===j?l:(Q(K[i]^K[j])?-1:1)*H/2),"actual binary Fourier row projection identity");
  ck(dot(V[i],V[j])===sig*V[i][j],"actual MUETF equal singular values, rank formula");I.muGramRows++;I.muTightEntries++;
 }
 for(let i=0;i<l;i++)for(let j=0;j<l;j++){ck(W[i][j]=== (i===j?k:(Q(L[i]^L[j])?1:-1)*H/2),"actual binary Fourier column projection identity");I.muGramRows++;}
 ck(k*l===r*sig,"actual finite rank trace");I.characterRows+=k*l;
 let ek=q(H+1,3),el=q((H-1)*(H+4),3*H),C=root(q(r)),lowbeta=div(sub(q(r),mul(ek,el)),sub(mul(q(2),C[1]),add(ek,el))),hibeta=div(sub(q(r),mul(ek,el)),sub(mul(q(2),C[0]),add(ek,el)));
 let c0=Math.sqrt(r),p0=(c0-Number(el[0])/Number(el[1]))/(2*c0-Number(ek[0])/Number(ek[1])-Number(el[0])/Number(el[1])),a=Math.round(100*p0);
 let repK=a*l,repL=(100-a)*k,nphys=2*(k*repK+l*repL),p=q(k*repK,nphys/2),A=mul(p,ek),Z2=mul(sub(O,p),el),D=add(sq(sub(A,Z2)),mul(q(4*r),mul(p,sub(O,p)))),Dbr=root(D),gam=[div(add(add(A,Z2),Dbr[0]),q(4*r)),div(add(add(A,Z2),Dbr[1]),q(4*r))];
 ck(cmp(gam[0],div(ek,q(2*r)))>0&&cmp(gam[0],div(el,q(2*r)))>0,"mixed spectral value beats isolated frames");
 ck(cmp(mul(q(2*r),gam[0]),sub(lowbeta,q(1,1000)))>0&&cmp(mul(q(2*r),gam[1]),hibeta)<=0,"finite mass near exact optimal mixture");
 let t=k+l;function sign(i,j){let a=i<t?1:-1,b=j<t?1:-1;i%=t;j%=t;let z=i<k?(j<k?V[i][j]:X[i][j-k]):(j<k?X[j][i-k]:W[i-k][j-k]);return a*b*Math.sign(z);}
 compactPhysical(nphys,gam,sign,2*t,q(10,7),"mu");records.push({kind:"MUETF",s,r,k,l,mass:p.map(String),gammaLower:gam[0].map(String),gammaUpper:gam[1].map(String)});I.muBanks++;
}
for(let s=1;s<=4;s++){
 let Q=1<<s,r=Q*Q,poly=[0,3,7,11,19][s];
 function mulGF(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&Q)a^=poly;}return z;}
 function trace(x){let z=x,t=x;for(let j=1;j<s;j++){t=mulGF(t,t);z^=t;}ck(z===0||z===1,"absolute trace is GF2");return z;}
 let mult=Array.from({length:Q},(_,a)=>Array.from({length:Q},(_,b)=>mulGF(a,b))),chi=Array.from({length:Q},(_,a)=>trace(a)?-1:1);
 for(let a=0;a<Q;a++){ck(new Set(mult[a]).size===(a?Q:1),"finite field multiplication bijective");ck(mult[a].reduce((z,x)=>z+chi[x],0)===(a?0:Q),"nondegenerate additive trace characters");I.traceRows++;I.fieldProducts+=Q;}
 let S=Array.from({length:Q},()=>Array.from({length:Q},()=>Array(Q).fill(0)));
 for(let a=0;a<Q;a++)for(let b=0;b<Q;b++)for(let c=0;c<Q;c++){
  let z=0;for(let x=0;x<Q;x++)for(let y=0;y<Q;y++){z+=chi[mult[a][mult[x][y]]^mult[b][x]^mult[c][y]];I.characterSummands++;}
  S[a][b][c]=z;ck(a?Math.abs(z)===Q:z===(b||c?0:r),"exact all field coefficient difference sums");I.characterDifferenceRows++;
 }
 let m=(Q+1)*r,types=2*m,gam=q(r+1,2*r*(Q+1)),rep=1024,N=types*rep;
 function sign(i,j){let aa=i<m?1:-1,bb=j<m?1:-1;i%=m;j%=m;let a=Math.floor(i/r),b=Math.floor(j/r),u=i%r,v=j%r,ux=Math.floor(u/Q),uy=u%Q,vx=Math.floor(v/Q),vy=v%Q,z;
 if(a===Q&&b===Q)z=u===v?1:0;
 else if(a===Q)z=chi[mult[b][mult[ux][uy]]^mult[vx][ux]^mult[vy][uy]];
 else if(b===Q)z=chi[mult[a][mult[vx][vy]]^mult[ux][vx]^mult[uy][vy]];
 else z=Math.sign(S[a^b][ux^vx][uy^vy]);
 return aa*bb*z;}
 compactPhysical(N,[gam,gam],sign,types,q(10,7),"mub");I.mubBanks++;records.push({kind:"MUB",s,r,bases:Q+1,lines:m,gamma:gam.map(String)});
}
console.log(JSON.stringify({I,assertions,records},null,2));