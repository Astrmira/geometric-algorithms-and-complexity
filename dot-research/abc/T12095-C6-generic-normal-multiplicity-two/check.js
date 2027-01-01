"use strict";
const A=(b,s)=>{if(!b)throw Error(s||"assert")};function det(M){let a=M.map(r=>r.slice()),n=a.length,last=1n,sg=1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];sg=-sg;}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let z=a[j][k]*p-a[j][i]*a[i][k];A(z%last===0n,"Bareiss");a[j][k]=z/last;}for(let j=i+1;j<n;j++)a[j][i]=0n;last=p;}return sg*a[n-1][n-1];}
const inter=(a,b)=>a.filter(v=>b.includes(v)),key=a=>a.slice().sort((a,b)=>a-b).join(","),poly=r=>r.reduce((p,x)=>{let q=Array(p.length+1).fill(0n);for(let i=0;i<p.length;i++){q[i]-=p[i]*x;q[i+1]+=p[i];}return q;},[1n]);
let out={membershipPatterns:0,eligibleTriplePatterns:0,withCommonRoot:0,noCommonRoot:0,sharedPairCase:0,uniqueSeedCase:0,otherSharedCase:0,otherDisjointCase:0,residualDistinct:0,residualDisjoint:0,detNonzero:0,examples:[]};
const Q0=[41n,23n,-23n,-41n]; // scaled radial supporting quartic at t_i=1 divided by t−1, r1=3/5,r2=4/5
function check(m){out.membershipPatterns++;let E=[[],[],[]],id=0;for(let b=1;b<8;b++)for(let j=0;j<m[b-1];j++){for(let k=0;k<3;k++)if(b>>k&1)E[k].push(id);id++;}
if(E.some(e=>e.length!==3)||new Set(E.map(key)).size!==3)return;let all=inter(inter(E[0],E[1]),E[2]);if(all.length>=2)return;out.eligibleTriplePatterns++;let S;
if(all.length){S=[all[0]];out.withCommonRoot++;}else{out.noCommonRoot++;
let hit=null;for(let i=0;i<3&&!hit;i++)for(let j=i+1;j<3;j++){let I=inter(E[i],E[j]);if(I.length===2){hit=[i,j,I[0]];break;}}
if(hit){let[i,j,a]=hit,k=3-i-j,b=E[k].find(v=>!E[i].includes(v)&&!E[j].includes(v));A(b!==undefined,"third unique label");S=[a,b];out.sharedPairCase++;}
else{let i=E.findIndex((e,i)=>e.some(v=>E.every((f,j)=>j===i||!f.includes(v))));A(i>=0,"odd incidence singleton");let a=E[i].find(v=>E.every((f,j)=>j===i||!f.includes(v))),[j,k]=[0,1,2].filter(v=>v!==i),I=inter(E[j],E[k]);if(I.length){A(!E[i].includes(I[0]),"no common");S=[a,I[0]];out.otherSharedCase++;}else{let b=E[j].find(v=>!E[i].includes(v)),c=E[k].find(v=>!E[i].includes(v));A(b!==undefined&&c!==undefined,"distinct triples");S=[a,b,c];out.otherDisjointCase++;}out.uniqueSeedCase++;}}
A(E.every(e=>inter(e,S).length===1),"exact one");let R=E.map(e=>e.filter(v=>!S.includes(v)));A(R.every(e=>e.length===2)&&new Set(R.map(key)).size===3&&!inter(inter(R[0],R[1]),R[2]).length,"residual distinct no common");out.residualDistinct++;
let val=new Map(S.map(v=>[v,2n]));if(!inter(R[0],R[1]).length&&!inter(R[0],R[2]).length&&!inter(R[1],R[2]).length){out.residualDisjoint++;[[3n,4n],[3n,5n],[4n,5n]].forEach((r,i)=>R[i].forEach((v,j)=>val.set(v,r[j])));}else{let k=3n;for(let r of R)for(let v of r)if(!val.has(v))val.set(v,k++);}
let Q=E.map(e=>poly(e.map(v=>val.get(v)))),D=det(Q.concat([Q0]));A(D!==0n,"explicit nonzero determinant witness");out.detNonzero++;if(out.examples.length<6)out.examples.push({E,S,R,values:[...val].map(([k,v])=>[k,String(v)]),det:String(D)});
}
function rec(m){if(m.length===7){check(m);return;}for(let i=0;i<=3;i++)rec(m.concat(i));}rec([]);
console.log(JSON.stringify(out,null,2));
