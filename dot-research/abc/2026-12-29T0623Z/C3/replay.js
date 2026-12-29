"use strict";
function replay() {
 const ring=[[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]];
 const S=1n<<25n, DEN=S*S+1n, D=5n*DEN*(1n<<340n), ED=160000n, n=12;
 const abs=x=>x<0n?-x:x, H=(x,u)=>x*(x+abs(u)), A=Array.from({length:n},(_,i)=>D>>(26n*BigInt(i))), B=A.map(x=>3n*x/2n);
 let seed=20261229, rand=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k;};
 const permutations=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>(5*i+3)%n)];
 for(let s=0;s<4;s++){let p=[...permutations[0]];for(let i=n-1;i>0;i--){let j=rand(i+1);[p[i],p[j]]=[p[j],p[i]];}permutations.push(p);}
 let balls=0,labs=0,proxies=0,maxexc=0,maxpartial=0,noninterval=0,exceptionH=[0,0,0,0,0],both=0,discard=0,cls=[0,0,0],unique=0,uniquePartials=0,minNetTests=0;
 let example, partialEx, bothEx;
 const pc=x=>{let n=0;while(x){x&=x-1n;n++}return n};
 for(let pidx=0;pidx<permutations.length;pidx++){
 const perm=permutations[pidx], groups=perm.map((a,i)=>{let [cc,ss]=ring[a].map(BigInt),G=[];
 for(let j=0;j<4;j++){let t=j===0?0:j===1?-1:1;let co=t?S*S-1n:DEN,si=2n*S*BigInt(t);let x=A[i]*(8n+BigInt([0,1,3,4][j]))/8n;
 G.push([x,(cc*co-ss*si)*(D/(5n*DEN)),(ss*co+cc*si)*(D/(5n*DEN))]);} return G;});
 const maskRows=new Set(); let hasPartial=new Set();
 for(let rep=0;rep<12000;rep++){
 let u=A[rand(n)]*BigInt(rand(13)-6)/4n, sw=rand(18);if(sw===0)u=0n;
 let [dc,ds]=ring[rand(n)].map(BigInt),j=rand(n);let amp=H(A[j],u)*BigInt(1+rand(11))/BigInt(1+rand(9)); // U in squared units need divide by 5 for center.
 let U=2n*amp*5n; if(sw===1||sw===2)U=0n;
 let anch=rand(n),[ac,as]=ring[anch].map(BigInt);
 let opt=rand(9), K=opt===0?0n:opt===1?U:opt===2?-U:opt===3?2n*U:opt===4?-3n*U:opt===5?(U*(dc*ac+ds*as))/25n:opt===6?(U*(dc*ac+ds*as))/25n+(U/100000000n):U*BigInt(rand(13)-6)/5n;
 // There is a physical squared radius iff 4D^2 (D^2+u^2-K)+U^2 >0.
 if(4n*D*D*(D*D+u*u-K)+U*U<=0n){discard++;continue;}
 let W=abs(K)+U, exc=[],low=[],high=[],mask=0n, of=[],partials=[],glive=0,hlive=0;
 for(let i=0;i<n;i++){let [cc,ss]=ring[perm[i]].map(BigInt), gc=25n*K-U*(dc*cc+ds*ss);
 let angle=W!==0n && abs(gc)*ED<=25n*W;
 let axial=u!==0n && 2n*B[i]>=abs(u)&&A[i]<=4n*abs(u);
 let trans=W!==0n&&4n*ED*H(B[i],u)>=W&&2n*H(A[i],u)<=5n*W;
 let lo=W!==0n&&4n*ED*H(B[i],u)<W, hi=W===0n||2n*H(A[i],u)>5n*W;
 if(angle||axial||trans)exc.push(i);
 let pr=(lo&&gc<0n)||(hi&&A[i]<2n*u);
 let bits=0;for(let k=0;k<groups[i].length;k++){let [x,y,z]=groups[i][k];let sign=5n*D*(x*x-2n*u*x+K)-U*(dc*y+ds*z);
 let inside=sign<0n;if(inside){bits++;mask|=1n<<BigInt(4*i+k)}labs++;
 if(!angle&&!axial&&!trans){if(inside!==pr)throw ["power",pidx,rep,i,k].join(".");proxies++;}}
 if(bits===4)of.push(i);if(bits>0&&bits<4)partials.push(i);
 if(!(angle||axial||trans)&&lo&&gc<0n){low.push(i);glive++}if(!(angle||axial||trans)&&hi&&A[i]<2n*u){high.push(i);hlive++}
 if(angle)cls[0]++;if(axial)cls[1]++;if(trans)cls[2]++;
 }
 if(exc.length>4 || partials.some(i=>!exc.includes(i)))throw "exception count";
 if(glive&&hlive){both++;if(!bothEx)bothEx={permutation:perm,rep,low,high,exc}}
 if(partials.length&&!partialEx)partialEx={pidx,rep,partials,exc};
 let runs=of.filter(i=>!of.includes(i-1)).length;
 if(runs>=4&&pidx!==0){noninterval++;if(!example)example={permutation:perm,rep,complete:of,runs,exc,low,high}}
 maxexc=Math.max(maxexc,exc.length);maxpartial=Math.max(maxpartial,partials.length);exceptionH[exc.length]++;balls++;maskRows.add(mask.toString());
 if(partials.length)hasPartial.add(mask.toString());
 }
 unique+=maskRows.size;uniquePartials+=hasPartial.size;
 // Separate constructive net check for all x-prefix × angular intervals, including deletions of up to four groups.
 // Independently enumerate all 3-sided ranges of the labelled representative points for thresholds 1..N.
 let all=new Set(),N=n*4, ao=perm.map((k,i)=>[k,i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 for(let prefix=0;prefix<=n;prefix++)for(let a=0;a<n;a++)for(let l=1;l<=n;l++){
 let m=0n;for(let h=0;h<l;h++){let i=ao[(a+h)%n];if(n-i<=prefix)m|=15n<<BigInt(4*i)}all.add(m.toString());}
 let allRows=[...all].map(BigInt),order=ao.flatMap(g=>[0,1,2,3].map(j=>4*g+j));
 for(let t=1;t<=N;t++){let bl=Math.max(1,Math.floor(t/2)),pick=0n;for(let i=0;i<N;i+=bl){
 let a=order.slice(i,i+bl);let b=a.reduce((u,v)=>Math.floor(u/4)>Math.floor(v/4)?u:v);pick|=1n<<BigInt(b);}
 for(let m of allRows){if(pc(m)>=t){minNetTests++;if(!(pick&m))throw "unhit-3side"}}}
 }
 return {seed:20261229,permutations:permutations.length,groups:n,labelsPerGroup:4,legalBalls:balls,discardNonpositiveRadius:discard,exactLabelTests:labs,nonexceptionalProxyTests:proxies,maxExceptions:maxexc,maxPartiallyCutGroups:maxpartial,exceptionHistogram:exceptionH,angleAxialCompetitionGroupMarks:cls,distinctTracesSummedAcrossPermutations:unique,distinctPartialTracesSummed:uniquePartials,nonmonotoneAtLeastFourCompleteRuns:noninterval,lowAndHighNonempty:both,threeSidedNetHeavyTests:minNetTests,example,partialEx,bothEx};
}

function tightFour() {
 const qden=1n<<30n, h=1n<<18n, den=h*h+1n;
 const D=8n*den*(qden**3n), q=D/qden, U=5n*q*D/4n;
 // All signs after multiplying the power by D^2. With y stored as D*y:
 // D^2[x^2-x-Ureal*y]=xI^2-D*xI-U*yI/D; one extra D clears divisions.
 const u=D/2n, pp=[[[3n*D/4n,D],[9n*D/8n,D]],[[q,-D],[3n*q/2n,-D]],[[D/(qden**2n),-2n*h*D/den],[D/(qden**2n),2n*h*D/den]],[[D/(qden**3n),2n*h*D/den],[D/(qden**3n),-2n*h*D/den]]];
 const signs=pp.map(row=>row.map(([x,y])=>{let z=(x*x-2n*u*x)*D-U*y;return z<0n?-1:z>0n?1:0;}));
 if(signs.some(z=>!z.includes(1)||!z.includes(-1)))throw "tight four";
 return {q:"2^-30",rotationParameter:"2^-18",angularCenters:["0","pi","pi/2","3pi/2"],strictPowerSigns:signs,partialGroups:4};
}

if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify({generic:replay(),sharp:tightFour()},null,2));
