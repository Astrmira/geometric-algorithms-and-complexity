
function run(){
const mod=x=>((x%3)+3)%3,assert=(p,m)=>{if(!p)throw Error(m)};
function incidence(rows,N){
 let own=Array.from({length:N},()=>[]);
 rows.forEach((row,r)=>{assert(row.length===3&&new Set(row).size===3,"proper");row.forEach((v,j)=>own[v].push([r,j]))});
 assert(rows.length===N&&own.every(x=>x.length===3),"cubic");return own
}
function decode(rows,t,N){
 let own=incidence(rows,N),k=Array(N).fill(0);
 for(let r=0;r<N;r++)k[rows[r][t[r]]]++;
 let mixed=k.filter(x=>x===1||x===2).length,n1=k.filter(x=>x===1).length,n2=k.filter(x=>x===2).length;
 let C=0,S=0;for(let O of own)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 let [r,a]=O[i],[s,b]=O[j],u=mod(t[r]-a),v=mod(t[s]-b);
 if((u===0)!==(v===0))C++;if(mod(u+v)===0)S++;if(mod(u-v)===0)S++;
 }
 assert(C===2*mixed&&3*C===8*N-2*S,"paired identity");
 let x=k.map(q=>q>=2?1:0),W=x.reduce((s,v)=>s+v,0),e=Math.max(0,W-N/3);assert(Number.isInteger(e),"integer trim");
 for(let i=0;i<N&&e;i++)if(k[i]===2&&x[i]){x[i]=0;e--}assert(e===0,"trim available");
 let D=rows.reduce((s,row)=>s+(row.reduce((a,v)=>a+x[v],0)%2===0),0);
 let H=0;for(let r=0;r<N;r++)for(let j=0;j<3;j++)if(x[rows[r][j]]!==(t[r]===j?1:0))H++;
 assert(3*D<=2*C&&D<=H&&H<=mixed+Math.max(0,(n2-n1)/3),"legal bound");
 assert(x.reduce((s,v)=>s+v,0)<=N/3,"legal");
 if(C===0)assert(D===0&&rows.every(row=>row.reduce((s,v)=>s+x[v],0)===1),"consensus exact");
 return {C,S,D,H,x}
}
const latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+mod(i+j)]);
const cyclic=Array.from({length:6},(_,i)=>[i,(i+1)%6,(i+3)%6]);
let discrete=[];
for(const rows of [cyclic,latin]){
 let N=rows.length,assignments=3**N,exact=0,maxS=0,maxRatio=[0,1],nonzero=0;
 for(let z=0;z<assignments;z++){let v=z,t=[];for(let r=0;r<N;r++){t.push(v%3);v=Math.floor(v/3)}let a=decode(rows,t,N);if(a.C===0)exact++;else{nonzero++;if(a.D*maxRatio[1]>maxRatio[0]*a.C)maxRatio=[a.D,a.C]}maxS=Math.max(maxS,a.S)}
 let affine=0,consensus=0;
 for(let z=0;z<assignments;z++){let v=z,y=[];for(let i=0;i<N;i++){y.push(v%3);v=Math.floor(v/3)}if(rows.some(row=>mod(row.reduce((s,i)=>s+y[i],0))!==1))continue;affine++;
 let t=[];for(let row of rows){let a=y[row[0]],b=y[row[1]],c=y[row[2]],l=[mod(b-c),mod(c-a),mod(a-b)];assert(l.filter(x=>x===0).length===1,"GF3 onehot");assert(mod(l[1]-l[0])===2&&mod(l[2]-l[0])===1,"cyclic offsets");t.push(l.indexOf(0))}
 let q=decode(rows,t,N);if(q.C===0){consensus++;let sh=mod(y[0]-q.x[0]);assert(y.every((v,i)=>mod(v-q.x[i])===sh),"global shift")}
 }
 discrete.push({N,assignments,exactConsensus:exact,maxS,maxObservedDoverC:maxRatio,affineSolutions:affine,affineConsensus:consensus})
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]===b[0]*a[1]?0:a[0]*b[1]>b[0]*a[1]?1:-1,abs=a=>a[0]<0n?neg(a):a,str=a=>a[0]+"/"+a[1],sq=a=>mul(a,a),sum=a=>a.reduce(add,R(0)),T=a=>sub(mul(R(4),mul(sq(a),a)),mul(R(3),a));
let triples=[],seen=new Set;
for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)if(u||v){
 let d=[R(u),R(v),R(-u-v)],p=[R(1),R(-1,2),R(-1,2)],t=div(mul(R(-2),sum(p.map((x,i)=>mul(x,d[i])))),sum(d.map(sq))),a=p.map((x,i)=>add(x,mul(t,d[i])));
 let key=a.map(str).join(",");if(seen.has(key))continue;seen.add(key);
 assert(cmp(sum(a),R(0))===0&&cmp(sum(a.map(sq)),R(3,2))===0,"rational circle");
 assert(a.every(x=>cmp(abs(x),R(1))<=0&&cmp(T(x),T(a[0]))===0),"cubic invariant");triples.push(a)
}
let lo=R(-1),hi=R(1),half=R(1,2);
function choose(row,t){if(cmp(T(row[0]),t)>=0){let ix=row.map((x,j)=>cmp(x,half)>0?j:-1).filter(j=>j>=0);assert(ix.length===1,"positive gate margin");return ix[0]}
 let ix=row.map((x,j)=>cmp(x,neg(half))<0?j:-1).filter(j=>j>=0);assert(ix.length===1,"negative gate margin");return ix[0]
}
function cuts(list){let a=[lo,hi,...list.filter(x=>cmp(x,lo)>0&&cmp(x,hi)<0)].sort(cmp);return a.filter((x,i)=>i===0||cmp(x,a[i-1])!==0)}
function mid(a,b){return div(add(a,b),R(2))}
let pairChecks=0,maxPairRatio=R(0);
for(let A of triples)for(let B of triples){let c=cuts([T(A[0]),T(B[0])]);for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 let p=R(0);for(let k=1;k<c.length;k++){let t=mid(c[k-1],c[k]);if((choose(A,t)===i)!==(choose(B,t)===j))p=add(p,div(sub(c[k],c[k-1]),R(2)))}
 let diff=abs(sub(A[i],B[j]));assert(cmp(p,mul(R(9,2),diff))<=0,"pair modulus");if(diff[0]){let ratio=div(p,diff);if(cmp(ratio,maxPairRatio)>0)maxPairRatio=ratio}else assert(!p[0],"zero discrepancy");pairChecks++
}}
const own=incidence(latin,9);
let circleControls=0,thresholdCells=0,zeroEnergyControls=0,maxC=0,minC=1e9;
function circRun(Rows){
 let E2=R(0);for(let O of own)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let [r,a]=O[i],[s,b]=O[j];E2=add(E2,sq(sub(Rows[r][a],Rows[s][b])))}
 let c=cuts(Rows.map(row=>T(row[0]))),best=null,meanC=R(0);
 for(let i=1;i<c.length;i++){let t=mid(c[i-1],c[i]),a=decode(latin,Rows.map(row=>choose(row,t)),9);thresholdCells++;meanC=add(meanC,mul(R(a.C),div(sub(c[i],c[i-1]),R(2))));if(best===null||a.C<best.C)best=a}
 assert(cmp(sq(meanC),mul(R(81*27,4),E2))<=0,"mean CS");
 assert(cmp(R(best.C*best.C),mul(R(81*27,4),E2))<=0,"best C bound");
 assert(cmp(R(best.D*best.D),mul(R(9*27),E2))<=0,"best D bound");
 if(E2[0]===0n){assert(best.D===0&&best.C===0,"zero exact");zeroEnergyControls++}
 circleControls++;maxC=Math.max(maxC,best.C);minC=Math.min(minC,best.C)
}
for(let seed=0;seed<128;seed++)circRun(Array.from({length:9},(_,r)=>triples[(seed*7+r*11+r*r*seed)%triples.length]));
for(let a of triples)circRun(Array.from({length:9},()=>a));
return {status:"PASS",scope:"fixed abstract proper cubic controls; no raw data",discrete,rationalTriples:triples.length,pairChecks,maxPairProbabilityOverDifference:str(maxPairRatio),circleControls,thresholdCells,zeroEnergyControls,minC,maxC}
}

console.log(JSON.stringify(run(),null,2));
