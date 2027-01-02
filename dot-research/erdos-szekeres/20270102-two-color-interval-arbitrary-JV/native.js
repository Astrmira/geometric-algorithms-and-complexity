function run(){
let seed=0x47ac19fd;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m;};
function H(P,r,u=-Infinity,v=Infinity,W){let Q=P.map((p,i)=>({p,i})).filter(({p})=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a.p[r]-b.p[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=0;for(let j=0;j<i;j++)if(Q[j].p[(r+1)%3]<Q[i].p[(r+1)%3])x=Math.max(x,D[j]);x+=W?W[Q[i].i]:1;D.push(x);m=Math.max(m,x)}return m}
function mass(P,r,W){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1],W),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e<0||(!W&&e>1))throw Error('mixed');if(e)B.push([A[i-1],C[j-1],e])}return B}
function B(P,r){return mass(P,r).map(p=>p.slice(0,2))}
function key(b){return JSON.stringify(b.map(String).sort())}
function localPairs(G,Hh){let out=[];for(let g of G)for(let h of Hh)if(g[1]<=h[0])out.push([g,h]);return out}
function K(P,W){return localPairs(B(P,1),B(P,2)).reduce((s,[g,h])=>s+H(P,0,h[1],g[0],W),0)}
function J(P,W){let z=0;for(let[g,h]of localPairs(B(P,1),B(P,2))){let[C,D]=g,[E,A]=h,S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length)z+=H(P,0,Math.max(A,Math.min(...T.map(p=>p[0]))),Math.min(C,Math.max(...S.map(p=>p[1]))),W)}return z}
function V(P,W){return localPairs(B(P,1),B(P,2)).reduce((s,[g,h])=>s+H(P,0,Math.max(h[1],-g[0]-h[0]),Math.min(g[0],-h[1]-g[1]),W),0)}
let stats={stocks:0,blocks:0,roots:0,zeroWeights:0,weightedMassArcs:0,truncationCells:0,thresholdTiles:0,filteredBanks:0,ordinalPairs:0,emptyTileBlocks:0,weightedKchecks:0,weightedSlack:0,emptyLocalBuckets:0,zeroTruncatedContributions:0,rainbowFreeTrees:0,rainbowFreeNodes:0,rainbowUnitChecks:0,rainbowWeightedChecks:0,maxFreeRoots:0,forwardTiles:0,currentRankDominanceChecks:0,outsideJchecks:0,tileJchecks:0,tileVchecks:0,weightedJchecks:0,weightedVchecks:0,weightedJslack:0,weightedVslack:0};
function create(blocks,perm){
let L=1+Math.max(...blocks.flat().flat().map(Math.abs)),m=blocks.length,step=8*L,delta=(m+1)*step;
return blocks.map((B,i)=>B.map(p=>{let a=i*delta,c=-i*delta-perm[i]*step,d=perm[i]*step;return[p[0]+a,p[1]+c,p[2]+d]}));
}
function perm(n){let p=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[p[i],p[j]]=[p[j],p[i]]}return p;}
function tile(blocks,i,a,c,Gall,Hall,forward){let gB=blocks.slice(0,i+1).map((Q,j)=>j===i?Q.filter(p=>p[1]>=c):Q),hB=blocks.slice(0,i+1).map((Q,j)=>j===i?Q.filter(p=>p[0]<=a):Q),G0=B(gB.flat(),1),H0=B(hB.flat(),2);
if(key(G0)!==key(Gall.filter(g=>g[0]>=c))||key(H0)!==key(Hall.filter(h=>h[1]<=a)))throw Error('true filtering');
stats.filteredBanks+=2;stats.thresholdTiles++;
let GG=gB.map(Q=>B(Q,1).sort((a,b)=>a[1]-b[1])),HH=hB.map(Q=>B(Q,2).sort((a,b)=>b[0]-a[0])),G=G0.sort((a,b)=>a[1]-b[1]),Hh=H0.sort((a,b)=>b[0]-a[0]);
let n=i+1,ord=Array.from({length:n},(_,j)=>j).sort((a,b)=>blocks[a][0][2]-blocks[b][0][2]),p=Array(n).fill(0),q=Array(n).fill(0);
for(let j of ord){let v=0;for(let k of ord){if(blocks[k][0][2]<blocks[j][0][2]&&k>j)v=Math.max(v,p[k])}p[j]=GG[j].length+v}
for(let j of ord.slice().reverse()){let v=0;for(let k of ord){if(blocks[k][0][2]>blocks[j][0][2]&&k>j)v=Math.max(v,q[k])}q[j]=HH[j].length+v}
let tiles=new Set,used=new Set,total=0;
for(let j=0;j<n;j++){if(!GG[j].length||!HH[j].length){stats.emptyTileBlocks++;continue}let gStart=p[j]-GG[j].length,hStart=q[j]-HH[j].length;
for(let k=0;k<GG[j].length;k++)for(let l=0;l<HH[j].length;l++){let I=gStart+k,J=hStart+l,t=I+','+J;if(tiles.has(t))throw Error('tile overlap');tiles.add(t);
if(GG[j][k][1]>HH[j][l][0])continue;if(!G[I]||!Hh[J]||G[I][1]>GG[j][k][1]||Hh[J][0]<HH[j][l][0]||G[I][1]>Hh[J][0]||used.has(t))throw Error('ordinal injection');used.add(t);stats.ordinalPairs++;total++}}
let pairs=localPairs(G,Hh).length;if(pairs<total)throw Error('count');
if(forward){stats.forwardTiles++;let Q=blocks[i],P=blocks.flat(),m=GG[i].length,n=HH[i].length,Gs=G.slice(0,m),Hs=Hh.slice(0,n),C=[-Infinity,...Q.map(p=>p[1]),Infinity],D=[-Infinity,...Q.map(p=>p[2]),Infinity],A=[-Infinity,...Q.map(p=>p[0]),Infinity];
for(let c0 of C)for(let d0 of D){if(Gs.filter(g=>g[0]>=c0&&g[1]<=d0).length<GG[i].filter(g=>g[0]>=c0&&g[1]<=d0).length)throw Error('G tile dominance');stats.currentRankDominanceChecks++}
for(let d0 of D)for(let a0 of A){if(Hs.filter(h=>h[0]>=d0&&h[1]<=a0).length<HH[i].filter(h=>h[0]>=d0&&h[1]<=a0).length)throw Error('H tile dominance');stats.currentRankDominanceChecks++}
function j(W,g,h){let[C,D]=g,[E,A]=h;return D<=E&&A<=a&&C>=c&&W.some(p=>p[0]>=A&&p[1]>=c&&p[2]>=D)&&W.some(p=>p[0]<=a&&p[1]<=C&&p[2]<=E)}
function phys(g,h){let[C,D]=g,[E,A]=h;return D<=E&&A<=a&&C>=c&&A+c+D<=0&&a+C+E>=0}
let oldJ=localPairs(GG[i],HH[i]).filter(([g,h])=>j(Q,g,h)).length,oldV=localPairs(GG[i],HH[i]).filter(([g,h])=>phys(g,h)).length,newJ=localPairs(Gs,Hs).filter(([g,h])=>j(P,g,h)).length,newV=localPairs(Gs,Hs).filter(([g,h])=>phys(g,h)).length;
if(oldJ>newJ||oldV>newV)throw Error('tile count');stats.tileJchecks++;stats.tileVchecks++;
for(let k=0;k<G.length;k++)for(let l=0;l<Hh.length;l++)if((k>=m||l>=n)&&G[k][1]<=Hh[l][0]){if(!j(P,G[k],Hh[l]))throw Error('outside bad');stats.outsideJchecks++}
let fullJ=localPairs(G,Hh).filter(([g,h])=>j(P,g,h)).length,fullV=localPairs(G,Hh).filter(([g,h])=>phys(g,h)).length,oldOther=total-localPairs(GG[i],HH[i]).length;
if(fullJ<oldOther+oldJ||fullV<oldOther+oldV)throw Error('real per-arc bound');
}
return total;
}
for(let t=0;t<650;t++){let m=1+rnd(5),local=[];for(let j=0;j<m;j++){let n=1+rnd(4),Q=[];while(Q.length<n){let a=rnd(90),c=rnd(90),p=[a,c,-a-c];if(!Q.some(q=>q.some((x,i)=>x===p[i])))Q.push(p)}local.push(Q)}
let blocks=create(local,perm(m)),P=blocks.flat(),Wb=blocks.map(Q=>Q.map(()=>rnd(6))),W=Wb.flat();stats.stocks++;stats.blocks+=m;stats.roots+=P.length;stats.zeroWeights+=W.filter(v=>v===0).length;let G=B(P,1),Hs=B(P,2),mass0=mass(P,0,W);stats.weightedMassArcs+=mass0.length;
let Ts=blocks.map(Q=>localPairs(B(Q,1),B(Q,2)).length),height=blocks.map((Q,i)=>H(Q,0,-Infinity,Infinity,Wb[i])),M=Array(m+1).fill(0);for(let i=m-1;i>=0;i--)M[i]=Math.max(M[i+1],height[i]);
let global=K(P,W),localK=blocks.reduce((s,Q,i)=>s+K(Q,Wb[i]),0),bound=0,byMass=0;
for(let i=0;i<m;i++){let Q=blocks[i],T=Ts.slice(0,i).reduce((a,b)=>a+b,0),fMass=mass0.filter(f=>Q.some(p=>p[0]===f[0]));if(fMass.some(f=>!Q.some(p=>p[1]===f[1])))throw Error('cross macro mass');if(fMass.reduce((s,f)=>s+f[2],0)!==M[i]-M[i+1])throw Error('delta');
for(let p of Q)for(let q of Q){let a=p[0],c=q[1],tr=Math.max(0,H(Q,0,a,c,Wb[i])-M[i+1]),sum=fMass.filter(f=>f[0]>=a&&f[1]<=c).reduce((s,f)=>s+f[2],0);if(tr!==sum)throw Error('truncation');stats.truncationCells++;
let n=tile(blocks,i,a,c,G,Hs,p[0]<=q[0]&&p[1]<=q[1]),z=localPairs(B(Q.filter(p=>p[1]>=c),1),B(Q.filter(p=>p[0]<=a),2)).length;if(n!==T+z)throw Error('local pair identity')}
for(let[a,c,mass]of fMass){let n=localPairs(G.filter(g=>g[0]>=c),Hs.filter(h=>h[1]<=a)).length;byMass+=mass*n}
let Gl=B(Q,1),Hl=B(Q,2);for(let[g,h]of localPairs(Gl,Hl)){let z=H(Q,0,h[1],g[0],Wb[i]);stats.emptyLocalBuckets+=z===0;stats.zeroTruncatedContributions+=z<=M[i+1];bound+=Math.max(M[i+1],z);}
}
if(global!==byMass||global<bound||bound<localK)throw Error('superadd');stats.weightedKchecks++;stats.weightedSlack+=global-localK;let j=J(P,W),v=V(P,W),lj=blocks.reduce((s,Q,i)=>s+J(Q,Wb[i]),0),lv=blocks.reduce((s,Q,i)=>s+V(Q,Wb[i]),0);if(j<lj||v<lv)throw Error('actual weighted superadd');stats.weightedJchecks++;stats.weightedVchecks++;stats.weightedJslack+=j-lj;stats.weightedVslack+=v-lv;
}
function tree(n){if(n===1)return [[0,0,0]];let m=Math.min(n,2+rnd(4)),sz=Array(m).fill(1);for(let i=m;i<n;i++)sz[rnd(m)]++;let r=rnd(3),blocks=sz.map(k=>tree(k).map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]])),P=create(blocks,perm(m)).flat();stats.rainbowFreeNodes++;return P.map(p=>[p[(3-r)%3],p[(4-r)%3],p[(5-r)%3]])}
function color(p,q){let z=p.map((x,i)=>x<q[i]);for(let r=0;r<3;r++)if(z[r]===z[(r+1)%3])return r;throw Error('color')}
for(let t=0;t<250;t++){let P=tree(3+rnd(18));stats.rainbowFreeTrees++;stats.maxFreeRoots=Math.max(stats.maxFreeRoots,P.length);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(new Set([color(P[i],P[j]),color(P[i],P[k]),color(P[j],P[k])]).size===3)throw Error('not free');
let a=K(P),b=J(P),v=V(P);if(a!==b||b!==v||b<P.length)throw Error('rainbow unit');stats.rainbowUnitChecks++;
for(let r=0;r<3;r++){let Q=P.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]),W=Q.map(()=>rnd(8)),a=K(Q,W),b=J(Q,W),v=V(Q,W);if(a!==b||b!==v||b<W.reduce((a,b)=>a+b,0))throw Error('rainbow weight');stats.rainbowWeightedChecks++}
}
return stats;
}
console.log(JSON.stringify(run(),null,2));
