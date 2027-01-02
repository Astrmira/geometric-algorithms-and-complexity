
let seed=0x59217c3;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function assert(v,m){if(!v)throw Error(m);}
function rawOrder(n){let a=Array.from({length:n},(_,i)=>i),c=a.slice();for(let i=n-1;i>0;i--){let j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]];}let ic=[];c.forEach((x,i)=>ic[x]=i);let D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ic[i]<ic[j])D[i]|=1<<j;let d=[],mask=0;while(d.length<n){let A=a.filter(x=>!(mask>>x&1)&&!(D[x]&~mask));let x=A[rnd(A.length)];d.push(x);mask|=1<<x;}return[a,c,d];}
function perm(n){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function rankOrder(O){return O.map(A=>{let I=[];A.forEach((x,i)=>I[x]=i);return I;});}
function lis(A,sign=1){let t=[];for(let x of A){let z=sign*x,i=0;while(i<t.length&&t[i]<z)i++;t[i]=z;}return t.length;}
function profile(O,S){let I=rankOrder(O),G=new Map,H=new Map,d=O[2];for(let k=0;k<d.length;k++){let a=d.slice(0,k+1).filter(x=>S.has(x)).map(x=>I[1][x]),b=d.slice(k).filter(x=>S.has(x)).map(x=>I[0][x]);G.set(d[k],lis(a));H.set(d[k],lis(b));}return{G,H};}
function body(O,S){let T=profile(O,S),B=new Set;for(let x of O[2])for(let i=1;i<=T.G.get(x);i++)for(let j=1;j<=T.H.get(x);j++)B.add(i+","+j);return B;}
function codes(O,T){let I=rankOrder(O),D=O[2].filter(x=>T.has(x)),p=[],q=[];for(let i=0;i<D.length;i++){p[i]=1;for(let j=0;j<i;j++)if(I[0][D[j]]>I[0][D[i]])p[i]=Math.max(p[i],p[j]+1);}for(let i=D.length-1;i>=0;i--){q[i]=1;for(let j=i+1;j<D.length;j++)if(I[0][D[j]]>I[0][D[i]])q[i]=Math.max(q[i],q[j]+1);}return new Map(D.map((x,i)=>[x,[p[i],q[i]]]));}
function coherent(O){let I=rankOrder(O),A=O[0];for(let x of A)for(let y of A)if(I[0][x]<I[0][y]&&I[1][x]<I[1][y])for(let z of A)if(I[1][y]<I[1][z]&&I[2][y]<I[2][z]&&I[2][z]<I[2][x]&&I[0][z]<I[0][x])return true;return false;}
function sameProfile(A,B,X){for(let x of X)assert(A.G.get(x)===B.G.get(x)&&A.H.get(x)===B.H.get(x),"preserve ranks");}
let S={trials:0,insertions:0,initialHoles:0,oldMarkerCutChecks:0,oldCombinedCutChecks:0,interiorPlacements:0,beforeJump:0,afterJump:0,residualDrop:0,unchangedResidual:0,noCoherent:0,maxFinalMarker:0,example:null};
for(let trial=0;trial<320;trial++){let n=1+rnd(8),m=1+rnd(10),AO=rawOrder(n),T0=Array.from({length:m},(_,i)=>n+i),TD=perm(m).map(x=>n+x),ad=AO[2].slice(),td=TD.slice(),D=[];while(ad.length||td.length){if(!ad.length||td.length&&rnd(2))D.push(td.shift());else D.push(ad.shift());}
let O=[AO[0].concat(T0),T0.slice().reverse().concat(AO[1]),D],T=new Set(T0),full=new Set(O[0]),BD=body(O,T),initial=body(O,full).size-T.size,allHoles=BD.size-T.size,nonco=!coherent(AO);
S.trials++;S.initialHoles+=allHoles;S.noCoherent+=nonco;
while(T.size<BD.size){let code=codes(O,T),keys=new Set([...code.values()].map(p=>p.join())),missing=[...BD].map(x=>x.split(",").map(Number)).sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]).find(x=>!keys.has(x.join()));assert(missing,"hole");
let [p,q]=missing;assert(p===1||keys.has((p-1)+","+q),"p predecessor");assert(q===1||keys.has(p+","+(q-1)),"q predecessor");
let I=rankOrder(O),oldRoots=O[0].slice(),M=profile(O,T),X=profile(O,full),oldBody=body(O,full),newX=n+T.size;assert(!full.has(newX),"new label");
let aLo=n,aHi=O[0].length;for(let [z,[r,s]] of code){if(r>=p&&s>=q)aLo=Math.max(aLo,I[0][z]+1);if(r<=p&&s<=q)aHi=Math.min(aHi,I[0][z]);}assert(aLo<=aHi,"a gap");let aPos=aLo+rnd(aHi-aLo+1);
let dLo=0,dHi=O[2].length;for(let [z,[r,s]] of code){if(r<=p&&s>=q)dLo=Math.max(dLo,I[2][z]+1);if(r>=p&&s<=q)dHi=Math.min(dHi,I[2][z]);}assert(dLo<=dHi,"d gap");
let Dp=O[2].findIndex(x=>T.has(x)&&M.G.get(x)>=p),Eq=-1;for(let i=0;i<O[2].length;i++)if(T.has(O[2][i])&&M.H.get(O[2][i])>=q)Eq=i;assert(0<=Dp&&Dp<Eq,"distinct thresholds");
let low=Math.max(dLo,Dp+1),high=Math.min(dHi,Eq),dPos;if(low<=high){dPos=low+rnd(high-low+1);S.interiorPlacements++;}else if(dHi===Dp){dPos=Dp;S.beforeJump++;}else if(dLo===Eq+1){dPos=Eq+1;S.afterJump++;}else throw Error("unavailable d position");
assert(dLo<=dPos&&dPos<=dHi,"legal position");
O[0].splice(aPos,0,newX);let marker=O[0].filter(x=>x>=n);O[1]=marker.slice().reverse().concat(AO[1]);O[2].splice(dPos,0,newX);T.add(newX);full.add(newX);
let CN=codes(O,T);for(let [x,P] of code)assert(CN.get(x).join()===P.join(),"old code");assert(CN.get(newX).join()===missing.join(),"new code");
let MN=profile(O,T),XN=profile(O,full);sameProfile(M,MN,oldRoots);sameProfile(X,XN,oldRoots);S.oldMarkerCutChecks+=oldRoots.length;S.oldCombinedCutChecks+=oldRoots.length;
assert(body(O,T).size===BD.size&&[...body(O,T)].every(x=>BD.has(x)),"unchanged marker body");
let BN=body(O,full),gain=BN.size-oldBody.size;assert(gain>=0&&gain<=1&&[...oldBody].every(x=>BN.has(x)),"full pair gain");if(gain===0)S.residualDrop++;else S.unchangedResidual++;S.insertions++;
if(S.example===null&&(dPos===Dp||dPos===Eq+1))S.example={n,m,missing,p,q,Dp,Eq,aPos,dPos,O:O.map(A=>A.slice()),gain};
}
assert(T.size===BD.size&&body(O,full).size-T.size<=initial,"tight residual");assert(!nonco||!coherent(O),"coherent introduced");S.maxFinalMarker=Math.max(S.maxFinalMarker,T.size);
}
console.log(JSON.stringify(S,null,2));
