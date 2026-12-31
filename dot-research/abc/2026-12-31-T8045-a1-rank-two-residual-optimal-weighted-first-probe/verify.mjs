function run(){
 let rng=651723,rd=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return Math.floor(rng*n/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},s={stocks:0,directions:0,intervals:0,events:0,openSegments:0,sampledExactRows:0,allGood:0,bad:0,weightedCases:0};
 const sg=x=>x>0n?1:x<0n?-1:0;
 function sr(a,b,r){if(r===0n||b===0n)return sg(a);if(a===0n)return sg(b);if(sg(a)===sg(b))return sg(a);let v=a*a-b*b*r;return v>0n?sg(a):v<0n?sg(b):0}
 function cmp(x,y){let [a,b,r,d]=x,[e,f,t,g]=y,A=a*g-e*d,B=b*g,C=-f*d;let sx=sr(A,B,r),sy=t===0n?0:sg(C);if(sx===0)return sy;if(sy===0||sx===sy)return sx;
 let v=sr(A*A+B*B*r-C*C*t,2n*A*B,r);return v>0?sx:v<0?sy:0}
 const I=x=>[BigInt(x),0n,0n,1n],minus=I(-1),plus=I(1);
 function rat(a,b){if(b<0n){a=-a;b=-b}return [a,0n,0n,b]}
 function uniq(A){A.sort(cmp);return A.filter((x,i)=>!i||cmp(x,A[i-1])!==0)}
 function interval(B,C,D){
 B=BigInt(B);C=BigInt(C);D=BigInt(D);let l=-B>D,r=B>D;
 if(C===0n){if(B===0n)return 0n>D?[minus,plus,true,true]:null;let x=rat(D,B);if(B>0n){if(r===false)return null;return l?[minus,plus,true,true]:[x,plus,false,true]}else{if(l===false)return null;return r?[minus,plus,true,true]:[minus,x,true,false]}}
 let N=B*B+C*C;if(D>=0n&&D*D>=N)return null;
 let rad=N-D*D,roots=[];if(rad>=0n)for(let sign of [-1n,1n]){let x=[D*B,sign*C,rad,N];if(cmp(x,minus)<0||cmp(x,plus)>0)continue;if(sr(D*N-B*x[0],-B*x[1],rad)<0)continue;roots.push(x)}
 roots=uniq(roots);let A=l?minus:roots[0],Z=r?plus:roots.at(-1);ck(A&&Z&&cmp(A,Z)<0,'strict violation interval');return [A,Z,l,r]
 }
 const inside=(I,x)=>(cmp(x,I[0])>0||cmp(x,I[0])===0&&I[2])&&(cmp(x,I[1])<0||cmp(x,I[1])===0&&I[3]),
 onGap=(I,a,b)=>cmp(I[0],a)<=0&&cmp(I[1],b)>=0;
 let P0=[];for(let a=-65;a<=65;a++)for(let b=-65;b<=65;b++)if(a*a+b*b===65*65)P0.push([a,b]);
 let Q=[];for(let a=-25;a<=25;a++)for(let b=0;b<=25;b++){let d=Math.sqrt(a*a+b*b);if(d>0&&Number.isInteger(d))Q.push([a,b,d])}
 function test(P,tau,dir){
 let cand=P.map((x,i)=>P.flatMap((y,j)=>{if(i===j)return [];let B=y[dir]-x[dir],C=Math.abs(y[1-dir]-x[1-dir]),I=interval(B,C,tau);if(I){s.intervals++;return [{I,B,C}]};return []}));
 let endpoints=uniq([minus,plus,...cand.flatMap(L=>L.flatMap(x=>[x.I[0],x.I[1]]))]),bad=false;
 for(let k=0;k<endpoints.length;k++){let a=endpoints[k];if(cand.every(L=>L.some(x=>inside(x.I,a))))bad=true;s.events++;
 if(k+1<endpoints.length){let b=endpoints[k+1];if(cand.every(L=>L.some(x=>onGap(x.I,a,b))))bad=true;s.openSegments++}
 }
 for(let [a,b,d] of Q){let x=rat(BigInt(a),BigInt(d));for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j){let p=P[i],q=P[j],B=q[dir]-p[dir],C=Math.abs(q[1-dir]-p[1-dir]),truth=B*a+C*b>tau*d,cal=cand[i].some(r=>r.B===B&&r.C===C&&inside(r.I,x));ck(truth===cal,'exact sampled circle interval');s.sampledExactRows++}}
 s.directions++;if(bad)s.bad++;else s.allGood++;return !bad
 }
 // actual four rational unit sites (±63,±16)/65, tau=32/65.
 let X=[[-63,-16],[-63,16],[63,-16],[63,16]];
 let g1=test(X,32,0),g2=test(X,32,1);ck(g1&&!g2,'expensive-first example');s.weightedCases++;
 for(let k=0;k<450;k++){let P=[...new Map(Array.from({length:2+rd(12)},()=>P0[rd(P0.length)]).map(p=>[p.join(','),p])).values()],tau=1+rd(100);test(P,tau,0);test(P,tau,1);s.stocks++}
 return s
}
console.log(JSON.stringify(run(),null,2))