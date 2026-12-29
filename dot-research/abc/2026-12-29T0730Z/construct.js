
function cat(V){
 const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
 const comb=(n,k)=>{let out=[];function f(s,a){if(a.length===k){out.push(a);return};for(let i=s;i<n;i++)f(i+1,[...a,i])}f(0,[]);return out};
 const all=new Set(),abs=x=>x<0n?-x:x,pop=m=>m.toString(2).replaceAll("0","").length;let zero4=0,zero5=0,pos=0,neg=0,maxD=0n,minD=null,minE=null;
 for(const I of comb(V.length,4)){
  const rows=I.map(i=>V[i]),d=det(rows.map(r=>r.slice(0,4)));if(!d){zero4++;continue};let A=abs(d);if(minD===null||A<minD)minD=A;
  let r=0,mask=I.reduce((s,i)=>s|1<<i,0),tie=false;
  for(let j=0;j<V.length;j++)if(!(mask&(1<<j))){let E=det([...rows,V[j]]);if(!E){zero5++;tie=true;continue}let B=abs(E);if(minE===null||B<minE)minE=B;
   if((d>0n)===(E>0n)){r|=1<<j;pos++}else neg++;
  }if(tie)continue;
  for(let t=mask;;t=(t-1)&mask){all.add(r|t);if(!t)break}
 }
 const bySize=Array(V.length+1).fill(0);for(let m of all)bySize[pop(m)]++;
 return {masks:[...all].sort((a,b)=>a-b),bySize,zero4,zero5,pos,neg,minD:String(minD),minE:String(minE)};
}
function rows(P,a,b,E){
 return P.map(([x,y])=>{x=BigInt(x);y=BigInt(y);let Q=a*x*x+b*y*y,R=x*x*y+x*y*y,H=-x*x-y*y;
 if(!E)return [1n,x,y,Q,H];
 let D=4n*E**4n,S=E*Q+2n*R;
 return [D,D*x,D*y,4n*E**3n*S,D*H-S*S];
 });
}

function run(){
const P=[[10,-12],[15,13],[9,-5],[-8,19],[-19,-2],[-14,-2],[20,-8],[-8,7],[-20,-6],[-11,-4]],
curvatures=[[2n,1n,10000000n],[1n,-1n,1000000n],[1n,0n,10000000n]];
const generic=curvatures.map(([a,b,bound])=>{let base=cat(rows(P,a,b,0n)),probes=[100n,1000n,1000000n,10n**30n].map(E=>{let c=cat(rows(P,a,b,E)),B=new Set(base.masks),C=new Set(c.masks);return {E:String(E),count:c.masks.length,lost:base.masks.filter(m=>!C.has(m)).length,gained:c.masks.filter(m=>!B.has(m)).length}});return {curvatures:[String(a),String(b)],marginBound:String(bound),base,probes};});
const degenerate={"ts":[-4,-3,-2,-1,1],"U":[["-8","15","17"],["-6","8","10"],["-4","3","5"],["-2","0","2"],["2","0","2"]],"W":["-7680","34560","-53760","19200","7680"],"lambda":["-2219520","3456000","-1344000","76800","30720"],"residueNumerator":"-1201471488000","residueDenominator":"11560000","margin":["6111","1676200"],"Lden":"8381000","Lnum":["30555","0","-1815408","3610220"],"target":26};
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
const comb=(n,k)=>{let out=[];function f(i,a){if(a.length===k){out.push(a);return}for(let x=i;x<n;x++)f(x+1,[...a,x])}f(0,[]);return out};
const ts=Array.from({length:10},(_,i)=>BigInt(i)),U=ts.map(t=>[1n-t*t+2n*t,4n*t,1n+t*t]),V=U.map(([x,y,d])=>[d*d,x*d,y*d,x*x,y*y]),F=[0,2,4,6,8],R=[];
let min=null;for(let I of comb(10,5)){let d=det(I.map(i=>V[i]));if(!d)throw Error("conic degenerate");let b=d>0n?d:-d;if(min===null||b<min)min=b}
for(let J of comb(5,3)){let t=J.map(i=>F[i]);let found;
 for(let I of comb(10,6)){let w=I.map((i,j)=>(j%2?-1n:1n)*det(I.filter(k=>k!==i).map(k=>V[k])));for(let s of [1n,-1n]){let W=w.map(x=>x*s);if(W.some(x=>x>0n)&&W.some(x=>x<0n)&&W.every((x,j)=>x!==0n&&(x>0n)===t.includes(I[j]))){found={t,I,W:W.map(String)};break}}if(found)break}
 if(!found)throw Error("missing conic relation");R.push(found);
}
return {P,generic,degenerate,conic:{parameters:ts.map(String),U:U.map(u=>u.map(String)),F,R,minDet:String(min)}};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
