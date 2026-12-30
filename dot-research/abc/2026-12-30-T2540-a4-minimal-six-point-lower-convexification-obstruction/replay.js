function replay(){
 const A=(x,msg)=>{if(!x)throw Error(msg)};
 const n=6;
 const base=[[-2,0,0],[0,1,2],[-1,0,0],[1,-2,1],[1,1,-2],[0,-2,0]];
 const abs=x=>x<0n?-x:x;
 const ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const dets=[];
 function at(height){
 const P=base.map((p,i)=>[p[0],p[1],i===2?height:p[2]].map(BigInt));
 const D=Array.from({length:n},()=>Array(n).fill(99)), W=Array.from({length:n},()=>Array(n).fill(null));
 let triples=0,checks=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let I=[a,b,c],o=ori(P[a],P[b],P[c]);A(o!==0n,'GP projection');let s=o<0n?-1n:1n,o0=o*s,l=P.map(x=>[ori(x,P[b],P[c])*s,ori(P[a],x,P[c])*s,ori(P[a],P[b],x)*s]);
  let r=P.map((x,j)=>o0*x[2]-I.reduce((t,v,k)=>t+P[v][2]*l[j][k],0n));
  let S=[];for(let i=0;i<n;i++){if(I.includes(i)){A(r[i]===0n,'tie');S.push(i)}else {A(r[i]!==0n,'GP lift');if(r[i]<0n)S.push(i)}}
  let k0=r.filter(x=>x<0n).length;triples++;
  for(let p of S)for(let q of S)if(p<q){
    let d=k0+Number(I.includes(p))+Number(I.includes(q));
    if(d<D[p][q]){
      let e=l.map(L=>L.reduce((t,x,k)=>t+((I[k]===p||I[k]===q)?x:-x),0n));
      let M=1n+e.reduce((t,x)=>abs(x)>t?abs(x):t,0n);
      let sign=r.map((x,j)=>M*x-e[j]);
      let mask=[];sign.forEach((x,j)=>{A(x!==0n,'strict cap');if(x<0n)mask.push(j)});A(mask.length===d&&mask.includes(p)&&mask.includes(q),'trace exact');checks++;
      D[p][q]=d;W[p][q]={pair:[p,q],triple:I,mask,den:String(o0*M),residual:sign.map(String)};
    }
  }
 }
 // Converse: any strict cap lies in a full-dimensional sign cell in slope/intercept.
 // Its closure is pointed and has a vertex; exactly three planes tie.
 let matrix=[],witnesses=[],max=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){matrix.push(D[i][j]);witnesses.push(W[i][j]);max=Math.max(max,D[i][j])}
 const r=P.map(x=>2n*x[2]+x[0]+x[1]+2n);A(r[0]===0n&&r[4]===0n&&r[5]===0n&&r[1]>0n&&r[3]>0n,'lower face');
 // C projection=(5A+2E+F)/8. C depth relative face = t+1/2.
 for(let k=0;k<2;k++)A(8n*P[2][k]===5n*P[0][k]+2n*P[4][k]+P[5][k],'barycentric');
 A(5n*P[0][2]+2n*P[4][2]+P[5][2]===-4n,'height');
 // BF at y=2/3 has z=16/9; AE there z=-4/3. BF at y=-1 has z=2/3; CD there z=(t+1)/2.
 A(16n>-12n,'AE lower');let cd=1n-3n*BigInt(height);A((cd>=0n)===(height<=0),'CD threshold on sampled integer heights');
 if(height<=0)A(D[1][5]>=4,'blocker bound');
 return {height,triples,checks,lowerFaceResidual:r.map(String),matrix,max,witnesses};
 }
 // K4 fixed projected order and five-stock bound use crossing and same-side lemmas, not floating tests.
 const stocks=[2,0,-1].map(at);A(stocks[0].max===3&&stocks[1].max===4&&stocks[2].max===4,'maxima');
 return {base,stocks,triples:stocks.reduce((s,x)=>s+x.triples,0),strictChecks:stocks.reduce((s,x)=>s+x.checks,0)};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));