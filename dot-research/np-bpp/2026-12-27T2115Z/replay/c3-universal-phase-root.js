// Fixed h=4 actual proper balanced exact-five source; exact physical rows,
// explicit majority sign-token SDR; baseline-tight functional upper majorizer DP.
const h=4,rows=[],own=[],X=i=>i,A=i=>h+i,B=i=>2*h+i,lit=(i,b=1)=>b*(i+1);
function add(row,o=null){rows.push(row);own.push(o);}
for(let i=0;i<h;i++){
 add([lit(X(i)),lit(X((i+1)%h),-1),lit(A(i))],i===0?lit(A(i)):lit(X(i)));
 add([lit(X(i),-1),lit(X((i+1)%h)),lit(B(i))],lit(X(i),-1));
}
add([lit(X(0)),lit(X(1)),lit(X(2))],lit(X(0)));
const n0=3*h,cnt=Array.from({length:n0},()=>[0,0]);
for(const r of rows)for(const a of r)cnt[Math.abs(a)-1][a>0?0:1]++;
let next=n0;const pads=[],oldPad=new Set();
for(let i=0;i<n0;i++)for(const s of [1,-1]){
 const want=s===1?3:2,got=cnt[i][s===1?0:1];
 for(let z=got;z<want;z++){
  const f=next++,g=next++,o=(i>=h&&i!==A(0)&&s===1&&!oldPad.has(i))?lit(i):null;
  if(o!==null)oldPad.add(i);
  const ri=rows.length;add([lit(i,s),lit(f,-1),lit(g,-1)],o);pads.push({ri,f,g});
 }
}
function assignTriple(vs){
 const [u,v,w]=vs,F=[[lit(u),lit(v),lit(w,-1)],[lit(u,-1),lit(v),lit(w)],[lit(u),lit(v,-1),lit(w,-1)],[lit(u,-1),lit(v,-1),lit(w)]];
 const used=new Set(own.filter(o=>o!==null)),neg=vs.map(i=>lit(i,-1)).filter(o=>!used.has(o));
 let chosen=null;
 function dfs(k,a,taken){
  if(k===4){if(neg.every(o=>taken.has(o))){chosen=a.slice();return true;}return false;}
  for(const o of F[k].slice().sort((x,y)=>Math.abs(x)-Math.abs(y)||x-y)){
   if(!used.has(o)&&!taken.has(o)){taken.add(o);a.push(o);if(dfs(k+1,a,taken))return true;a.pop();taken.delete(o);}
  }
  return false;
 }
 if(!dfs(0,[],new Set()))throw Error('filler matching');
 for(let i=0;i<4;i++)add(F[i],chosen[i]);
}
for(let k=0;k<pads.length;k+=3){
 const pp=pads.slice(k,k+3);
 for(let j=0;j<3;j++)if(own[pp[j].ri]===null)own[pp[j].ri]=lit(j===0?pp[j].f:pp[j].g,-1);
 assignTriple(pp.map(p=>p.f));assignTriple(pp.map(p=>p.g));
}
const n=next,degree=Array.from({length:n},()=>[0,0]),used=new Set(),keys=new Set(),owned=Array.from({length:n},()=>[]);
for(let r=0;r<rows.length;r++){
 const rr=rows[r],key=rr.slice().sort((a,b)=>a-b).join(',');
 if(new Set(rr.map(Math.abs)).size!==3||keys.has(key))throw Error('proper distinct');keys.add(key);
 for(const a of rr)degree[Math.abs(a)-1][a>0?0:1]++;
 const o=own[r];if(!rr.includes(o)||used.has(o))throw Error('owner');used.add(o);owned[Math.abs(o)-1].push(r);
}
for(let i=0;i<n;i++){
 const want=i<n0?[3,2]:[2,3];if(degree[i][0]!==want[0]||degree[i][1]!==want[1])throw Error('balance');
 if(!used.has(lit(i,i<n0?1:-1)))throw Error('majority');
}

const data={rows,own,n,owned,degree};
const verify=function verify(data){const {rows,own,n,owned,degree}=data;
let arcs=Array.from({length:n},()=>[]),tokens=new Set(),double=0;for(let i=0;i<rows.length;i++){const o=own[i],u=Math.abs(o)-1;if(tokens.has(o)||!rows[i].includes(o))throw Error("owner");tokens.add(o);for(const l of rows[i])if(l!==o)arcs[u].push(Math.abs(l)-1)}
const col=Array(n).fill(0);for(let i=0;i<n;i++){const ownCount=owned[i].length;if(ownCount===2)double++;if(arcs[i].length!==2*ownCount)throw Error("out");const maj=degree[i][0]===3?i+1:-(i+1);if(!tokens.has(maj)||degree[i][0]+degree[i][1]!==5)throw Error("majority");for(const j of arcs[i])col[j]++}
for(let i=0;i<n;i++){if(col[i]!==5-owned[i].length)throw Error("in");if(owned[i].length===2&&(col[i]!==3||arcs[i].length!==4))throw Error("double");if(owned[i].length===1&&(col[i]!==4||arcs[i].length!==2))throw Error("single")}
let C=arcs.map(a=>a.length/4),W=owned.map(a=>a.length===2?.75:1);let coeff=Array(n).fill(0);for(let i=0;i<n;i++)for(const j of arcs[i])coeff[j]+=W[i]*C[i]/4;if(Math.max(...coeff)>.75)throw Error("contraction");
let survival=Array(n).fill(1),max=[];for(let l=1;l<=32;l++){survival=arcs.map(a=>a.reduce((s,j)=>s+survival[j]/4,0));if([2,4,8,16,32].includes(l))max.push([l,Math.max(...survival)])}
const D=w=>rows.filter(r=>!r.some(l=>l>0?w[l-1]:!w[-l-1])).length,zero=Array(n).fill(0),before=D(zero);let min=before;for(let i=0;i<n;i++){let w=zero.slice();w[i]=1;min=Math.min(min,D(w))}let yes=zero.slice();[0,1,2,3,4].forEach(i=>yes[i]=1);
if(before!==1||min!==1||D(yes)!==0)throw Error("physical control");
return {n,m:rows.length,double,single:n-double,maxTwoStepNormSqCoefficient:Math.max(...coeff),actualSurvivalInfinity:max,baseline:before,minimumSingleFlip:min,comparatorDefect:D(yes),physicalRowChecks:(n+2)*rows.length,scope:"actual finite h4 source majority token chart; demonstrates universal local contraction proof premise, not generic tail"}
};
console.log(JSON.stringify(verify(data)));

