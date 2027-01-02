const PREPAY=process.argv.includes('--prepay');
const ck=(b,s)=>{if(!b)throw Error(s||'ck')};const abs=x=>x<0n?-x:x;function maxB(A){return A.reduce((a,b)=>a>b?a:b,0n)}function area(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])}function events(P){let S=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)S.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);S.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:0});return S}
function ranks(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0)),S=events(P);for(let [i,j]of S){U[i][j]=Math.max(U[i][j],1);C[i][j]=Math.max(C[i][j],1);for(let a=0;a<i;a++)if(C[a][i])C[a][j]=Math.max(C[a][j],C[a][i]+1);for(let b=j+1;b<n;b++)if(U[j][b])U[i][b]=Math.max(U[i][b],1+U[j][b])}let u=P.map((_,i)=>Math.max(...U.map(R=>R[i]))),v=P.map((_,i)=>Math.max(...C[i]));return{U,C,u,v,S,K:Math.max(...U.map((R,i)=>Math.max(...R.map((x,j)=>x+C[i][j]))))}}

function cusp(a,b){let A=BigInt(a),B=BigInt(b),M=4n*B+2n*A+10n,S=2n*B*(M+2n*A)+10n;let P=[];for(let q=0n;q<=A;q++)P.push([S*q,S*q*q]);for(let k=1n;k<=B;k++)P.push([S*A+k,S*A*A-M*k+k*k]);return P}
function pairH(R,i,j){return R.U[i][j]+R.C[i][j]}function minD(R,t){let E=[],m=t.length,D=0;for(let j=0;j<m;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E.push(e);D=Math.max(D,e+R.v[j]-t[j])}let F=E.map((e,i)=>D+t[i]-e);for(let i=0;i<m;i++){ck(E[i]>=R.u[i]&&F[i]>=R.v[i]&&E[i]+F[i]-D===t[i]);for(let j=i+1;j<m;j++)ck(F[i]+E[j]>=D+pairH(R,i,j)-1)}return D}

function states(P,E,t,D){let n=P.length,A=Array.from({length:n},()=>Array(n).fill(0)),lam=[],e=[],b=[];for(let i=n-1;i>=0;i--){lam[i]=E[i];for(let j=i+1;j<n;j++)lam[i]=Math.min(lam[i],A[i][j]-1);e[i]=b[i]=lam[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(P,h,i,j)<0n?t[i]:0));A[h][i]=z;e[i]=Math.max(e[i],z)}ck(0<=lam[i]&&lam[i]<=e[i]&&e[i]<=E[i]&&lam[i]>=E[i]-t[i])}return{lam,e,E,D}}
function table(P,R,t,mode,rnd){let n=t.length,E=[],D=0;for(let j=0;j<n;j++){let e=R.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]+pairH(R,i,j)-1-t[i]);E[j]=e;D=Math.max(D,e+R.v[j]-t[j])}if(mode===2)D+=rnd(3);if(mode!==0){for(let i=n-1;i>=0;i--){let z=D+t[i]-R.v[i];for(let j=i+1;j<n;j++)z=Math.min(z,E[j]+t[i]-pairH(R,i,j)+1);ck(z>=E[i]);E[i]=mode===1?z:E[i]+rnd(z-E[i]+1)}}return{E,D}}


let seed=838665;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
const S={stocks:0,tables:0,certified:0,rejectedBySufficientTest:0,allTight0:0,allTight0Certified:0,bonusCount:0,missingPay:0,slackPay:0,transfers:0,terminalAtZero:0,terminalLocalPay:0,noAnchorLocalPay:0,failedZero:0,failedNoAnchor:0,highestFee:0,prepaySteps:0,fixtures:[]};
function check(P,E,t,D,record=false){
 let n=P.length,R=ranks(P);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(P,i,j,k)!==0n,'GP');ck(Math.max(...R.v)<=2,'no4cap');for(let i=0;i<n;i++){ck(E[i]>=R.u[i]&&D+t[i]-E[i]>=R.v[i],'label rank');for(let j=i+1;j<n;j++)ck(E[j]-E[i]+t[i]>=pairH(R,i,j)-1,'pair')}
 let V=states(P,E,t,D),rows=Array.from({length:D},()=>[]);for(let i=0;i<n;i++)if(V.lam[i]<D)rows[V.lam[i]].push(i);
 let T=Math.max(...t,1)+2,B=1n<<BigInt(T),w=k=>B>>BigInt(k),beta=k=>w(k+1),allTight0=rows.every((I,y)=>!I.length||I.some(i=>V.e[i]===y&&E[i]-t[i]===y));
 let debt=new Map(),fail=null,details=[],top=0n,tail=P.reduce((a,p,i)=>a+(V.lam[i]>=D?w(t[i]):0n),0n),W=t.reduce((a,k)=>a+w(k),0n);ck(tail<=B,'tail');
 S.tables++;S.highestFee=Math.max(S.highestFee,...t);if(allTight0)S.allTight0++;
 for(let y=0;y<D;y++){
  let I=rows[y],A=new Map(I.map(i=>[V.e[i]-y,i]));ck(A.size===I.length,'distinct row slots');let slack=B,ind=new Map(),out=new Map(),local=[],events=[];
  for(let [d,i] of A){let cap=beta(d),mass=w(t[i]);slack-=cap;if(mass>cap){ck(E[i]===V.e[i]&&E[i]-t[i]===y&&t[i]===d,'exact bonus');out.set(d,{amount:mass-cap,origin:d,i});S.bonusCount++;}else{slack+=cap-mass;ind.set(d,cap-mass)}}
  let spent=new Map();
  for(let [c,X] of debt){let r=c-y;ck(r>=0,'past column');let k=0;while(k<=r&&A.has(k))k++;if(k<=r){let total=(spent.get(k)||0n)+X.amount;ck(total<=beta(k),'vacancy bound');spent.set(k,total);slack-=X.amount;S.missingPay++;events.push(['vacancy',k,String(X.amount)]);continue}
   let i=A.get(r);ck(E[i]>=V.e[i]+1,'transfer E gap');ck(!out.has(r),'old debt collides');let av=ind.get(r)||0n;if(av>=X.amount){slack-=X.amount;ind.set(r,av-X.amount);S.slackPay++;events.push(['slack',r,String(X.amount)]);continue}
   ck(t[i]===r+1&&E[i]===V.e[i]+1&&E[i]-t[i]===y,'one gap');ck(X.amount<=beta(r)/2n,'debt cap');out.set(r,{...X,i});S.transfers++;events.push(['transfer',r,String(X.amount)]);if(r===0)S.terminalAtZero++;
  }
  ck(slack>=0n,'overdraw before local debts');let next=new Map();for(let [d,X] of out){let anchor=I.find(h=>h<X.i&&V.e[h]<=y+1&&E[h]-t[h]===y);if(y===D-1||d===0||anchor===undefined){local.push([d,X]);continue}
   ck(X.amount<=beta(d));next.set(y+d,X);
  }
  // Pay debts without an outgoing anchored transfer from actual remaining slack.
  for(let [d,X] of local){if(slack<X.amount){fail=d===0?'zero':'no-anchor';break}slack-=X.amount;if(d===0)S.terminalLocalPay++;else S.noAnchorLocalPay++;events.push(['local',d,String(X.amount)])}
  details.push({y,slots:I.map(i=>[V.e[i]-y,t[i],E[i]-t[i]===y]),events,remaining:String(slack),out:[...next].map(([c,X])=>[c,String(X.amount)])});
  if(fail)break;
  if(PREPAY){for(let [c,X] of [...next].sort((a,b)=>a[0]-b[0])){let q=slack<X.amount?slack:X.amount;if(q){slack-=q;X.amount-=q;S.prepaySteps++;if(X.amount===0n)next.delete(c)}}}
  debt=next;
 }
 if(fail){S.rejectedBySufficientTest++;if(fail==='zero')S.failedZero++;else S.failedNoAnchor++}else{ck(debt.size===0,'remaining debt');ck(W<=BigInt(D+1)*B,'certified but exceeds');S.certified++;if(allTight0)S.allTight0Certified++}
 if(record||fail)S.fixtures.push({P:P.map(x=>x.map(String)),E,t,D,lambda:V.lam,e:V.e,allTight0,fail,details});
}
function rndStock(P){let n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!area(P,i,j,k))return;let R=ranks(P);if(Math.max(...R.v)>2)return;S.stocks++;for(let mode=0;mode<3;mode++){let t=P.map(()=>mode===0?1+rnd(3):mode===1?1+rnd(10):rnd(3)?1+rnd(2):3+rnd(10)),{E,D}=table(P,R,t,mode,rnd);check(P,E,t,D)}}
for(let z=0;z<24000;z++){let n=4+rnd(16),P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rnd(999999))]);rndStock(P)}
check([[0n,0n],[1n,3n],[2n,4n],[3n,12n]],[1,1,2,2],[1,1,1,1],2,true);
check([[0n,1977n],[1n,1501n],[2n,1397n],[3n,490n],[4n,581n],[5n,206n],[6n,2010n]],[1,1,2,2,3,3,3],[1,1,2,1,2,1,1],4,true);
check([[0n,1977n],[2n,1501n],[4n,1397n],[6n,490n],[8n,581n],[9n,1783n],[10n,206n],[12n,2010n],[14n,100000n]],[1,1,2,2,3,3,3,4,4],[1,1,2,1,2,3,1,1,1],4,true);
console.log(JSON.stringify(S,null,2));