function verify(){
 const P=[["-43541078421308","73755248213092"],["-5968358377008","23899163415198"],["-5968475847095","23898762358671"],["-5968096105183","23900058846718"],["-65455933408249","3234461616877"],["-65455275321073","3234009382199"],["-65455134472388","3233912600158"],["-5688953286781","24862766121693"],["-5689281680236","24861599126288"],["-5689543505350","24860668702641"],["126911682523964","-136385416994996"],["126911706262116","-136385445365977"],["126911817559414","-136385578384303"],["123542157536189","-132394276422612"],["123540861150661","-132392749470942"],["123542030042455","-132394126253617"],["-29741226526550","-14067115485000"],["-29741309229663","-14065846231360"],["-29741210829441","-14067356335637"],["-29534668687474","-16333863678967"],["-29534887171270","-16332037303774"],["-29534610561068","-16334349567602"],["-59168471584685","140738966607051"],["-59168144055706","140737946295714"],["-59168661005917","140739556636561"],["-11356070835532","32692337730257"],["-11355893082812","32692115314032"],["-11356540064489","32692924859856"]].map(p=>p.map(BigInt));
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],ori=(a,b,c)=>cross(sub(b,a),sub(c,a)),abs=a=>a<0n?-a:a;
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)};
 const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a};
 const canon=v=>{let g=gcd(v[0],v[1]);chk(g>0n,'nonzero event');v=v.map(x=>x/g);if(v[0]<0n||v[0]===0n&&v[1]<0n)v=mul(v,-1n);return v.join(',')};
 let genericEvents=[];
 for(let i=0;i<P.length;i++){let D=P.filter((_,j)=>j!==i).map(p=>sub(p,P[i])),M=new Set();for(let j=0;j<D.length;j++){let d=D[j];M.add(canon(d));for(let k=0;k<j;k++)M.add(canon(sub(mul(D[k],sq(d)),mul(d,sq(D[k])))));}chk(M.size===378,'full generic angular events');genericEvents.push(M.size)}
 let triples=0,quads=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let d=sub(P[j],P[i]),e=sub(P[k],P[i]);chk(cross(d,e)!==0n,'noncollinear X28');triples++;for(let l=k+1;l<P.length;l++){let f=sub(P[l],P[i]),D=sq(d)*cross(e,f)-sq(e)*cross(d,f)+sq(f)*cross(d,e);chk(D!==0n,'noncocircular X28');quads++}}
 // Circle through A and B, center (A+B)/2+t perp(B-A). Strict exclusion requires each B_k-S_k t>0.
 function empty(A,B,C,D){let v=sub(B,A);v=[-v[1],v[0]];let lo=null,hi=null;for(let X of [C,D]){let Q=dot(sub(X,A),sub(X,B)),S=2n*dot(sub(X,A),v);if(!S){if(Q<=0n)return false;continue}
 if(S>0n){let h=[Q,S];if(!hi||h[0]*hi[1]<hi[0]*h[1])hi=h}else{let l=[-Q,-S];if(!lo||l[0]*lo[1]>lo[0]*l[1])lo=l}
 }return !lo||!hi||lo[0]*hi[1]<hi[0]*lo[1]}
 function liftCompare(A,B,C,D){let x=sub(B,A),y=sub(D,C),z=sub(C,A),den=cross(x,y),a=cross(z,y),b=cross(z,x);if(den<0n){den=-den;a=-a;b=-b}chk(den>0n&&a>0n&&a<den&&b>0n&&b<den,'actual crossing');return (den-a)*sq(A)+a*sq(B)-(den-b)*sq(C)-b*sq(D)}
 let seed=0x78899314;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let cases=0,left=0,right=0,ties=0,nearBoundary=0,strictAdj=0;
 for(let scale of [10n,100n,1000n,1000000n,1000000000000n])for(let k=0;k<240;k++){
   let s=BigInt(1+rng(4)),A=[-s,0n],C=[s,0n],D=[-3n*scale+BigInt(k%6===0?0:rng(5)-2),4n*scale+BigInt(k%6===0?0:rng(5)-2)],B=[3n*scale+BigInt(k%6===0?0:rng(5)-2),4n*scale+BigInt(k%6===0?0:rng(5)-2)];
   // integer similarity with arbitrary orientation and translation
   let u=BigInt(1+rng(31)),v=BigInt(rng(51)-25),o=[BigInt(rng(999)-500),BigInt(rng(999)-500)],T=p=>add([u*p[0]-v*p[1],v*p[0]+u*p[1]],o);
   [A,B,C,D]=[A,B,C,D].map(T);
   let cyc=[A,C,B,D];chk(cyc.every((p,i)=>ori(p,cyc[(i+1)%4],cyc[(i+2)%4])>0n),'strict convex with tail adjacency');strictAdj++;
   let z=liftCompare(A,B,C,D),x=empty(A,B,C,D),y=empty(C,D,A,B);
   chk(x===(z<0n)&&y===(z>0n),'exact disk pencil vs lifted crossing');chk(!(x&&y),'no crossing strict empty disks');if(x)left++;else if(y)right++;else ties++;
   if(k%6===0){chk(z===0n,'symmetric physical cocircular tie');nearBoundary++}
   cases++;
 }
 // Directly check support inequality in actual closed disks containing p and h, excluding q.
 let diskControls=0,strictSupport=0,arcControls=0;
 for(let k=0;k<6000;k++){
   let p=[BigInt(rng(20)-10),BigInt(rng(20)-10)],c=add(p,[BigInt(rng(101)-50),BigInt(rng(101)-50)]),q=add(p,[BigInt(rng(25)-12),BigInt(rng(25)-12)]),h=add(p,mul(sub(c,p),2n)),r=sq(sub(c,p))+BigInt(rng(10));
   if(sq(sub(p,c))>r||sq(sub(h,c))>r||sq(sub(q,c))<=r||sq(sub(p,c))===0n)continue;
   let D=sub(q,p),w=sub(c,p);chk(sq(D)-2n*dot(w,D)>0n,'strict approximate support');strictSupport++;chk(sq(sub(h,p))<=sq(mul(w,2n)),'center separation witness');diskControls++;
 }
 // Two physical tangent disks with common center distance 100 and inward directions (3,4)/5 and (-3,4)/5.
 // For actual isolated points q outside both, each raw support inequality implies convex-combination support.
 for(let x=-25;x<=25;x++)for(let y=-25;y<=25;y++){let d=[BigInt(x),BigInt(y)],a=[60n,80n],b=[-60n,80n],r=10000n;if(sq(sub(d,a))<=r||sq(sub(d,b))<=r)continue;
   chk(2n*dot(a,d)<sq(d)&&2n*dot(b,d)<sq(d),'actual pair of isolating tangent disks');
   for(let k=0n;k<=20n;k++){let w=add(mul(a,k),mul(b,20n-k));chk(sq(w)>=1600n*1600n,'positive arc raw norm lower');chk(2n*dot(w,d)<20n*sq(d),'convex-combination support');if(dot(w,d)>0n)chk(160n*160n*dot(w,d)*dot(w,d)<sq(d)*sq(d)*sq(w),'unit support with Kprime=1/160');arcControls++}
 }
 return {status:'MATCH',genericBase:'actual integer X28',genericEvents,triples,quads,nearBoundaryQuadBanks:cases,strictAdjacentQuadBanks:strictAdj,exactEmptyDiagonalAB:left,exactEmptyDiagonalCD:right,neitherStrictEmpty:ties,cocircularSymmetricControls:nearBoundary,actualDiskControls:diskControls,strictSupport,arcControls,assertions}
}
console.log(JSON.stringify(verify(),null,2));