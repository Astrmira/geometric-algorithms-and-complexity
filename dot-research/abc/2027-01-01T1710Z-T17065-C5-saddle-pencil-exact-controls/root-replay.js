function exactPencilCensus(input,boxed=false,makeWitness=true){
 let P=input.map(p=>p.map(BigInt)),n=P.length;
 // [x,y,d,q] integer features; F=q+t*d+u*x+v*y+w
 let X=P.map(p=>p[0]),Y=P.map(p=>p[1]),D=P.map(p=>p[2]),Q=P.map(p=>p[3]),Z=Array.from({length:n},(_,i)=>1<<i),hit=new Map(),zeros=0,singular=0,vertices=0,interior=0,boundary=0,negCounts={};
 const det=(a,b,c,d,e,f,g,h,i)=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
 function mark(contact,den,t,u,v,w,endpoint=null){
  if(den<0n){den=-den;t=-t;u=-u;v=-v;w=-w}
  let mask=0,c=0,zmask=0,F=[];for(let i of contact)zmask|=Z[i];
  for(let i=0;i<n;i++){let f=den*Q[i]+t*D[i]+u*X[i]+v*Y[i]+w;F.push(f);if(zmask&Z[i]){if(f)throw Error("contact residual");}else{if(!f){zeros++;return}if(f<0n){mask|=Z[i];c++}}}
  if(c>3||c+contact.length<3)return;
  negCounts[c]=(negCounts[c]||0)+1;
  for(let bits=0;bits<(1<<contact.length);bits++){let M=mask,cc=c;for(let i=0;i<contact.length;i++)if(bits>>i&1){M|=Z[contact[i]];cc++;}if(cc!==3||hit.has(M))continue;hit.set(M,{contact:[...contact],den,t,u,v,w,endpoint,F});}
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 let a=D[j]-D[i],b=X[j]-X[i],c=Y[j]-Y[i],q=Q[i]-Q[j],d=D[k]-D[i],e=X[k]-X[i],f=Y[k]-Y[i],s=Q[i]-Q[k],den=b*f-c*e;
 if(boxed){if(!den)singular++;else for(let r of [0n,1n]){let Q0=q-r*a,S=s-r*d,u=Q0*f-c*S,v=b*S-Q0*e,w=-den*Q[i]-r*den*D[i]-u*X[i]-v*Y[i];mark([i,j,k],den,r*den,u,v,w,Number(r));vertices++;boundary++;}}
 for(let l=k+1;l<n;l++){let g=D[l]-D[i],h=X[l]-X[i],m=Y[l]-Y[i],t=Q[i]-Q[l],dd=det(a,b,c,d,e,f,g,h,m);if(!dd){singular++;continue}let rr=det(q,b,c,s,e,f,t,h,m);if(boxed&&(dd>0n?(rr<=0n||rr>=dd):(rr>=0n||rr<=dd)))continue;
 let u=det(a,q,c,d,s,f,g,t,m),v=det(a,b,q,d,e,s,g,h,t),w=-dd*Q[i]-rr*D[i]-u*X[i]-v*Y[i];mark([i,j,k,l],dd,rr,u,v,w);vertices++;interior++;
 }}
 if(zeros||singular)throw Error("nongeneric controls "+zeros+" "+singular);
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0n)),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>a[0]<0n?neg(a):a;
 function solve(A,b){let M=A.map((r,i)=>[...r,b[i]].map(x=>rat(x))),m=b.length;for(let k=0;k<m;k++){let j=k;while(j<m&&!M[j][k][0])j++;if(j===m)throw Error("solve singular");[M[k],M[j]]=[M[j],M[k]];let p=M[k][k];M[k]=M[k].map(x=>div(x,p));for(let j=0;j<m;j++)if(j!==k){let z=M[j][k];M[j]=M[j].map((x,l)=>sub(x,mul(z,M[k][l])));}}return M.map(r=>r[m]);}
 let rows=[],checks=0,minMargin=null;
 for(let [mask,B] of [...hit.entries()].sort((a,b)=>a[0]-b[0])){
  let labs=Z.map((z,i)=>mask&z?i:-1).filter(i=>i>=0);
  if(!makeWitness){rows.push(labs);continue;}
  let A=B.contact.map(i=>[D[i],X[i],Y[i],1n]),b=B.contact.map(i=>mask&Z[i]?-1n:1n);
  if(B.endpoint!==null){A.push([1n,0n,0n,0n]);b.push(B.endpoint===0?1n:-1n);}
  let dir=solve(A,b),orig=[B.t,B.u,B.v,B.w].map(x=>rat(x,B.den)),step=rat(1n);
  for(let i=0;i<n;i++){let f=rat(B.F[i],B.den),dF=sum([D[i],X[i],Y[i],1n].map((x,j)=>mul(rat(x),dir[j])));if(f[0]&&dF[0]){let lim=div(abs(f),mul(rat(2n),abs(dF)));if(cmp(lim,step)<0)step=lim;}}
  if(boxed&&dir[0][0]){let bound=dir[0][0]>0n?sub(rat(1n),orig[0]):orig[0];if(bound[0]>0n){let lim=div(bound,mul(rat(2n),abs(dir[0])));if(cmp(lim,step)<0)step=lim;}}
  let C=orig.map((x,j)=>add(x,mul(step,dir[j])));if(boxed&&(C[0][0]<=0n||cmp(C[0],rat(1n))>=0))throw Error("strict aspect");
  for(let i=0;i<n;i++){let f=add(rat(Q[i]),sum([D[i],X[i],Y[i],1n].map((x,j)=>mul(rat(x),C[j]))));if(!f[0]||((f[0]<0n)!==Boolean(mask&Z[i])))throw Error("strict witness");if(minMargin===null||cmp(abs(f),minMargin)<0)minMargin=abs(f);checks++}
  rows.push({labels:labs,C:C.map(str),contact:B.contact,endpoint:B.endpoint,step:str(step)});
 }
 let holes=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)for(let m=l+1;m<n;m++){if(!hit.has(Z[i]|Z[j]|Z[k])&&!hit.has(Z[i]|Z[j]|Z[l])&&!hit.has(Z[i]|Z[j]|Z[m])&&!hit.has(Z[i]|Z[k]|Z[l])&&!hit.has(Z[i]|Z[k]|Z[m])&&!hit.has(Z[i]|Z[l]|Z[m])&&!hit.has(Z[j]|Z[k]|Z[l])&&!hit.has(Z[j]|Z[k]|Z[m])&&!hit.has(Z[j]|Z[l]|Z[m])&&!hit.has(Z[k]|Z[l]|Z[m]))holes.push([i,j,k,l,m])}
 return{n,triples:rows.length,holes:holes.length,rows,holesList:holes,checks,vertices,interior,boundary,singular,zeros,negCounts,minMargin:minMargin?str(minMargin):null};
}
function physicalReplay(P,rows){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{let t=String(s).split("/");return rat(t[0],t[1]||1)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),half=rat(-1,2),stock=P.map(p=>p.map(parse)),balls=[];let checks=0;
 for(let row of rows){let [t,u,v,w]=row.C.map(parse),center=[u,v,t].map(x=>mul(half,x)),R2=sub(sum(center.map(sq)),w);if(R2[0]<=0n)throw Error("nonpositive radius");for(let i=0;i<P.length;i++){let pow=sub(sum(stock[i].map((x,j)=>sq(sub(x,center[j])))),R2);if(!pow[0]||((pow[0]<0n)!==row.labels.includes(i)))throw Error("actual ball incidence");checks++;}balls.push({labels:row.labels,center:center.map(str),radiusSquared:str(R2)});}
 return{checks,balls};
}
const fs=require('fs'),crypto=require('crypto'),a=JSON.parse(fs.readFileSync('input.json')),e=JSON.parse(fs.readFileSync('result.json')),hash=x=>{let v=JSON.stringify(x);return {sha256:crypto.createHash('sha256').update(v).digest('hex'),bytes:Buffer.byteLength(v)}};let r={};for(let k of ['axis','axisPhysical','saddle']){const z=exactPencilCensus(a[k].I,k==='axis',true),ex=e[k];r[k]=z;for(let j of ['n','triples','holes','checks','interior','boundary','zeros','singular','holesList'])if(j in ex&&JSON.stringify(z[j])!==JSON.stringify(ex[j]))throw Error(k+' '+j);if(k==='axis'){if(JSON.stringify(hash(z.rows))!==JSON.stringify(ex.rowsSHA))throw Error('axis hash')}else {let p=physicalReplay(a[k].P,z.rows);if(p.checks!==ex.physicalChecks||JSON.stringify(hash(p.balls))!==JSON.stringify(ex.spheresSHA))throw Error(k+' physical hash')}}let set=new Set(r.axisPhysical.rows.map(z=>z.labels.join(',')));if(r.axis.rows.filter(z=>set.has(z.labels.join(','))).length!==e.subsetsPreserved)throw Error('transfer');console.log('PASS',Object.entries(r).map(([k,z])=>[k,z.triples,z.holes,z.checks]));
