const fs=require('fs'); const INPUT=JSON.parse(fs.readFileSync(process.argv[2]||'seed.json','utf8'));const EXPECT=JSON.parse(fs.readFileSync(process.argv[3]||'cert.json','utf8'));const text=x=>console.log(JSON.stringify(x));const notify=text;

const P=INPUT.P.map(p=>p.map(BigInt)),n=16,ALL=(1<<n)-1;
function comb(n,k){let z=[];function rec(i,a){if(a.length===k){z.push(a);return}for(let j=i;j<=n-k+a.length;j++)rec(j+1,[...a,j])}rec(0,[]);return z}
const mask=a=>a.reduce((m,j)=>m|1<<j,0),T=comb(n,3),F=comb(n,5),J4=comb(n,4),J3=T,TM=T.map(mask),FM=F.map(mask),M4=J4.map(mask);
const adj=TM.map(t=>FM.map((q,j)=>(q&t)===t?j:-1).filter(x=>x>=0)),id4=new Int32Array(1<<n),id3=new Int32Array(1<<n);id4.fill(-1);id3.fill(-1);M4.forEach((m,i)=>id4[m]=i);TM.forEach((m,i)=>id3[m]=i);
function det(A){A=A.map(r=>r.slice());let d=1n,s=1n,n=A.length;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let a=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)A[j][k]=(A[j][k]*a-A[j][i]*A[i][k])/d;d=a}return s*A[n-1][n-1]}
const by4=[...Array(n).keys()].map(i=>J4.map((J,j)=>J.includes(i)?[j,1<<J.indexOf(i)]:null).filter(Boolean)),by5=[...Array(n).keys()].map(i=>F.map((J,j)=>J.includes(i)?[j,1<<J.indexOf(i)]:null).filter(Boolean));
const sub=F.map((J,i)=>J.map(k=>id4[FM[i]^(1<<k)])),out=J4.map((J,i)=>ALL^M4[i]);
const pop=new Uint8Array(1<<n);for(let i=1;i<=ALL;i++)pop[i]=pop[i>>1]+(i&1);
const cache=J4.map(()=>new Map());const EMPTY=[];
function triples(j,b){let k=3-pop[b];if(k<0||k>4)return EMPTY;let c=cache[j],v=c.get(b);if(v)return v;v=[];let prop=M4[j],s=prop;while(true){if(pop[s]===k)v.push(id3[b|s]);if(!s)break;s=(s-1)&prop}c.set(b,v);return v;}
let globalBest=13,globalSigned=13,bestConfig=null,signedConfig=null,globalRecords=[];
function run(c,R,caseIndex){const sampleBank=new Map(EXPECT.samples[caseIndex].map(x=>[x[0],x.slice(1)]));let sampleHits=0;
 c=c.map(BigInt);R=BigInt(R);let L=[],U=[],H=[],D=[];
 for(let p of P){let q=p.map((x,i)=>x-c[i]),l=q.reduce((s,x)=>s+x*x,0n);if(!l)throw Error("pole at site");L.push(l);U.push(q.map(x=>2n*R*x));H.push(l-R*R);D.push(l+R*R)}
 let DU4=J4.map(J=>det(J.map(i=>[D[i],...U[i]]))),U3=J3.map(J=>det(J.map(i=>U[i])));
 let s4=J4.map((J,j)=>{let a=J.map((i,k)=>(k%2?-1n:1n)*U3[id3[M4[j]^(1<<i)]]),d=J.reduce((s,i,k)=>s+a[k]*D[i],0n),w=J.map((i,k)=>a[k]*H[i]),S=new Int8Array(16);
 for(let m=0;m<16;m++){let z=d-w.reduce((s,x,k)=>s+(m>>k&1?-x:x),0n);if(!z)throw Error("base zero "+j+":"+m);S[m]=z>0n?1:-1}return S});
 let s5=F.map((J,j)=>{let w=J.map((i,k)=>(k%2?-1n:1n)*DU4[sub[j][k]]*H[i]),S=new Int8Array(32);
 for(let m=0;m<32;m++){let z=w.reduce((s,x,k)=>s+(m>>k&1?-x:x),0n);if(!z)throw Error("lift zero "+j+":"+m);S[m]=z>0n?1:-1}return S});
 let base=new Uint16Array(J4.length),state4=new Uint8Array(J4.length),state5=new Uint8Array(F.length);
 // base collects old outside signs negative relative to appending its row.
 for(let k=0;k<F.length;k++)for(let j=0;j<5;j++){let sg=(4-j)%2?-s5[k][0]:s5[k][0];if(sg<0)base[sub[k][j]]|=1<<F[k][j]}
 const oldBase=base.slice(),oldS4=new Int8Array(J4.length),dirty=new Uint8Array(J4.length),dirtyList=[];
 for(let j=0;j<J4.length;j++)oldS4[j]=s4[j][0];
 let tc=new Int16Array(TM.length),sc=new Int16Array(TM.length);
 function alter(j,b,s,k){let bp=out[j]^b;for(let t of triples(j,b))sc[t]+=k;for(let t of triples(j,bp))sc[t]+=k;for(let t of triples(j,s>0?b:bp))tc[t]+=k}
 for(let j=0;j<J4.length;j++)alter(j,base[j],s4[j][0],1);
 function init(C){let f=new Uint8Array(FM.length),active=new Uint8Array(TM.length),h=FM.length,t=0;for(let i=0;i<C.length;i++)if(C[i]>0){active[i]=1;t++;for(let q of adj[i]){if(!f[q])h--;f[q]++}}return {f,active,h,t}}
 let ordinary=init(tc),signed=init(sc);
 if(ordinary.h!==13||ordinary.t!==207||signed.h!==13||signed.t!==207)throw Error("wrong original "+JSON.stringify([ordinary.h,ordinary.t,signed.h,signed.t]));
 function update(C,S){for(let i=0;i<C.length;i++){let on=C[i]>0;if(on===Boolean(S.active[i]))continue;S.active[i]=on?1:0;if(on){S.t++;for(let f of adj[i]){if(!S.f[f])S.h--;S.f[f]++}}else{S.t--;for(let f of adj[i]){S.f[f]--;if(!S.f[f])S.h++}}}}
 function touch(j){if(!dirty[j]){dirty[j]=1;dirtyList.push(j);oldBase[j]=base[j];oldS4[j]=s4[j][state4[j]]}}
 let best=ordinary.h,bs=signed.h,bm=0,bsm=0,bt=ordinary.t,bst=signed.t,last=0,his={},shis={};const config={center:c.map(String),R:String(R)};
 function record(m){if(sampleBank.has(m)){let x=sampleBank.get(m);if(JSON.stringify([ordinary.t,ordinary.h,signed.t,signed.h])!==JSON.stringify(x))throw Error("direct sample mismatch "+caseIndex+":"+m);sampleHits++;}his[ordinary.h]=(his[ordinary.h]||0)+1;shis[signed.h]=(shis[signed.h]||0)+1;if(ordinary.h<best){best=ordinary.h;bm=m;bt=ordinary.t}if(signed.h<bs){bs=signed.h;bsm=m;bst=signed.t}
 if(best<globalBest){globalBest=best;bestConfig={...config,mask:bm,triples:bt};globalRecords.push({ordinary:best,config:bestConfig});notify({ordinary:best,config:bestConfig})}
 if(bs<globalSigned){globalSigned=bs;signedConfig={...config,mask:bsm,triples:bst};globalRecords.push({signed:bs,config:signedConfig});notify({signed:bs,config:signedConfig})}}
 record(0);
 for(let i=1;i<1<<16;i++){let m=i^(i>>1),k=31-Math.clz32(m^last);last=m;
  for(let [j,bit] of by5[k]){let a=state5[j],z=a^bit;state5[j]=z;if(s5[j][a]===s5[j][z])continue;for(let q=0;q<5;q++){let j4=sub[j][q];touch(j4);base[j4]^=1<<F[j][q]}}
  for(let [j,bit] of by4[k]){let a=state4[j],z=a^bit;if(s4[j][a]!==s4[j][z])touch(j);state4[j]=z}
  for(let j of dirtyList){let a=oldBase[j],b=base[j],s=oldS4[j],t=s4[j][state4[j]];if(a!==b||s!==t){alter(j,a,s,-1);alter(j,b,t,1)}dirty[j]=0}
  dirtyList.length=0;update(tc,ordinary);update(sc,signed);record(m);
  if((i&8191)===8191)text({config,i:i+1,best,signed:bs,globalBest,globalSigned});
 }
 if(sampleHits!==sampleBank.size)throw Error("sample coverage");const E=EXPECT.result.results[caseIndex];if(best!==E.best||bm!==E.bm||bt!==E.bt||bs!==E.signed_best||bsm!==E.bsm||bst!==E.bst||JSON.stringify(his)!==JSON.stringify(E.hist)||JSON.stringify(shis)!==JSON.stringify(E.signed_hist))throw Error("histogram mismatch");return {...config,best,bm,bt,signed_best:bs,bsm,bst,hist:his,signed_hist:shis};
}

const ids=process.argv[4]===undefined?[0,1,2,3]:[Number(process.argv[4])];for(let i of ids){let E=EXPECT.result.results[i],v=run(E.center,E.R,i);text({case:i,verified:true,min:v.best,min_signed:v.signed_best,count_min:v.hist[13],signed_count_min:v.signed_hist[13]})}
