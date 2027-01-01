"use strict";
// Exact controls for the two printed external implications.
const stats={assertions:0,lineStarBanks:0,starPointLineSigns:0,starStripSigns:0,
  edgeCoverCandidates:0,exactStarTransversals:[],secantSigns:0,inducedGraphRestrictions:0,
  bicliqueConditionChecks:0,bicliqueFreeChecks:0,selectedSpherePairs:0,physicalSpherePowerChecks:0,
  closedBoundaryChecks:0,strictMarginChecks:0,minShiftedRadius4:null};
function ok(v,msg){if(!v)throw Error(msg);stats.assertions++}
function pairs(n){let a=[];for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++)a.push([i,j]);return a}
const pop=x=>{let r=0;for(;x;x&=x-1)r++;return r};
for(let m=2;m<=9;m++){
  const P=pairs(m);stats.lineStarBanks++;
  const seen=new Set;for(const [i,j] of P){
    const pt=(i+j)+":"+i*j;ok(!seen.has(pt),"distinct star point");seen.add(pt);
    for(let t=1;t<=m;t++){
      const signed=i*j-t*(i+j)+t*t,expected=t===i||t===j;
      ok((signed===0)===expected,"actual line star sign");stats.starPointLineSigns++;
      ok((Math.abs(2*signed)<1)===expected,"actual strip star sign");stats.starStripSigns++;
    }
  }
  for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++)for(let t=1;t<=m;t++){
    ok(((t*t-(i+j)*t+i*j)===0)===(t===i||t===j),"actual secant line");stats.secantSigns++;
  }
  if(m<=8){
    const hitMasks=P.map(([i,j])=>(1<<(i-1))|(1<<(j-1))),full=(1<<m)-1;
    let best=-1;
    for(let r=1;r<=m&&best<0;r++){
      function dfs(from,k,covered){
        if(k===0){stats.edgeCoverCandidates++;return covered===full}
        for(let a=from;a<=hitMasks.length-k;a++)if(dfs(a+1,k-1,covered|hitMasks[a]))return true;
        return false;
      }
      if(dfs(0,r,0))best=r;
    }
    ok(best===Math.ceil(m/2),"exact star transversal");stats.exactStarTransversals.push([m,best]);
  }
}
function sub(U){let a=[];for(let S=U;;S=(S-1)&U){a.push(S);if(!S)break}return a}
function verifyLopsided(rows,ns){
  const np=rows.length;const fullP=(1<<np)-1,fullS=(1<<ns)-1;
  for(let P=0;P<=fullP;P++)for(let S=0;S<=fullS;S++){
    const nP=pop(P),nS=pop(S);let I=0;for(let u=0;u<np;u++)if(P&(1<<u))I+=pop(rows[u]&S);
    stats.inducedGraphRestrictions++;
    // Largest common-side count for each exact-size subset on point side.
    const common=Array(nP+1).fill(0);
    for(const Q of sub(P))if(Q){let C=S;for(let u=0;u<np;u++)if(Q&(1<<u))C&=rows[u];const n=pop(Q);common[n]=Math.max(common[n],pop(C))}
    for(let t1=1;t1<=np+1;t1++)for(let t2=1;t2<=ns+1;t2++){
      const has=t1<=nP&&common[t1]>=t2;stats.bicliqueConditionChecks++;
      if(!has){ok(I<=t2*nP+t1*nS,"full c=1 lopsided condition");stats.bicliqueFreeChecks++}
    }
  }
}
for(let m=2;m<=4;m++){
  const P=pairs(m);
  const stars=P.map(([i,j])=>(1<<(i-1))|(1<<(j-1)));
  verifyLopsided(stars,m);
  // Transposed pair incidence: points are the original star labels.
  const dual=Array(m).fill(0);
  for(let a=0;a<P.length;a++)for(const t of P[a])dual[t-1]|=1<<a;
  verifyLopsided(dual,P.length);
}
function mul(a,b){const p=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]+=a[i]*b[j];return p}
function ev(a,t){let x=0n;for(let j=a.length-1;j>=0;j--)x=x*t+a[j];return x}
const f=[0n,0n,1n,0n,1n,0n,1n];
for(let ii=-12;ii<=12;ii++)for(let jj=ii+1;jj<=12;jj++){
  const i=BigInt(ii),j=BigInt(jj),s=i+j,p=i*j;
  const a=[p,-s,1n],b=[1n+3n*s*s-2n*p,2n*s,1n],q=mul(mul(a,a),b);
  const H=f.map((v,k)=>v-q[k]);
  ok(H.slice(4).every(x=>x===0n),"cubic Hermite coefficients");
  const c2=H.slice(1,4),r4=c2.reduce((v,x)=>v+x*x,0n)+4n*H[0],shifted=r4+2n;
  ok(r4>0n,"positive true sphere radius");
  const count=Number(shifted);stats.minShiftedRadius4=stats.minShiftedRadius4===null?count:Math.min(stats.minShiftedRadius4,count);
  stats.selectedSpherePairs++;
  for(let tt=-15;tt<=15;tt++){
    const t=BigInt(tt),X=[t,t*t,t*t*t],power4=X.reduce((v,x,k)=>v+(2n*x-c2[k])**2n,0n)-r4;
    const truth=t===i||t===j,qval=ev(q,t);
    ok(power4===4n*qval,"physical sphere power exact");stats.physicalSpherePowerChecks++;
    ok((power4<=0n)===truth,"true closed sphere trace");stats.closedBoundaryChecks++;
    ok(truth?power4===0n:power4>=4n,"actual outside margin");
    ok(truth?power4-2n===-2n:power4-2n>=2n,"strict shifted actual ball margin");stats.strictMarginChecks++;
  }
}
console.log(JSON.stringify(stats,null,2));