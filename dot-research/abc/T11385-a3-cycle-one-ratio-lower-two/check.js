function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function orient(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function cross(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0n&&orient(P,c,d,a)*orient(P,c,d,b)<0n;}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
let n=7,E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=0;b<a;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}
let F=[[0,1],[0,3],[2,3],[2,4],[0,5],[3,6]],U=F.concat([[1,2]]),C=F.concat([[1,3],[0,2]]),mask=E=>E.reduce((m,[a,b])=>m|1n<<BigInt(id[a][b]),0n),fm=mask(F),um=mask(U),cm=mask(C),Q=1000000000n;
let out={sites:0,stocks:0,rows:0,nearest:0,planePairs:0,baseMasks:0,feasible:0,planeFeasible:0,compU:0,compC:0,baseGP:0,baseDistanceDistinct:0};let cases=[];
for(let K0 of [8,10,16,32,64,100,1000,10000]){
let K=BigInt(K0),S=10n*K**3n,H=sqrtI(3n*K**6n)/2n,P=[[0n,0n],[S,0n],[S/2n-S/K,S*H/K**3n]];P.push([P[2][0]+S/K**2n,P[2][1]-S/K**2n]);
P.push([P[2][0]-1000n*S,P[2][1]+1200n*S],[-1001n*S,-1001n*4n*S/5n],[P[3][0]+1002n*S,P[3][1]+1002n*4n*S/5n]);
let nearest=P.map((_,s)=>P.map((_,i)=>i).filter(i=>i!==s).sort((i,j)=>d2(P,s,i)<d2(P,s,j)?-1:1));for(let s=0;s<n;s++){let i=nearest[s][0];if(nearest[s].slice(1).some(j=>d2(P,s,j)<=d2(P,s,i)))throw Error('not unique nearest');out.nearest+=5;}if(mask(nearest.map((A,s)=>[s,A[0]]))!==fm)throw Error('forced set '+nearest.map(x=>x[0]));
let R=[];for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let m=0n;for(let i=0;i<n;i++)if(i!==s&&d2(P,i,t)<d2(P,s,t))m|=1n<<BigInt(id[s][i]);if(!(m&um)||!(m&cm))throw Error('row '+K0+' '+s+' '+t);R.push({s,t,m});out.rows+=2;}
if(!cross(P,0,3,1,2))throw Error('must cross');for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){if(cross(P,...C[i],...C[j]))throw Error('plane');out.planePairs++;}
let unpaid=R.filter(r=>!(r.m&fm));if(unpaid.length!==2)throw Error('extra unpaid rows '+unpaid.map(r=>r.s+':'+r.t));let bR=R.find(r=>r.s===1&&r.t===6),cR=R.find(r=>r.s===2&&r.t===5),local=mask(E.filter(([a,b])=>a<4&&b<4));if((bR.m&local)!==mask([[1,2],[1,3]])||(cR.m&local)!==mask([[0,2],[1,2]]))throw Error('critical rows');
let low=E.map(([a,b])=>sqrtI(d2(P,a,b)*Q*Q)),up=low.map((x,i)=>x*x===d2(P,...E[i])*Q*Q?x:x+1n),L=(m,A)=>A.reduce((s,x,i)=>s+(m>>BigInt(i)&1n?x:0n),0n),uUp=L(um&~fm,up),cUp=L(cm&~fm,up),minU=null,minC=null,nf=0,np=0;
let allow=E.map((_,i)=>i).filter(i=>!(fm>>BigInt(i)&1n));
for(let z=0;z<1<<allow.length;z++){let M=fm;allow.forEach((e,i)=>{if(z>>i&1)M|=1n<<BigInt(e);});out.baseMasks++;if(R.some(r=>!(r.m&M)))continue;out.feasible++;nf++;let w=L(M&~fm,low);if(M!==um){if(w<=uUp)throw Error('not unique U');if(minU===null||w<minU)minU=w;out.compU++;}let ed=E.filter((_,i)=>M>>BigInt(i)&1n);if(ed.some((e,i)=>ed.slice(0,i).some(f=>cross(P,...e,...f))))continue;out.planeFeasible++;np++;if(M!==cm){if(w<=cUp)throw Error('not unique C');if(minC===null||w<minC)minC=w;out.compC++;}}
let gp=true,ds=new Set();for(let a=0;a<n;a++)for(let b=0;b<a;b++){ds.add(d2(P,a,b).toString());for(let c=0;c<b;c++)if(!orient(P,a,b,c))gp=false;}if(gp)out.baseGP++;if(ds.size===n*(n-1)/2)out.baseDistanceDistinct++;
out.sites+=n;out.stocks++;
cases.push({K:K0,S:S.toString(),H:H.toString(),Ulow:L(um&~fm,low).toString(),Uup:uUp.toString(),nextU:minU.toString(),Clow:L(cm&~fm,low).toString(),Cup:cUp.toString(),nextC:minC.toString(),ratioLow:Number(L(cm&~fm,low)*1000000000000n/uUp)/1e12,ratioUp:Number(cUp*1000000000000n/L(um&~fm,low)+1n)/1e12,nf,np,gp,distinct:ds.size===21});
}
console.log(JSON.stringify({out,cases},null,2));