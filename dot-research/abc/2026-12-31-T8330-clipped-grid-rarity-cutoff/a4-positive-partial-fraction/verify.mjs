function verify(){
 const P=[["-43541078421308","73755248213092"],["-5968358377008","23899163415198"],["-5968475847095","23898762358671"],["-5968096105183","23900058846718"],["-65455933408249","3234461616877"],["-65455275321073","3234009382199"],["-65455134472388","3233912600158"],["-5688953286781","24862766121693"],["-5689281680236","24861599126288"],["-5689543505350","24860668702641"],["126911682523964","-136385416994996"],["126911706262116","-136385445365977"],["126911817559414","-136385578384303"],["123542157536189","-132394276422612"],["123540861150661","-132392749470942"],["123542030042455","-132394126253617"],["-29741226526550","-14067115485000"],["-29741309229663","-14065846231360"],["-29741210829441","-14067356335637"],["-29534668687474","-16333863678967"],["-29534887171270","-16332037303774"],["-29534610561068","-16334349567602"],["-59168471584685","140738966607051"],["-59168144055706","140737946295714"],["-59168661005917","140739556636561"],["-11356070835532","32692337730257"],["-11355893082812","32692115314032"],["-11356540064489","32692924859856"]].map(p=>p.map(BigInt));
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),abs=x=>x<0n?-x:x,L1=a=>abs(a[0])+abs(a[1]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],perp=a=>[-a[1],a[0]];
 const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a},red=q=>{let g=gcd(q[0],q[1]);return q.map(x=>x/g)},min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],canon=v=>{let g=gcd(v[0],v[1]);if(!g)throw Error('zero event');v=v.map(x=>x/g);if(v[1]<0n||v[1]===0n&&v[0]<0n)v=mul(v,-1n);return v};
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)};
 let alpha=[1n,1n],beta=[1n,1n],spacingWitness=null,dotWitness=null,adjacent=0,headDot=0;
 for(let i=0;i<P.length;i++){
  let D=P.map(p=>sub(p,P[i])),E=[];for(let j=0;j<P.length;j++)if(j!==i){E.push({v:canon(perp(D[j])),pair:[j]});for(let k=j+1;k<P.length;k++)if(k!==i){let v=canon(perp(sub(mul(D[k],sq(D[j])),mul(D[j],sq(D[k])))));E.push({v,pair:[j,k]});chk(dot(v,D[j])*dot(v,D[k])>0n,'entry events have nonzero same-oriented head projections');for(let h of [j,k]){let w=red([abs(dot(v,D[h])),L1(v)*L1(D[h])]);if(!le(beta,w)){beta=w;dotWitness={i,j,k,h}}headDot++}}}
  chk(E.length===378,'full event bank');E.sort((a,b)=>cross(a.v,b.v)>0n?-1:cross(a.v,b.v)<0n?1:0);
  for(let j=0;j<E.length;j++){let a=E[j],b=E[(j+1)%E.length],det=abs(cross(a.v,b.v));chk(det>0n,'distinct adjacent generic events');let w=red([det,L1(a.v)*L1(b.v)]);if(!le(alpha,w)){alpha=w;spacingWitness={i,a:a.pair,b:b.pair}}adjacent++}
 }
 let gamma=red(min(min([alpha[0],16n*alpha[1]],[beta[0],16n*beta[1]]),[1n,100n]));
 let ceil=(a,b)=>(a+b-1n)/b,Bo=ceil(16n*gamma[1],gamma[0]),Bp=ceil(4n*gamma[1],gamma[0]),m=BigInt(P.length-1),eps=red(min([1n,4n*(200n*m+5n*Bo)],[1n,4n*(2n*m+1n)*Bp]));
 chk(le([16n*gamma[0],gamma[1]],alpha)&&le([16n*gamma[0],gamma[1]],beta),'gamma below angle and head margin');
 chk(gamma[0]*Bo>=16n*gamma[1]&&gamma[0]*Bp>=4n*gamma[1],'safe bin lengths using pi<4');
 chk(le([eps[0]*(200n*m+5n*Bo),eps[1]],[1n,4n]),'nondispersed mass ≥3/4');
 chk(le([eps[0]*(2n*m+1n),eps[1]],[1n,4n*Bp]),'mutual selection positive');
 chk(alpha[0]>0n&&beta[0]>0n&&gamma[0]>0n&&eps[0]>0n,'strict positive certificate');
 return {status:'MATCH',genericBase:'actual X28 integer stock',adjacentAngularPairs:adjacent,headDotChecks:headDot,spacingWitness,dotWitness,alpha:alpha.map(String),beta:beta.map(String),gamma:gamma.map(String),Bo:String(Bo),Bp:String(Bp),epsilonStar:eps.map(String),approxAngleLower:Number(alpha[0])/Number(alpha[1]),approxHeadDotLower:Number(beta[0])/Number(beta[1]),approxGamma:Number(gamma[0])/Number(gamma[1]),approxEpsilonStar:Number(eps[0])/Number(eps[1]),assertions}
}
console.log(JSON.stringify(verify(),null,2));