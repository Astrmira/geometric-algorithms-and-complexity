
function main(){
const assert=(c,m)=>{if(!c)throw Error(m)};
let N=[],nr=[],free=0;
const bit=()=>1n<<BigInt(free++),add=n=>{let i=N.length;N.push(n);return i},row=(...r)=>nr.push(r);
// Predeclared single neutralized proper positive row with three independently free old-label normals.
let old=[add(bit()),add(bit()),add(bit())];
function force(f){
 let a=[],b=[];for(let i=0;i<3;i++){let x=add(bit()),y=add(N[x]^N[f]);a.push(x);b.push(y);row(f,x,y);}
 let e=add(N[a[0]]^N[a[1]]),g=add(N[b[1]]^N[a[2]]),h=add(N[e]^N[g]);row(a[0],a[1],e);row(b[1],a[2],g);row(e,g,h);
}
let t=[add(bit()),add(bit())];t.push(add(N[t[0]]^N[t[1]]));row(...t);
for(let i=0;i<3;i++){let f=add(bit()),a=add(N[old[i]]^N[f]),g=add(N[old[i]]^N[t[i]]^N[f]);row(old[i],a,f);row(t[i],a,g);force(f);force(g);}
let R=nr.length,V=N.length,logicalFree=free;
assert(R===43&&V===69,"neutral counts");assert(new Set(N).size===V&&N.every(n=>n!==0n),"logical normals");
let deg=Array(V).fill(0);for(let r of nr){for(let v of r)deg[v]++;assert((N[r[0]]^N[r[1]]^N[r[2]])===0n,"logical XOR");}
let PN=[],clone=[],at=[],pay=[],eq=[],actualClouds=[];
const mat=n=>{let j=PN.length;PN.push(n);return j};
const key=v=>v.slice().sort((a,b)=>a-b).join(",");
for(let v=0;v<V;v++){let c=[];for(let i=0;i<9*deg[v];i++)c.push(mat(N[v]));clone.push(c);at.push(0);}
for(let r of nr)for(let c=0;c<9;c++)pay.push(r.map(v=>clone[v][at[v]++]));
for(let v=0;v<V;v++){
  let C=clone[v],sides=C.length/3;
  let localPairs=new Set();for(let j=0;j<sides;j++)for(let z=0;z<3;z++)localPairs.add(j+":"+((j+z)%sides));
  assert(localPairs.size===C.length,"simple cloud incidence");
  for(let side=0;side<2;side++)for(let j=0;j<sides;j++){
    let ids=side===0?[0,1,2].map(z=>C[3*j+z]):[0,1,2].map(z=>C[3*((j-z+sides)%sides)+z]);
    let a=mat(bit()),b=mat(PN[a]^N[v]);actualClouds.push({v,a,b,ids});for(let x of ids)eq.push([x,a,b]);
  }
}
let rows=[...eq,...pay], M=PN.length;
assert(M===63*R&&rows.length===M,"physical square");assert(new Set(rows.map(key)).size===M&&rows.every(r=>new Set(r).size===3),"proper distinct");
let inc=Array.from({length:M},()=>[]);
rows.forEach((r,j)=>{assert((PN[r[0]]^PN[r[1]]^PN[r[2]])===0n,"physical XOR");r.forEach(v=>inc[v].push(j))});assert(inc.every(x=>x.length===3),"cubic");
let seen=new Uint8Array(M),q=[0];seen[0]=1;for(let i=0;i<q.length;i++)for(let r of inc[q[i]])for(let v of rows[r])if(!seen[v]){seen[v]=1;q.push(v);}assert(q.length===M,"connected");
const piv=new Map();function xor(a,b){let c=[],i=0,j=0;while(i<a.length||j<b.length){if(j===b.length||(i<a.length&&a[i]>b[j]))c.push(a[i++]);else if(i===a.length||b[j]>a[i])c.push(b[j++]);else{i++;j++;}}return c;}
for(let r0 of rows){let r=r0.slice().sort((a,b)=>b-a);while(r.length&&piv.has(r[0]))r=xor(r,piv.get(r[0]));if(r.length)piv.set(r[0],r);}
assert(M-piv.size===free,"exact physical GF2 rank");
let idx=new Map(),freq=[],cid=[];
for(let n of PN){if(!idx.has(n)){idx.set(n,idx.size);freq.push(0);}let i=idx.get(n);freq[i]++;cid.push(i);}
let Lmin=Math.min(...freq);assert(Lmin===1,"base L");
let low=i=>freq[cid[i]]===Lmin,high=i=>freq[cid[i]]>=9*Lmin;
assert(PN.every((n,i)=>low(i)||high(i)),"low/high classes");
let cloudKey=Array(rows.length).fill(null),cloudRows=new Map(),payloadRows=new Map();
rows.forEach((r,j)=>{
 let l=r.filter(low),h=r.filter(high);
 if(h.length===3){let k=key(h.map(v=>cid[v]));payloadRows.set(k,(payloadRows.get(k)||0)+1);}
 else {assert(l.length===2&&h.length===1&&cid[l[0]]!==cid[l[1]],"actual shape");let k=key(l.map(v=>cid[v]));cloudKey[j]=k;if(!cloudRows.has(k))cloudRows.set(k,[]);cloudRows.get(k).push(j);}
});
assert(payloadRows.size===R&&[...payloadRows.values()].every(n=>n===9),"payload 9 scope frequency");
assert(cloudRows.size===actualClouds.length&&[...cloudRows.values()].every(v=>v.length===3),"cloud multiplicity");
let fibers=new Map(),fid=[],classKinds={};
for(let i=0;i<M;i++){
 let k;if(low(i)){k="l:"+cid[i]}else{let cs=inc[i].map(r=>cloudKey[r]).filter(x=>x!==null);assert(cs.length===2&&cs[0]!==cs[1],"high two clouds");k="h:"+cs.sort().join("|");}
 if(!fibers.has(k))fibers.set(k,[]);fibers.get(k).push(i);
}
assert(fibers.size===M&&[...fibers.values()].every(v=>v.length===1),"blind full material fiber dictionary");
let count=0;for(let group of fibers.values()){for(let v of group)fid[v]=count;count++;}
let rf=new Map();
for(let j=0;j<rows.length;j++){let k=key(rows[j].map(i=>fid[i]));if(!rf.has(k))rf.set(k,[]);rf.get(k).push(j);}
assert(rf.size===M&&[...rf.values()].every(v=>v.length===1),"blind full row fibers");
return {neutralRows:R,neutralLabels:V,logicalFree,physicalN:M,physicalRank:piv.size,physicalNullity:M-piv.size,symbolicFree:free,normalClasses:idx.size,highLogicalClasses:freq.filter(n=>n>=9).length,lowPrivateClasses:freq.filter(n=>n===1).length,actualClouds:actualClouds.length,cloudRows:rows.length-pay.length,payloadRows:pay.length,payloadScopes:payloadRows.size,decodedMaterialFibers:fibers.size,decodedRowFibers:rf.size,minLogicalDegree:Math.min(...deg),maxLogicalDegree:Math.max(...deg),allPhysicalRowXORChecks:rows.length,baseOnly:true};
}
text(main());
