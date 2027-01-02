const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=838665;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
const S={stocks:0,tables:0,jobs:0,pathVisits:0,intervals:0,hallPass:0,hallFail:0,allTight0:0,allTight0Pass:0,allTight0Fail:0,maxFee:0,fixtures:[]};
function check(P,E,t,D,record=false){let n=P.length,R=ranks(P);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(P,i,j,k)!==0n,'GP');ck(Math.max(...R.v)<=2);for(let i=0;i<n;i++){ck(E[i]>=R.u[i]&&D+t[i]-E[i]>=R.v[i]);for(let j=i+1;j<n;j++)ck(E[j]-E[i]+t[i]>=pairH(R,i,j)-1)}
 let V=states(P,E,t,D),rows=Array.from({length:D},()=>[]);for(let i=0;i<n;i++)if(V.lam[i]<D)rows[V.lam[i]].push(i);let T=Math.max(...t,1)+2,B=1n<<BigInt(T),w=k=>B>>BigInt(k),beta=k=>w(k+1),maps=rows.map((I,y)=>new Map(I.map(i=>[V.e[i]-y,i]))),miss=maps.map(A=>{let d=0;while(A.has(d))d++;return d}),slack=rows.map((I,y)=>I.reduce((z,i)=>z-beta(V.e[i]-y)+(w(t[i])<beta(V.e[i]-y)?beta(V.e[i]-y)-w(t[i]):0n),B));
 let tight0=rows.every((I,y)=>!I.length||I.some(i=>V.e[i]===y&&E[i]-t[i]===y)),jobs=[],visited=new Set();
 for(let y=0;y<D;y++)for(let i of rows[y]){let d=V.e[i]-y;if(w(t[i])<=beta(d))continue;ck(t[i]===d&&E[i]===V.e[i]&&E[i]-t[i]===y);let r=y,p=i,path=[i],deadline=y,reason='',amount=beta(d);
 for(;;){ck(!visited.has(p),'overlap path');visited.add(p);S.pathVisits++;let h=rows[r].find(j=>j<p&&V.e[j]<=r+1&&E[j]-t[j]===r),a=V.e[p]-r;ck(amount<=beta(a));
 if(r===D-1||a===0||h===undefined){deadline=r;reason=r===D-1?'top':a===0?'zero':'no-anchor';break}
 let k=miss[r+1];if(k<a){deadline=r+1;reason='vacancy';break}
 let z=maps[r+1].get(a-1);ck(z!==undefined&&E[z]>=V.e[p]+1,'one-step bound');if(t[z]>=a+1){ck(beta(a-1)-w(t[z])>=amount);deadline=r+1;reason='slack';break}
 ck(t[z]===a&&E[z]===V.e[z]+1&&E[z]-t[z]===r+1,'one-gap');p=z;r++;path.push(p);
 }
 jobs.push({r:y,d:deadline,amount,path,reason});
 }
 // Complete interval Hall and independent fractional EDF.
 let witness=null;for(let a=0;a<D;a++){let cap=0n;for(let b=a;b<D;b++){cap+=slack[b];let demand=jobs.reduce((v,J)=>v+(J.r>=a&&J.d<=b?J.amount:0n),0n);S.intervals++;if(demand>cap&&(!witness||b-a<witness.b-witness.a))witness={a,b,demand,cap}}}
 let J=jobs.map(x=>({...x,left:x.amount})),edf=null;for(let y=0;y<D;y++){let cap=slack[y],available=J.filter(x=>x.r<=y&&x.left>0n).sort((a,b)=>a.d-b.d);for(let j of available){let q=cap<j.left?cap:j.left;j.left-=q;cap-=q;if(!cap)break}if(J.some(x=>x.d<=y&&x.left>0n)){edf=y;break}}
 ck((witness===null)===(edf===null),'Hall EDF mismatch');let mass=t.reduce((a,k)=>a+w(k),0n),tail=P.reduce((a,p,i)=>a+(V.lam[i]>=D?w(t[i]):0n),0n);ck(tail<=B,'tail');if(!witness)ck(mass<=BigInt(D+1)*B,'certificate weight');S.tables++;S.jobs+=jobs.length;S.maxFee=Math.max(S.maxFee,...t);if(tight0)S.allTight0++;if(witness){S.hallFail++;if(tight0)S.allTight0Fail++}else{S.hallPass++;if(tight0)S.allTight0Pass++}
 if(record||witness)S.fixtures.push({P:P.map(x=>x.map(String)),E,t,D,lambda:V.lam,e:V.e,unit:String(B),tight0,slack:slack.map(String),jobs:jobs.map(x=>({...x,amount:String(x.amount)})),witness:witness&&{...witness,demand:String(witness.demand),cap:String(witness.cap)},edf,mass:String(mass)});
}
function rndStock(P){let n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!area(P,i,j,k))return;let R=ranks(P);if(Math.max(...R.v)>2)return;S.stocks++;for(let mode=0;mode<3;mode++){let t=P.map(()=>mode===0?1+rnd(3):mode===1?1+rnd(10):rnd(3)?1+rnd(2):3+rnd(10)),{E,D}=table(P,R,t,mode,rnd);check(P,E,t,D)}}
for(let z=0;z<24000;z++){let n=4+rnd(16),P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rnd(999999))]);rndStock(P)}
check([[0n,0n],[1n,3n],[2n,4n],[3n,12n]],[1,1,2,2],[1,1,1,1],2,true);
check([[0n,1977n],[1n,1501n],[2n,1397n],[3n,490n],[4n,581n],[5n,206n],[6n,2010n]],[1,1,2,2,3,3,3],[1,1,2,1,2,1,1],4,true);
check([[0n,1977n],[2n,1501n],[4n,1397n],[6n,490n],[8n,581n],[9n,1783n],[10n,206n],[12n,2010n],[14n,100000n]],[1,1,2,2,3,3,3,4,4],[1,1,2,1,2,3,1,1,1],4,true);
check([[0n,1977n],[4n,1501n],[8n,1397n],[12n,490n],[16n,581n],[18n,1783n],[19n,11613n],[20n,206n],[24n,2010n],[28n,100000n],[32n,10000000n]],[1,1,2,2,3,3,4,3,4,5,5],[1,1,2,1,2,3,4,1,1,1,1],5,true);
console.log(JSON.stringify(S,null,2));