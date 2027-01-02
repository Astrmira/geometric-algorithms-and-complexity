const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D,A}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=791197;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}

const S={stocks:0,tables:0,allTight0:0,earlyEligible:0,constructed:0,eligibleCarried:0,carriedPoints:0,rows:0,barriers:0,prefixSurcharge:0,badDecayRows:0,escapeChecks:0,repairCapChecks:0,maxFee:0,maxD:0,controls:[]};
function check(P,E,t,D,constructed=false,boundary=false){let n=P.length,R=ranks(P);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(P,i,j,k)!==0n,'GP');ck(Math.max(...R.v)<=2,'no4cap');for(let i=0;i<n;i++){ck(E[i]>=R.u[i]&&D+t[i]-E[i]>=R.v[i]);for(let j=i+1;j<n;j++)ck(E[j]-E[i]+t[i]>=pairH(R,i,j)-1)}
 let V=states(P,E,t,D),rows=Array.from({length:D},()=>[]);for(let i=0;i<n;i++)if(V.lam[i]<D)rows[V.lam[i]].push(i);S.tables++;
 let zero=rows.every((I,y)=>I.length&&V.e[I[0]]===y&&E[I[0]]-t[I[0]]===y&&(y<D-1||I.length===1));if(constructed)ck(zero,'constructed zero');if(!zero)return;S.allTight0++;
 let witnesses=[],carried=0,ok=true;
 for(let y=0;y<D;y++){let I=rows[y],B=-1,best=null;for(let r of I)if(E[r]-t[r]===y)for(let p of I)if(r<p){let a=V.A[r][p];if(a>B){B=a;best=null}if(a===B&&y<D-1&&p<rows[y+1][0])best={k:y,r,p,B}}if(B>=0&&!best)ok=false;witnesses.push(best);if(y<D-1)carried+=I.filter(p=>p>rows[y+1][0]).length}
 if(constructed)ck(ok,'constructed early attainment');if(!ok){if(boundary)S.boundary={P:P.map(x=>x.map(String)),E,t,D,lambda:V.lam,e:V.e,A:V.A};return}S.earlyEligible++;if(constructed)S.constructed++;if(carried){S.eligibleCarried++;S.carriedPoints+=carried}
 let Babs=-1,oldW=null,reg=0n,T=Math.max(...t,1)+3,unit=1n<<BigInt(T),w=k=>unit>>BigInt(k),phi=b=>unit/2n-w(b+1),local=[];
 for(let y=0;y<D;y++){let I=rows[y],b=Math.max(0,Babs-y),A=new Map(I.map(i=>[V.e[i]-y,i])),newW=witnesses[y],M=Math.max(b,newW?newW.B-y:0),pref=0;while(A.has(pref))pref++;S.rows++;
 let lo=0n;for(let [d,i]of A)if(d>0&&d<=b){lo+=w(t[i]);if(d<pref){ck(E[i]>=V.e[i]+1,'prefix surcharge');S.prefixSurcharge++}}ck(lo<=unit/2n-w(b+1));
 let tail=I.filter(i=>V.e[i]-y>M);for(let i=0;i<tail.length-1;i++)ck(E[tail[i]]-t[tail[i]]<y,'tail non-tight');
 let bad=tail.length&&M===b&&b>=1&&pref>b&&t[I[0]]===1&&Array.from({length:b-1},(_,i)=>i+1).every(d=>t[A.get(d)]===d+1)&&E[A.get(b)]-t[A.get(b)]<y;
 if(bad){S.badDecayRows++;ck(oldW&&oldW.B===y+b&&oldW.p<I[0]);let r=A.get(b-1);ck(E[r]-t[r]===y);
 for(let p of tail){ck(V.A[r][p]===y+b);let z=-1;for(let j=p+1;j<n;j++)if(area(P,r,p,j)>0n&&V.A[p][j]===y+b+1){z=j;break}ck(z>=0&&V.lam[z]===y+b+1,'escape');S.escapeChecks++;ck(area(P,oldW.r,oldW.p,p)<0n,'old barrier cap');ck(area(P,oldW.p,p,z)>0n,'slope comparison');let pos=I.indexOf(p);ck(E[p]>=y+pos+1,'repair surcharge');if(p!==tail.at(-1))ck(t[p]>=pos+2);else ck(t[p]>=pos+1);S.repairCapChecks++}
 let tm=tail.reduce((s,i)=>s+w(t[i]),0n);ck(tm<=w(b+2),'repaired tail');
 }
 if(newW&&newW.B>Babs){Babs=newW.B;oldW=newW;S.barriers++}let bp=Math.max(0,Babs-y-1);ck(bp===Math.max(0,M-1));let W=I.reduce((s,i)=>s+w(t[i]),0n);reg+=W;ck(W-unit<=phi(bp)-phi(b),'potential');
 local.push({y,b,M,bp,bad:Boolean(bad),mass:String(W),delta:String(phi(bp)-phi(b))});
 }
 ck(reg<=BigInt(D)*unit);let tail=P.reduce((z,p,i)=>z+(V.lam[i]>=D?w(t[i]):0n),0n);ck(tail<=unit);S.maxFee=Math.max(S.maxFee,...t);S.maxD=Math.max(S.maxD,D);
 if(constructed&&(carried||(local.some(x=>x.bad)&&S.controls.length<14)))S.controls.push({n,D,carried,unit:String(unit),regularMass:String(reg),tail:String(tail),local});
}
function rndStock(P){let n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!area(P,i,j,k))return;let R=ranks(P);if(Math.max(...R.v)>2)return;S.stocks++;for(let mode=0;mode<3;mode++){let t=P.map(()=>mode===0?1+rnd(3):mode===1?1+rnd(12):rnd(3)?1+rnd(2):3+rnd(12)),{E,D}=table(P,R,t,mode,rnd);check(P,E,t,D)}}
for(let z=0;z<16000;z++){let n=4+rnd(16),P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rnd(999999))]);rndStock(P)}
function stock(sizes,slackMode){let P=[[0n,0n]],E=[1],t=[1],D=0;
 for(let n of sizes){let R=n+1,old=P.length,a=P.at(-1),local=[];E[old-1]=D+1;t[old-1]=1;if(slackMode){let z=rnd(6);E[old-1]+=z;t[old-1]+=z}
 for(let i=1;i<=n;i++)local.push([BigInt(i),BigInt(i)**2n,D+i,i+(slackMode&&i!==n-1?rnd(9):0)]);
 for(let r=1;r<R;r++){let z=slackMode?rnd(10):0;local.push([BigInt(n+r),BigInt(r)**2n-BigInt(R)**2n,D+r+1+z,1+z])}
 local.push([BigInt(n+R),10n*BigInt(n+R)**3n,D+R,1]);
 let L=1n,Q,ok=false;for(let tries=0;tries<10000;tries++,L*=2n){Q=P.concat(local.map(([x,y])=>[a[0]+x,a[1]+L*x+y]));ok=true;
 for(let i=0;i<old-1&&ok;i++)for(let j=i+1;j<Q.length&&ok;j++)for(let k=Math.max(old,j+1);k<Q.length;k++)if(area(Q,i,j,k)<=0n){ok=false;break}
 if(ok)break}ck(ok,'shear');P=Q;for(let x of local){E.push(x[2]);t.push(x[3])}D+=R;
 }
 check(P,E,t,D,true);
}
for(let n=1;n<=25;n++){stock([n],false);stock([n],true)}
for(let i=0;i<80;i++){let sizes=Array.from({length:2+rnd(4)},()=>1+rnd(7));stock(sizes,i%2===1)}

for(let n=1;n<=30;n++){let R=n+2,G=BigInt(n+2),M=100n*G**3n,C=10n*G**2n,K=1000n*G**4n,P=[],E=[],t=[];for(let i=0;i<=n;i++){P.push([BigInt(i),BigInt(i)**2n]);E.push(Math.max(1,i));t.push(Math.max(1,i))}
for(let j=0;j<n;j++){P.push([BigInt(n+1+j),-M+BigInt(j)**2n]);E.push(j+2);t.push(j+1)}
P.push([BigInt(2*n+1),K]);E.push(n+1);t.push(n);
for(let r=2;r<R;r++){P.push([BigInt(2*n+r),-M-C+BigInt(r-2)**2n]);E.push(r+1);t.push(1)}
P.push([BigInt(2*n+R),100n*K*BigInt(n+R)**2n]);E.push(R);t.push(1);check(P,E,t,R,true)}

for(let n=2;n<=30;n++){let R=n+1,G=BigInt(n+2),M=100n*G**3n,C=10n*G**2n,X=100n*M*BigInt(n),P=[],E=[],t=[];for(let i=0;i<=n;i++){P.push([BigInt(i),BigInt(i)**2n]);E.push(Math.max(1,i));t.push(Math.max(1,i))}
for(let j=0;j<n;j++){P.push([BigInt(n+1+j),-M+BigInt(j)**2n]);E.push(j+2);t.push(j+1+(j===n-1?1:0))}
let pp=BigInt(2*n+1);P.push([pp,0n]);E.push(n+2);t.push(n+1);
for(let r=2;r<R;r++){P.push([X+BigInt(r),-M-C+BigInt(r-2)**2n]);E.push(r+1);t.push(1)}
let xx=X+BigInt(R);P.push([xx,(xx-pp)*3n*M/4n]);E.push(R);t.push(1);check(P,E,t,R,true)}
check([[0n,1977n],[4n,1501n],[8n,1397n],[12n,490n],[16n,581n],[18n,1783n],[19n,11613n],[20n,206n],[24n,2010n],[28n,100000n],[32n,10000000n]],[1,1,2,2,3,3,4,3,4,5,5],[1,1,2,1,2,3,4,1,1,1,1],5,true);
check([[0n,0n],[1n,1n],[2n,4n],[3n,-100n],[4n,1000n],[5n,-99n],[6n,-110n],[7n,2200n],[8n,100000n]],[1,1,2,2,3,3,3,4,4],[1,1,3,1,3,2,1,1,1],4,true);
check([[0n,0n],[1n,1n],[2n,4n],[3n,-100n],[4n,1000n],[5n,-99n],[6n,-110n],[7n,2200n],[8n,100000n]],[1,1,2,2,3,3,3,4,4],[1,1,2,1,3,2,1,1,1],4,false,true);
console.log(JSON.stringify(S,null,2));