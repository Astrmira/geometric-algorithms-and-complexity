let assertions=0,banks=0,originalSupports=0,originalEmpty=0,signedExterior=0,retained=0,removedIncident=0,sphereLiftChecks=0,projectedSpheres=0,originalPowerChecks=0,physicalOutsiderChecks=0,angularPairs=0,roundedClones=0,roundedPowers=0,strictOwn=0,strictOutside=0,highRank=0,maxParentBits=0,maxFinalBits=0,maxDyadicBits=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}

function sphere(P){let p=P[0],A=P.slice(1).map(q=>scale(minus(q,p),R(2))),b=P.slice(1).map(q=>sub(norm(q),norm(p))),c=solve(A,b);return c?{c,r2:distance(p,c)}:null;}
const power=(p,S)=>sub(distance(p,S.c),S.r2);
function stereo(p){let g=norm(p),den=add(one,g);return [...p.map(x=>div(mul(R(2),x),den)),div(sub(g,one),den)];}
function invStereo(s){let den=sub(one,s[s.length-1]);ok(cmp(den,z)>0,"finite inverse stereographic coordinate");return s.slice(0,-1).map(x=>div(x,den));}
const HH=(p,v)=>minus(p,scale(v,div(mul(R(2),dot(v,p)),norm(v))));
function min(a,b){return cmp(a,b)<0?a:b;}function max(a,b){return cmp(a,b)>0?a:b;}
function bitlen(a){return Math.max(abs(a[0]).toString(2).length,a[1].toString(2).length);}
function sqrtFloor(a,B){let D=1n<<BigInt(B),n=a[0]*D*D/a[1],l=0n,h=1n;while(h*h<=n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m<=n)l=m;else h=m;}let q=R(l,D);ok(cmp(sq(q),a)<=0&&cmp(sq(R(l+1n,D)),a)>0,"exact square-root enclosure");return q;}
function round(a,B){let D=1n<<BigInt(B),p=a[0]*D,q=p/a[1];if(p<0n&&p%a[1])q--;return R(q,D);}
for(let d=2;d<=6;d++){
 let M=d+6,mid=Math.floor(M/2),orig=Array.from({length:M},(_,i)=>Array.from({length:d},(_,j)=>R(BigInt(i+1)**BigInt(j+1)))),F=[];
 for(let T of choose(M,d+1)){
  let b=sphere(T.map(i=>orig[i]));ok(!!b,"original actual unique circumsphere");
  let signs=[];for(let i=0;i<M;i++){let p=power(orig[i],b),s=cmp(p,z);originalPowerChecks++;if(T.includes(i)){ok(s===0,"actual sphere touches selected moment root");continue;}let sg=T.map(j=>i-j).reduce((a,v)=>a*(v>0?1:-1),1);ok(s===sg,"true power error sign matches consecutive root product");signs.push(s);}
  if(signs.every(s=>s===1)||signs.every(s=>s===-1)){
   F.push({T,b,sgn:signs[0]});originalSupports++;if(signs[0]===1)originalEmpty++;else signedExterior++;
  }
 }
 let keep=F.filter(f=>!f.T.includes(mid));removedIncident+=F.length-keep.length;retained+=keep.length;
 let eta=R(1,8),poleP=null;
 for(let iter=0;iter<200;iter++){
  let q=plus(orig[mid],scale(unit(d,0),eta));if(keep.every(F=>cmp(mul(R(F.sgn),power(q,F.b)),z)>0)){poleP=q;break;}eta=div(eta,R(2));
 }
 ok(!!poleP,"rational near-middle pole strictly on stock side of all retained supports");
 let s=orig.map(stereo),pole=stereo(poleP);for(let v of [...s,pole]){ok(cmp(norm(v),one)===0,"exact rational unit sphere");sphereLiftChecks++;}
 let north=unit(d+1,d),v=minus(pole,north);ok(cmp(distance(HH(pole,v),north),z)===0,"rational Householder sends pole to north");
 let parents=s.map(q=>invStereo(HH(q,v)));parents.forEach(p=>p.forEach(x=>maxParentBits=Math.max(maxParentBits,bitlen(x))));
 ok(new Set(parents.map(p=>p.map(x=>x.join("/")).join(","))).size===M,"distinct finite parent stock");
 let S=keep.map(f=>{let a=sphere(f.T.map(i=>parents[i]));ok(!!a,"projected contacts full affine rank");highRank++;let out={...f,...a};projectedSpheres++;for(let i=0;i<M;i++){let p=power(parents[i],a);physicalOutsiderChecks++;ok(cmp(p,z)===(f.T.includes(i)?0:1),"actual retained sphere strict empty after pole change");}return out;});
 let gamma=R(1,2),gmin=null,rlo=null,sep=null,bound=one;
 for(let p of parents)bound=max(bound,add(one,norm(p)));
 for(let i=0;i<M;i++)for(let j=0;j<i;j++){let a=distance(parents[i],parents[j]);sep=sep===null?a:min(sep,a);}
 for(let F of S){let r=div(F.r2,add(one,F.r2));rlo=rlo===null?r:min(rlo,r);bound=max(bound,add(one,add(F.r2,norm(F.c))));for(let i=0;i<M;i++)if(!F.T.includes(i)){let a=power(parents[i],F);gmin=gmin===null?a:min(gmin,a);}}
 for(let j=0;j<S.length;j++)for(let l=0;l<j;l++)for(let i of S[j].T)if(S[l].T.includes(i)){
  let a=minus(S[j].c,parents[i]),b=minus(S[l].c,parents[i]),ab=dot(a,b),D=mul(norm(a),norm(b)),sin=sub(D,sq(ab));
  ok(cmp(sin,z)>=0,"exact nonnegative radial wedge square");if(cmp(sin,z)===0)ok(cmp(ab,z)<0,"shared empty spheres never same inward ray");else gamma=min(gamma,div(sin,mul(R(2),D)));angularPairs++;
 }
 if(gmin===null)gmin=one;let eps=min(R(1,10000),min(div(gmin,mul(R(100),bound)),min(div(rlo,R(10)),div(div(sep,add(one,sep)),R(10))))),delta=mul(eps,sub(one,div(gamma,R(2)))),margin=min(div(gmin,R(4)),div(mul(mul(eps,gamma),rlo),R(4)));
 let tol=min(div(margin,mul(R(100*d),bound)),div(mul(eps,gamma),R(100*d))),sqrtTol=min(tol,div(mul(tol,rlo),mul(R(100),add(one,eps))));
 let bits=64;while(cmp(R(1,1n<<BigInt(bits)),sqrtTol)>=0)bits*=2;maxDyadicBits=Math.max(maxDyadicBits,bits);
 let fine=[],Q=[];
 for(let j=0;j<S.length;j++){
  let F=S[j],r=sqrtFloor(F.r2,bits),rad=round(sub(r,delta),bits);ok(cmp(rad,z)>0,"actual rounded positive radius");Q.push({c:F.c,r2:sq(rad)});maxFinalBits=Math.max(maxFinalBits,bitlen(rad));
  for(let i of F.T){
   let q=plus(parents[i],scale(minus(F.c,parents[i]),div(eps,r))).map(x=>round(x,bits));q.forEach(x=>maxFinalBits=Math.max(maxFinalBits,bitlen(x)));fine.push({p:q,i,j});roundedClones++;
   ok(cmp(distance(q,parents[i]),R(1,1000000))<0,"rounded label physically in tiny parent cloud");
  }
 }
 for(let i=0;i<M;i++)if(!fine.some(x=>x.i===i))fine.push({p:parents[i],i,j:-1});
 ok(new Set(fine.map(x=>x.p.map(a=>a.join("/")).join(","))).size===fine.length,"all physical clones and fillers globally distinct");
 for(let j=0;j<Q.length;j++)for(let x of fine){let q=power(x.p,Q[j]);roundedPowers++;if(x.j===j){ok(cmp(q,z)<0,"genuine shrunk ball strict own clone");strictOwn++;}else{ok(cmp(q,z)>0,"genuine shrunk ball strictly excludes every other clone");strictOutside++;}}
 banks++;
}
ok(signedExterior>0&&angularPairs>0&&strictOutside>0&&strictOwn>0,"nontrivial signed exterior converted, shared radial clones, exact disjoint traces");
console.log(JSON.stringify({scope:"299 rational pole to strict empty moment-cell spheres, exact disjoint shrunk-ball microcloud traces",banks,originalSupports,originalEmpty,signedExterior,retained,removedIncident,sphereLiftChecks,projectedSpheres,originalPowerChecks,physicalOutsiderChecks,angularPairs,roundedClones,roundedPowers,strictOwn,strictOutside,highRank,maxParentBits,maxFinalBits,maxDyadicBits,assertions}));
