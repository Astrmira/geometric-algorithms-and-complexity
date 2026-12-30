// Exact raw base GF2 normal dictionary and blind heavy-mask/constant-UP decoder.
// Constructed proper cubic colored matching YES/forced-NO bases; synthetic e1 frequency arithmetic only, no random lift.
"use strict";
const A={L:2,E:[[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],C:[0,0,1,2,1,2],active:[0,1,2],private:[]},
BGood={L:3,E:[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],C:[0,0,1,0,2,2,3,4,2],active:[1,3,4],private:[0,2]},
BForced={L:3,E:[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]],C:[0,0,1,1,2,3,0,4,1],active:[2,3,4],private:[0,1]};

function build(m,no){let t=m*m,inter=[],aport=Array.from({length:t},()=>[]),bport=Array.from({length:t},()=>[]),id=(i,j)=>(i+m)%m*m+(j+m)%m;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){let a=id(i,j);for(let b of [a,id(i-1,j),id(i,j-1)]){let e=inter.length;inter.push([a,b]);aport[a].push(e);bport[b].push(e);}}
 let edge3=true;function reach(remove){let adj=Array.from({length:2*t},()=>[]);inter.forEach(([a,b],i)=>{if(remove.has(i))return;adj[a].push(t+b);adj[t+b].push(a);});let q=[0],S=new Set(q);for(let i=0;i<q.length;i++)for(let j of adj[q[i]])if(!S.has(j)){S.add(j);q.push(j);}return q.length===2*t;}
 let cutChecks=0;for(let i=0;i<inter.length;i++){if(!reach(new Set([i])))throw Error("bridge");cutChecks++;for(let j=i+1;j<inter.length;j++){if(!reach(new Set([i,j])))throw Error("2cut");cutChecks++;}}
 let pos=10*t,rows=Array.from({length:15*t},()=>[]),mat=0,blocks=[];
 function add(G,base,cmap,activeIds){let offset=mat;for(let i=0;i<G.E.length;i++){let[a,b]=G.E[i],z=pos+cmap[G.C[i]];rows[base+a].push(mat);rows[base+b].push(mat);rows[z].push(mat++);}blocks.push({G,offset,activeIds,base});}
 for(let a=0;a<t;a++){let ids=aport[a].slice(),j=ids.findIndex(e=>inter[e][0]===inter[e][1]);[ids[0],ids[j]]=[ids[j],ids[0]];add(A,4*a,ids,ids);}
 for(let b=0;b<t;b++){let G=no?BForced:BGood,ids=bport[b].slice(),aim=no?(Math.floor(b/m)%2===0?b:id(Math.floor(b/m)+1,b%m)):b,j=ids.findIndex(e=>inter[e][0]===aim);if(j<0)throw Error("aim");[ids[0],ids[j]]=[ids[j],ids[0]];let cmap=[];G.active.forEach((c,j)=>cmap[c]=ids[j]);G.private.forEach((c,j)=>cmap[c]=3*t+2*b+j);add(G,4*t+6*b,cmap,ids);}
 if(mat!==15*t||rows.some(R=>R.length!==3||new Set(R).size!==3)||new Set(rows.map(R=>R.slice().sort((a,b)=>a-b).join())).size!==mat)throw Error("proper simple");
 let occ=Array.from({length:mat},()=>[]);rows.forEach((R,i)=>R.forEach(x=>occ[x].push(i)));if(occ.some(L=>L.length!==3||L.filter(i=>i>=pos).length!==1))throw Error("degree");
 let q=[0],S=new Set(q);for(let h=0;h<q.length;h++)for(let e of rows[q[h]])for(let v of occ[e])if(!S.has(v)){S.add(v);q.push(v);}if(q.length!==mat)throw Error("connected");
 return {rows,blocks,t,inter,cutChecks};}
function normals(rows){let n=rows.length,A=rows.map(R=>R.reduce((s,i)=>s|(1n<<BigInt(i)),0n)),piv=[],r=0;
 for(let j=0;j<n;j++){let i=r;while(i<n&&!(A[i]>>BigInt(j)&1n))i++;if(i===n)continue;[A[r],A[i]]=[A[i],A[r]];for(let h=0;h<n;h++)if(h!==r&&(A[h]>>BigInt(j)&1n))A[h]^=A[r];piv.push(j);r++;}
 let F=Array(n).fill(0n),P=new Set(piv),free=Array.from({length:n},(_,i)=>i).filter(i=>!P.has(i));for(let ord=0;ord<free.length;ord++){let j=free[ord],z=1n<<BigInt(ord);F[j]=z;for(let h=0;h<r;h++)if(A[h]>>BigInt(j)&1n)F[piv[h]]|=z;}
 for(let R of rows)if(R.reduce((s,i)=>s^F[i],0n)!==0n)throw Error("kernel");return {d:free.length,F};}
function rank(cols){let basis=[];for(let a of cols){for(let b of basis)if((a^b)<a)a^=b;if(a){basis.push(a);basis.sort((a,b)=>a>b?-1:a<b?1:0);}}return basis.length;}
function freq(F){let H=new Map;for(let f of F)H.set(f,(H.get(f)||0)+1);return H;}
function heavy(H){let mx=Math.max(...H.values());return new Set([...H].filter(([f,n])=>2*n>=mx).map(([f])=>f));}
function stabilizer(S){let u=[...S][0];return [...S].map(v=>u^v).filter(e=>[...S].every(x=>S.has(x^e)));}
function decode(rows){let {d,F}=normals(rows),H=freq(F),S=heavy(H),stab=stabilizer(S),word=F.map(f=>Number(S.has(f))),yes=rows.every(R=>R.reduce((s,i)=>s+word[i],0)===1);if(yes)return {d,F,H,S,stab,yes,weight:word.reduce((s,x)=>s+x,0),contradiction:false,rounds:0};
 if(stab.length!==1)throw Error("base stabilizer");let value=new Map([[0n,1]]),rounds=0,changed=true,contradiction=false;function pin(f,x){if(value.has(f)){if(value.get(f)!==x)contradiction=true;return false;}value.set(f,x);return true;}
 while(changed&&!contradiction){changed=false;rounds++;for(let R of rows){let U=R.map(i=>F[i]),known=U.map(f=>value.get(f)),ones=known.filter(x=>x===1).length,unk=known.flatMap((x,j)=>x===undefined?[j]:[]);if(ones>1||!unk.length&&ones!==1){contradiction=true;break;}if(ones===1){for(let j of unk)if(pin(U[j],0))changed=true;}else if(unk.length===1&&pin(U[unk[0]],1))changed=true;if(contradiction)break;}}
 return {d,F,H,S,stab,yes,weight:word.reduce((s,x)=>s+x,0),contradiction,rounds};}
function verify(m,no){let G=build(m,no),{d,F,H,S,stab,yes,weight,contradiction,rounds}=decode(G.rows),t=G.t;if(d!==(no?2*t+1:3*t+1))throw Error("kernel dim");let ell=Array(3*t),privateAxes=[];
 for(let B of G.blocks){let a=F.slice(B.offset,B.offset+B.G.E.length),w=B.activeIds.map(c=>{let idx=B.activeIds.indexOf(c),color=B.G.active[idx];return B.G.C.reduce((s,x,i)=>s^(x===color?a[i]:0n),0n)});w.forEach((f,j)=>{let e=B.activeIds[j];if(ell[e]!==undefined&&ell[e]!==f)throw Error("shared parity");ell[e]=f;});let expected;
 if(B.G===A){let u=a[0],v=w[0],z=w[2];privateAxes.push(u);expected=[u,u^v,v,v,z,v^z];}
 else if(B.G===BGood){let x=a[0],z=w[0],v=w[1];privateAxes.push(x);expected=[x,x^z,z,z,x^z,x,v,v^z,z];}
 else {let x=w[1],z=w[2];expected=[x,x,0n,z,x^z,x,0n,z,z];}
 if(a.some((f,i)=>f!==expected[i])||w.reduce((s,x)=>s^x,0n)!==0n)throw Error("local formulas");}
 if(ell.some(x=>!x)||new Set(ell).size!==ell.length||rank(ell)!==t+1||rank([...ell,...privateAxes])!==d)throw Error("active/private ranks");
 let hist={};for(let k of H.values())hist[k]=(hist[k]||0)+1;
 let expectedHeavy=no?new Set([0n]):new Set(G.inter.flatMap(([a,b],i)=>a===b?[ell[i]]:[]));if(S.size!==expectedHeavy.size||[...S].some(x=>!expectedHeavy.has(x))||stab.length!==1||yes===no||no&&!contradiction)throw Error("blind decoder");
 let want=new Map;for(let f of F)want.set(f,(want.get(f)||0)+1);if(no){if(want.get(0n)!==2*t||[...want].some(([f,k])=>f!==0n&&k>5))throw Error("NO multiplicity");}else if(JSON.stringify(hist)!==JSON.stringify({1:2*t,2:4*t,5:t}))throw Error("YES histogram");
 // Synthetic e=1 frequency stress: every base fiber has L=64 with 30/34 split (opposite split alternates by actual ID).
 let ext=new Map,L=64,E=1n<<BigInt(d),aliasLower=new Map;for(let j=0;j<F.length;j++){let f=F[j],a=j%2?30:34,b=L-a;ext.set(f,(ext.get(f)||0)+a);ext.set(f^E,(ext.get(f^E)||0)+b);let Z=aliasLower.get(f)||[0,0];Z[0]+=a;Z[1]+=b;aliasLower.set(f,Z);}
 let SH=heavy(ext),SS=stabilizer(SH),EL=[...expectedHeavy].flatMap(f=>[f,f^E]);if(SH.size!==EL.length||EL.some(f=>!SH.has(f))||SS.length!==2||!SS.includes(E))throw Error("synthetic heavy");
 let lower=[...aliasLower.values()].reduce((s,[a,b])=>s+Math.min(a,b),0);if(lower<30*F.length||3*lower<=L*F.length)throw Error("synthetic wrong weight");
 return {m,no,N:G.rows.length,d,activeRank:rank(ell),distinctActive:ell.length,privateAxes:privateAxes.length,hist,heavy: S.size,heavyWeight:weight,exactYES:yes,UPContradiction:contradiction,UPRounds:rounds,cutChecks:G.cutChecks,synthetic:{L,heavy:SH.size,stabilizer:SS.length,wrongAliasWeightLower:lower,total:L*F.length}};
}
console.log(JSON.stringify({yes:verify(3,false),no:verify(4,true)},null,2));
