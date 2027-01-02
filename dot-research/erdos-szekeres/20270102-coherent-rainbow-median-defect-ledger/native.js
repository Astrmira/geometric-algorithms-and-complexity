function run(){
let seed=0x2481f3;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=0;j<n;j++){let h=H(P,r,A[i-1],C[j]),e=h-T[i-1][j+1]-T[i][j]+T[i-1][j];T[i][j+1]=h;if(e===1)B.push([A[i-1],C[j]]);else if(e!==0)throw Error('mixed')}return B}
function col(p,q){for(let r=0;r<3;r++)if((p[r]<q[r])===(p[(r+1)%3]<q[(r+1)%3]))return r;throw Error('color')}
function roleOut(p,q,r){let z=col(p,q);return p[z]<q[z]?z:-1}
function same(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
let stat={stocks:0,rainbows:0,coherent:0,zeroMedian:0,opposite:0,overlapTriples:0,lowerCandidates:0,upperCandidates:0,duplicateJDefects:0,KminusJ:0,VminusJ:0,KminusV:0,ledgerChecks:0};
function check(P){let F=[0,1,2].map(r=>B(P,r)),n=P.length,K=0,V=0,J=0,all=new Map,KJ=new Set,VJ=new Set,KV=new Set,lowerDirect=new Set,upperDirect=new Set;
function info(idx){let f=F.map((b,r)=>b[idx[r]]),u=f.map(a=>a[0]),l=[f[2][1],f[0][1],f[1][1]],over=l.every((x,r)=>x<=u[r]),sl=l.reduce((a,b)=>a+b,0),su=u.reduce((a,b)=>a+b,0),low=P.some(p=>p.every((x,r)=>x>=l[r])),high=P.some(p=>p.every((x,r)=>x<=u[r]));return {u,l,over,sl,su,low,high}}
for(let a=0;a<F[0].length;a++)for(let b=0;b<F[1].length;b++)for(let c=0;c<F[2].length;c++){let idx=[a,b,c],z=info(idx);if(!z.over)continue;let k=idx.join(',');all.set(k,z);K++;let v=z.sl<=0&&z.su>=0;V+=v;J+=z.low&&z.high;if(!z.low)lowerDirect.add(k);if(!z.high)upperDirect.add(k);if(!z.low||!z.high){KJ.add(k);if(v)VJ.add(k)}if(!v)KV.add(k)}
let lower=new Set,upper=new Set,R=0,Rplus=0,R0=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let T=[P[i],P[j],P[k]],cols=new Set([col(T[0],T[1]),col(T[1],T[2]),col(T[0],T[2])]);if(cols.size!==3)continue;R++;let m=[0,1,2].map(r=>T.map(p=>p[r]).sort((a,b)=>a-b)[1]),sum=m.reduce((a,b)=>a+b,0);
let out=T.map(p=>{let u=T.map(q=>p===q?-1:roleOut(p,q)).filter(x=>x>=0);if(u.length!==1)throw Error('cycle');return u[0]});
let q=[0,1,2].map(r=>T[out.indexOf((r+1)%3)]),p=[0,1,2].map(r=>T[out.indexOf(r)]);if(!p.every((x,r)=>roleOut(x,p[(r+1)%3])===r))continue;Rplus++;R0+=sum===0;
let li=q.map((x,r)=>F[r].findIndex(a=>a[1]===x[(r+1)%3])),ui=p.map((x,r)=>F[r].findIndex(a=>a[0]===x[r]));if(JSON.stringify([q[2][0],q[0][1],q[1][2]])!==JSON.stringify(m)||JSON.stringify([p[0][0],p[1][1],p[2][2]])!==JSON.stringify(m))throw Error('median role');
if(li.every(x=>x>=0)){let s=info(li);if(s.over&&!s.low)lower.add(li.join(','))}
if(ui.every(x=>x>=0)){let s=info(ui);if(s.over&&!s.high)upper.add(ui.join(','))}
}
if(!same(lower,lowerDirect)||!same(upper,upperDirect))throw Error('endpoint ledger');let U=new Set([...lower,...upper]),VV=new Set([...U].filter(k=>{let z=all.get(k);return z.sl<=0&&z.su>=0})),KK=new Set([...lower].filter(k=>all.get(k).sl>0).concat([...upper].filter(k=>all.get(k).su<0)));
if(!same(U,KJ)||!same(VV,VJ)||!same(KK,KV)||K-J>2*Rplus||V-J>Rplus+R0||K-V>Rplus-R0)throw Error('ledger count');
stat.stocks++;stat.rainbows+=R;stat.coherent+=Rplus;stat.opposite+=R-Rplus;stat.zeroMedian+=R0;stat.overlapTriples+=K;stat.lowerCandidates+=lower.size;stat.upperCandidates+=upper.size;stat.duplicateJDefects+=lower.size+upper.size-U.size;stat.KminusJ+=K-J;stat.VminusJ+=V-J;stat.KminusV+=K-V;stat.ledgerChecks++;
return {P,R,Rplus,R0,K,V,J,lower:[...lower],upper:[...upper]}
}
let examples=[check([[-1,0,1],[0,1,-1],[1,-1,0]]),check([[1,0,-1],[0,-1,1],[-1,1,0]]),check([[10,1,-11],[0,-10,10],[-10,10,0]]),check([[10,-1,-9],[0,-10,10],[-10,10,0]])];
for(let t=0;t<2400;t++){let n=3+rnd(11),P=[];while(P.length<n){let a=rnd(60),c=rnd(60),p=[a,c,-a-c];if(!P.some(q=>q.some((x,i)=>x===p[i])))P.push(p)}check(P)}
return{stats:stat,examples};
}
console.log(JSON.stringify(run(),null,2));
