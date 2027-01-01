let seed=0xcaf2b91d>>>0,cases=0,nearBoundary=0,largeL=0,physical=0,inside=0,boundary=0,assertions=0,contain=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function ri(a,b){return BigInt(a+rng()%(b-a+1));}
function norm(a){return a.reduce((s,x)=>s+x*x,0n);}
function ok(v){assertions++;if(!v)throw Error("check "+assertions);}
for(let d=1;d<=6;d++)for(let j=0;j<600;j++){
 let D=ri(20,10000),Y=Array.from({length:d},()=>ri(-10,10)*D/BigInt(20*d));
 if(j%3===0){D=1n<<BigInt(8+j%220);Y=Array.from({length:d},(_,i)=>i===0?D-1n:BigInt(i));nearBoundary++;}
 if(j%19===0)Y=Y.map(()=>0n);
 let n=norm(Y);ok(n<D*D);cases++;
 let V=ri(3,5000),U=ri(1,2);if(j%4===0){V=1n<<BigInt(4+j%180);U=V-1n;largeL++;}else U=1n+BigInt(rng())%(V-1n);
 let V2=V*V,U2=U*U,W=V2-U2,M=D*D*V2-U2*n;
 let Z=Y.map(y=>y*D*W),S=U*V*(D*D-n);
 ok(S>0n&&M>0n);
 let qnum=(V-U)**2n,qden=(V+U)**2n; // exp(-2L)
 let gap=M*qden-(qden+2n*qnum)*S;
 ok(gap>0n && norm(Z)*qden*qden<gap*gap);contain++;
 let G=32n,den=M*G;
 for(let t=0;t<40;t++){
  let offs=Array.from({length:d},()=>ri(-40,40));
  if(t%5===0){offs=offs.map(()=>0n);offs[t%d]=G;} // exact Euclidean boundary
  if(t%7===0)offs=offs.map(()=>0n);
  let X=Z.map((z,i)=>z*G+S*offs[i]),X2=norm(X);
  let e=norm(X.map((x,i)=>M*x-den*Z[i])),ray=S*S*den*den;
  let hLeft=norm(X.map((x,i)=>D*x-den*Y[i]))*W;
  let hRight=U2*(den*den-X2)*(D*D-n);
  let ein=e<=ray,hin=hLeft<=hRight;ok(ein===hin);
  ok((e===ray)===(hLeft===hRight));
  physical++;
  if(ein){
   inside++;if(e===ray)boundary++;
   ok(X2<den*den);
   // Actual enlarged ball strict contain + relative core equivalence.
   ok(e*qden*qden < ray*(qnum+qden)**2n);
   ok(e<=ray);
   // Outside original unit never occurs for full C; algebraic gap of radius C' certified above.
  }
 }
}
console.log(JSON.stringify({cases,nearBoundary,largeL,physical,inside,boundary,contain,assertions},null,2));
