function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function orient(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function cross(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0n&&orient(P,c,d,a)*orient(P,c,d,b)<0n;}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
let n=6,E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=0;b<a;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}
// a0,b1,d2,c3,t4,u5,r6
let F=[[0,3],[2,5],[0,1],[2,1],[1,4]],U=F.concat([[0,2],[2,3]]),mask=E=>E.reduce((m,[a,b])=>m|1n<<BigInt(id[a][b]),0n),fm=mask(F),um=mask(U),Q=1000000000n;
let out={stocks:0,rows:0,ties:0,nearestComparisons:0,competitorMasks:0,feasible:0,planeFeasible:0,strictUCompetitors:0,allPlaneLong:0,defects:0,blockForest:0,strictCCompetitors:0};let cases=[];
for(let K0 of [10,20,32,64,100,1000,10000]){
let K=BigInt(K0),S=20n*K*K*(K*K+1n),P=[[0n,0n],[0n,S],[2n*K*S/(K*K+1n),2n*S/(K*K+1n)],[-S/K,S/(4n*K*K)],[S/(10n*K),3n*S],[5n*S/(2n*K),S/(K*K)]];
let FF=[];for(let a=0;a<n;a++){let m=null;for(let b=0;b<n;b++)if(a!==b&&(m===null||d2(P,a,b)<m))m=d2(P,a,b);let ns=[];for(let b=0;b<n;b++)if(a!==b){if(d2(P,a,b)===m)ns.push(b);else if(d2(P,a,b)>m)out.nearestComparisons++;}
if(ns.length!==1){if(a!==1||ns.length!==2||ns[0]!==0||ns[1]!==2)throw Error('unexpected tie');out.ties++;}for(let b of ns)FF.push([a,b]);}
if(mask(FF)!==fm)throw Error('forced mismatch');
let R=[];for(let a=0;a<n;a++)for(let t=0;t<n;t++)if(a!==t){let m=0n;for(let u=0;u<n;u++)if(u!==a&&d2(P,u,t)<d2(P,a,t))m|=1n<<BigInt(id[a][u]);if(!(m&um))throw Error('original nav '+a+' '+t);R.push({a,t,m});out.rows++;}
let crit1=R.find(v=>v.a===3&&v.t===4),crit2=R.find(v=>v.a===0&&v.t===2),local=mask(E.filter(([a,b])=>[0,2,3,5].includes(a)&&[0,2,3,5].includes(b)));if((crit1.m&local)!==mask([[2,3]])||(crit2.m&local)!==mask([[0,2],[0,5]]))throw Error('critical');
if(!cross(P,2,3,0,1))throw Error('no forced barrier');
let q=U.filter(([a,b])=>P.some((_,w)=>w!==a&&w!==b&&d2(P,a,w)<d2(P,a,b)&&d2(P,b,w)<d2(P,a,b)));if(mask(q)!==mask([[2,3]]))throw Error('RNG');out.defects+=q.length;let gb=U.filter(([a,b])=>P.some((_,w)=>w!==a&&w!==b&&d2(P,a,w)+d2(P,b,w)<=d2(P,a,b)));if(mask(gb)!==mask([[2,3]]))throw Error('Gabriel count');let Rmax=0n;for(let T of R)if(!(T.m&fm)){let V=E.filter((_,i)=>T.m>>BigInt(i)&1n).filter(e=>!F.some(f=>cross(P,...e,...f)));if(!V.length)throw Error('visible missing');let d=V.map(e=>d2(P,...e)).reduce((a,b)=>a<b?a:b);if(d>Rmax)Rmax=d;}if(Rmax!==d2(P,3,1))throw Error('Rvis exact');out.visibleBanks=(out.visibleBanks||0)+1;
let comp=Array.from({length:n},(_,i)=>i),root=i=>comp[i]===i?i:comp[i]=root(comp[i]);for(let [a,b] of F){if(root(a)===root(b))throw Error('F cycle');comp[root(a)]=root(b);}if(new Set(comp.map(root)).size!==1)throw Error('F not tree');out.blockForest++;
let low=E.map(([a,b])=>sqrtI(d2(P,a,b)*Q*Q)),up=low.map((x,i)=>x*x===d2(P,...E[i])*Q*Q?x:x+1n),L=(m,A)=>A.reduce((s,x,i)=>s+(m>>BigInt(i)&1n?x:0n),0n),uUp=L(um&~fm,up),minU=null,minC=null,cUp=null,cm=null,nf=0,np=0,allow=E.map((_,i)=>i).filter(i=>!(fm>>BigInt(i)&1n)),long=low[id[3][1]];
for(let z=0;z<1<<allow.length;z++){let M=fm;allow.forEach((e,i)=>{if(z>>i&1)M|=1n<<BigInt(e);});out.competitorMasks++;if(R.some(r=>!(r.m&M)))continue;out.feasible++;nf++;let w=L(M&~fm,low);if(M!==um){if(w<=uUp)throw Error('not unique U');if(minU===null||w<minU)minU=w;out.strictUCompetitors++;}let ed=E.filter((_,i)=>M>>BigInt(i)&1n);if(ed.some((e,i)=>ed.slice(0,i).some(f=>cross(P,...e,...f))))continue;out.planeFeasible++;np++;if(!(M&mask([[3,1],[3,4]]))||w<long)throw Error('plane long');out.allPlaneLong++;if(minC===null||w<minC){minC=w;cUp=L(M&~fm,up);cm=M;}}
if(cm!==mask(F.concat([[3,1],[0,2]])))throw Error('unexpected plane optimum');for(let z=0;z<1<<allow.length;z++){let M=fm;allow.forEach((e,i)=>{if(z>>i&1)M|=1n<<BigInt(e);});if(M===cm||R.some(r=>!(r.m&M)))continue;let ed=E.filter((_,i)=>M>>BigInt(i)&1n);if(ed.some((e,i)=>ed.slice(0,i).some(f=>cross(P,...e,...f))))continue;if(L(M&~fm,low)<=cUp)throw Error('plane not unique');out.strictCCompetitors++;}
for(let a=0;a<n;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)if(!orient(P,a,b,c))throw Error('not GP');
out.stocks++;
cases.push({K:K0,S:S.toString(),Ulow:L(um&~fm,low).toString(),Uup:uUp.toString(),nextU:minU.toString(),Clow:minC.toString(),Cup:cUp.toString(),ratioLower:Number(long*1000000n/uUp)/1e6,ratioBestLower:Number(minC*1000000n/uUp)/1e6,C:E.filter((_,i)=>(cm&~fm)>>BigInt(i)&1n),nf,np,crit1:E.filter((_,i)=>crit1.m>>BigInt(i)&1n),crit2:E.filter((_,i)=>crit2.m>>BigInt(i)&1n)});
}
console.log(JSON.stringify({out,cases},null,2));