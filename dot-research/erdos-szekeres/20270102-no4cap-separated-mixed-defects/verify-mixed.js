const fs=require('fs');
const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D,A}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=674837;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}



function replayMixed(sources){
let S={actual:0,selected:0,withAtLeast3:0,regions:0,highPoints:0,carryRegions:0,lateHigh:0,equalities:0,maxDefects:0,maxVacancies:0,maxD:0,types:{},sources:{},examples:[]},seen=new Set(),source='base';
function verify(P,E,t,D,R,V){
S.actual++;if(D<1||t.filter(x=>x===1).length>=2*D+2)return;let n=P.length,rows=Array.from({length:D},()=>[]),tail=[];for(let i=0;i<n;i++)if(V.lam[i]<D)rows[V.lam[i]].push(i);else tail.push(i);if(tail.length!==2||tail.some(i=>t[i]!==1))return;let ds=[],hp=[],pp=[],cnt=[];for(let y=0;y<D;y++){let I=rows[y].filter(i=>t[i]===1);hp[y]=rows[y].find(i=>V.e[i]===y);pp[y]=I.find(i=>V.e[i]===y+1);cnt[y]=I.length;if(I.length>2)return;if(I.length===2){ck(hp[y]!==undefined&&t[hp[y]]===1&&pp[y]!==undefined)}else ds.push(y)}if(!ds.length||ds.some((y,j)=>j&&y-ds[j-1]<3))return;
let signs='';for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);ck(E[i]>=R.u[i]&&D+t[i]-E[i]>=R.v[i]&&R.v[i]<=2);for(let j=i+1;j<n;j++){ck(E[j]-E[i]+t[i]>=R.U[i][j]+R.C[i][j]-1);for(let k=j+1;k<n;k++){let z=area(P,i,j,k);ck(z!==0n);signs+=z>0n?'1':'0'}}}let key=JSON.stringify([D,E,t,signs]);if(seen.has(key))return;seen.add(key);S.selected++;S.sources[source]=(S.sources[source]||0)+1;let vacancies=ds.reduce((a,y)=>a+2-cnt[y],0);S.maxVacancies=Math.max(S.maxVacancies,vacancies);if(ds.length>=3)S.withAtLeast3++;S.maxDefects=Math.max(S.maxDefects,ds.length);S.maxD=Math.max(S.maxD,D);let T=Math.max(...t,2),unit=1n<<BigInt(T),w=i=>unit>>BigInt(t[i]),total=t.reduce((a,v,i)=>a+w(i),0n);ck(total<=BigInt(D+1)*unit,'total');if(total===BigInt(D+1)*unit)S.equalities++;let assigned=new Set(),carries=0,typebank=[];
for(let y of ds){let p=pp[y],h=hp[y],stop=p!==undefined?p:y===D-1?tail[0]:pp[y+1],P0=y>0?pp[y-1]:null,Q=t.flatMap((f,i)=>f>1&&!assigned.has(i)&&V.lam[i]<=y&&i<stop?[i]:[]);S.regions++;let mass=Q.reduce((a,i)=>a+w(i),0n);ck(mass<=BigInt(2-cnt[y])*unit/2n,'region mass');if(y>0){ck(P0!==undefined);for(let i of Q)ck(i>P0,'carry follows previous peak')}let C=Q.filter(i=>V.lam[i]<y),L=Q.filter(i=>V.lam[i]===y);if(C.length){S.carryRegions++;carries++}
let type=cnt[y]===0?(h===undefined?'zero-fee1-no-h':'zero-fee1-with-h'):p!==undefined?(h===undefined?'peak-no-h':'peak-high-h'):'zero-missing-peak';S.types[type]=(S.types[type]||0)+1;typebank.push(type);
if(type==='zero-fee1-with-h'&&y<D-1){ck(C.every(i=>V.e[i]===y+1));ck(C.reduce((a,i)=>a+w(i),0n)<=unit/4n);ck(L.filter(i=>V.e[i]>=y+2).reduce((a,i)=>a+w(i),0n)<=unit/4n)}
if(type==='zero-fee1-no-h'){ck(C.reduce((a,i)=>a+w(i),0n)<=unit/2n);ck(L.reduce((a,i)=>a+w(i),0n)<=unit/2n)}
if(type==='peak-high-h'){ck(C.length===0&&L.every(i=>i===h));ck(mass<=unit/4n)}
if(type==='peak-no-h'){ck(L.length===0);ck(mass<=unit/2n)}
for(let i of Q){assigned.add(i);S.highPoints++}S.lateHigh+=t.filter((f,i)=>f>1&&!assigned.has(i)&&V.lam[i]<=y&&i>stop).length;
}
ck(t.every((f,i)=>f===1||assigned.has(i)),'unpaid high');let k=[ds.length,carries,[...new Set(typebank)].sort().join()].join(':');if(S.examples.length<15&&!S.examples.some(x=>x.key===k)&&ds.length>=3)S.examples.push({key:k,D,defects:ds,types:typebank,P:P.map(p=>p.map(String)),E,t,lambda:V.lam,e:V.e});
}
for(let D=1;D<=40;D++)for(let spacing of [3,4])for(let shift=0;shift<spacing;shift++)for(let mode of [0,1,2,3,4,5]){let P=[],E=[],t=[];for(let y=0;y<=D;y++){let Y=BigInt(y),X=1000000n,defect=y<D&&y%spacing===shift,kind=defect?(mode+y)%6:0;
if(!defect||kind!==3&&kind!==5){P.push([Y*X,Y*Y*X]);E.push(y);t.push(defect&&(kind===1||kind===2)?2:1)}
if(!defect||kind!==4&&kind!==5){P.push([Y*X+2n,Y*Y*X+4n*Y+3n]);E.push(y+1);t.push(defect&&(kind===0||kind===2)?2:1)}}
let R=ranks(P);if(mode>=3){E=[];for(let j=0;j<P.length;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+R.U[i][j]+R.C[i][j]-1-t[i]);E.push(e)}if(E.some((e,i)=>e+R.v[i]-t[i]>D))continue}else if(E.some((e,i)=>e+R.v[i]-t[i]>D)||E.some((e,j)=>E.slice(0,j).some((x,i)=>e-x+t[i]<R.U[i][j]+R.C[i][j]-1)))continue;let V=states(P,E,t,D);verify(P,E,t,D,R,V)}
for(let [name,s] of Object.entries(sources)){source=name;s=s.replace(/function check\(P,E,t,D([^)]*)\)\{/,'function check(P,E,t,D$1){verify(P,E,t,D,ranks(P),states(P,E,t,D));');new Function('verify','console','process',s)(verify,{log:()=>{}},{argv:[]});}
return S}

const sources={}; for(const name of ["es-no4cap-full-run-half-debt/verify.js","es-no4cap-fee1-saturation-runs/verify.js","es-no4cap-concentrated-nofee1-block/verify.js","es-no4cap-anchored-residue-ledger/verify.js","es-no4cap-early-attained-barrier-complete/verify.js","es-no4cap-two-separated-regular-defects-partial/verify.js"])sources[name]=fs.readFileSync(name,'utf8'); console.log(JSON.stringify(replayMixed(sources),null,2));
