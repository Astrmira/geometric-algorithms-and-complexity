"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}

function comb(n,k){let out=[];function rec(a,p){if(p.length===k){out.push(p.slice());return;}for(let j=a;j+k-p.length<=n;j++){p.push(j);rec(j+1,p);p.pop();}}rec(0,[]);return out;}
function det(M){let a=M.map(r=>r.slice()),n=a.length,pr=1n,sg=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];sg=-sg;}let v=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let x=a[j][k]*v-a[j][i]*a[i][k];A(!(x%pr),"Bareiss");a[j][k]=x/pr;}for(let j=i+1;j<n;j++)a[j][i]=0n;pr=v;}return sg*a[n-1][n-1];}
function rref(M,d){let a=M.map(r=>r.slice()),piv=[],row=0;for(let j=0;j<d&&row<a.length;j++){let i=row;while(i<a.length&&!a[i][j][0])i++;if(i===a.length)continue;[a[i],a[row]]=[a[row],a[i]];let x=a[row][j];a[row]=a[row].map(v=>div(v,x));for(let i=0;i<a.length;i++)if(i!==row){let c=a[i][j];a[i]=a[i].map((v,k)=>sub(v,mul(c,a[row][k])));}piv.push(j);row++;}return {a,piv};}
let seed=931773n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}
let stats={banks:[],genericOriginMinors:0,ownerSupportSigns:0,affineRanks:0};
function run(d,count,groups,isolate=0){
 let m=Math.max(count+(isolate?1:0),d+1),V0=Array.from({length:m},(_,i)=>Array.from({length:d},(_,j)=>BigInt(i+1)**BigInt(j+1))),U,W,S,attempt=0;
 for(;;){attempt++;let weights=Array.from({length:m},()=>BigInt(1+rand(100000))),w=weights.reduce((a,b)=>a+b,0n),s=Array.from({length:d},(_,j)=>V0.reduce((a,v,i)=>a+weights[i]*v[j],0n));U=V0.map(v=>v.map((x,j)=>w*x-s[j]));W=w;S=s;
  let ok=true;for(let I of comb(m,d)){stats.genericOriginMinors++;if(det(I.map(i=>U[i]))===0n){ok=false;break;}}if(ok)break;
 }
 let labels=groups.map(a=>a.slice());for(let i=0;i<count;i++){let q=labels.filter(a=>a.includes(i)).length;A(q<=d,"degree on owner");while(q++<d)labels.push([i]);}for(let i=0;i<isolate;i++)labels.push([count]);
 let base=[],basis=[];
 for(let a of labels){
  let f=[1n];for(let i of a)for(let z=0;z<2;z++){let g=Array(f.length+1).fill(0n),t=BigInt(i+1);for(let j=0;j<f.length;j++){g[j]-=f[j]*t;g[j+1]+=f[j];}f=g;}
  let v=Array.from({length:d},(_,j)=>-(f[j+1]||0n)),den=W*f[0]-v.reduce((s,x,j)=>s+x*S[j],0n);A(den>0n,"positive polar support");
  base.push(v.map(x=>R(W*x,den)));
  let {a:r,piv}=rref(a.map(i=>U[i].map(x=>R(x))),d);A(piv.length===a.length,"owner normals independent");let B=[];for(let j=0;j<d;j++)if(!piv.includes(j)){let v=Array.from({length:d},()=>rat(0));v[j]=rat(1);piv.forEach((k,i)=>v[k]=neg(r[i][j]));B.push(v);}basis.push(B);
 }
 let P=null,trials=0;
 for(;;){trials++;P=base.map((b,i)=>{let v=Array.from({length:d},()=>rat(0));for(let a of basis[i])v=plus(v,scale(a,rat(rand(41)-20)));let eps=R(1n,100n);for(let j=0;j<m;j++)if(!labels[i].includes(j)){let u=U[j].map(x=>R(x)),gap=sub(R(W),dot(u,b)),z=dot(u,v);A(gap[0]>0n,"strict base domain");if(z[0])eps=min(eps,div(gap,mul(rat(2),R(abs(z[0]),z[1]))));}return plus(b,scale(v,eps));});
  let ok=true;for(let i=0;i<count;i++){let Q=labels.map((a,j)=>a.includes(i)?j:-1).filter(j=>j>=0).map(j=>P[j]);if(rref(Q.slice(1).map(x=>minus(x,Q[0])),d).piv.length!==d-1){ok=false;break;}}if(ok)break;A(trials<100,"rational sample");
 }
 A(new Set(P.map(key)).size===P.length,"distinct target sites");
 for(let i=0;i<labels.length;i++)for(let j=0;j<m;j++){let gap=sub(R(W),dot(U[j].map(x=>R(x)),P[i]));A(labels[i].includes(j)?!gap[0]:gap[0]>0n,"actual facet owner strict");stats.ownerSupportSigns++;}
 for(let i=0;i<count;i++){let Q=labels.map((a,j)=>a.includes(i)?j:-1).filter(j=>j>=0).map(j=>P[j]);A(Q.length===d&&rref(Q.slice(1).map(x=>minus(x,Q[0])),d).piv.length===d-1,"owner simplex rank");stats.affineRanks++;}
 A(rref(P.slice(1).map(x=>minus(x,P[0])),d).piv.length===d,"final full dimension");
 if(isolate===2){let J=labels.map((a,i)=>a.includes(count)?i:-1).filter(i=>i>=0);A(J.length===2&&key(P[J[0]])!==key(P[J[1]]),"isolated labels in dummy support");}
 stats.banks.push({d,owners:count,ambientOwners:m,labels:P.length,isolated:isolate,maxLabelDegree:Math.max(...labels.map(a=>a.length)),genericOriginTrials:attempt,pointTrials:trials});
}
run(4,5,comb(5,2));let bip=[];for(let i=0;i<4;i++)for(let j=4;j<8;j++)bip.push([i,j]);run(4,8,bip);
run(4,7,Array.from({length:7},(_,i)=>[i,(i+1)%7]));run(4,2,[[0,1]],2);
run(5,6,comb(6,2));let lines=[];for(let m=0;m<3;m++)for(let b=0;b<3;b++)lines.push([0,1,2].map(x=>3*x+(m*x+b)%3));for(let x=0;x<3;x++)lines.push([0,1,2].map(y=>3*x+y));run(6,9,lines);
console.log(JSON.stringify(stats,null,2));
