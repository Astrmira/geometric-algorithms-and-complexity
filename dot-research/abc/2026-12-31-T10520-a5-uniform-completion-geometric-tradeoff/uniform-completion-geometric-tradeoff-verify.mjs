let assertions=0,banks=0,trimmed=0,scaled=0,added=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)}
let seed=246813579;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
const sq=A=>A.reduce((s,r)=>s+r.reduce((z,x)=>z+x*x,0n),0n),sum=a=>a.reduce((s,x)=>s+x,0n),cols=(A,T)=>Array.from({length:T},(_,i)=>sum(A.map(r=>r[i]))),E=(M,T)=>{let a=0n;while(T){a+=M/T*T**3n;[M,T]=[T,M%T]}return a};
for(let T=2;T<=9;T++)for(let M=T;M<=T+7;M++)for(let rep=0;rep<32;rep++){
 banks++;let d=2*T,W=T+3,A=Array.from({length:M},()=>{let r=Array(W).fill(0),R=[Math.floor(d/2),d-1,d,d+1,d+3,2*d,3*d/2][rand(7)];for(let j=0;j<R;j++)r[rand(W)]++;return r;});
 let C=BigInt(d);for(const r of A){let R=BigInt(r.reduce((s,x)=>s+x,0));if(R>BigInt(d))C=lcm(C,R);}let orig=A.map(r=>r.map(x=>BigInt(x)*C/BigInt(d))),B=A.map(r=>{let R=BigInt(r.reduce((s,x)=>s+x,0));return r.map(x=>BigInt(x)*C/(R>BigInt(d)?R:BigInt(d)))});
 let loss1=0n;for(let i=0;i<M;i++){let D=sum(orig[i])-C;D=D>0n?D:0n;if(D>0n)scaled++;let l=2n*C*D+D*D;loss1+=l;ok(sq([orig[i]])-sq([B[i]])<=l);ok(sum(B[i])<=C);}
 let origSel=orig.map(r=>r.slice(0,T)),Bsel=B.map(r=>r.slice(0,T)),oldEnergy=sq(origSel),margin=cols(origSel,T),cap=BigInt(M)*C/BigInt(T),loss2=0n;
 for(let j=0;j<T;j++){let ex=margin[j]-cap;loss2+=2n*C*(ex>0n?ex:0n);let tot=sum(Bsel.map(r=>r[j])),need=tot-cap;if(need>0n){trimmed++;for(let i=0;i<M&&need>0n;i++){let x=Bsel[i][j]<need?Bsel[i][j]:need;Bsel[i][j]-=x;need-=x;}ok(need===0n);}}
 ok(sq(B.map(r=>r.slice(0,T)))-sq(Bsel)<=loss2);let dr=Bsel.map(r=>C-sum(r)),dc=cols(Bsel,T).map(x=>cap-x);ok(dr.every(x=>x>=0n)&&dc.every(x=>x>=0n));ok(sum(dr)===sum(dc));let i=0,j=0;while(i<M&&j<T){let x=dr[i]<dc[j]?dr[i]:dc[j];Bsel[i][j]+=x;if(x>0n)added++;dr[i]-=x;dc[j]-=x;if(dr[i]===0n)i++;if(dc[j]===0n)j++;}ok(Bsel.every(r=>sum(r)===C));ok(cols(Bsel,T).every(x=>x===cap));let upper=E(BigInt(M),BigInt(T))*(C/BigInt(T))**2n;ok(sq(Bsel)<=upper);ok(oldEnergy<=upper+loss1+loss2);
}
const P0=[[3,0,0],[0,3,0],[0,0,3],[1,1,1]],P1=[[0,3,0],[0,0,3],[2,1,0],[2,0,1]],G=A=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>A.reduce((s,r)=>s+r[i]*r[j],0)));
for(let [A,lam] of [[P0,[12,9,9]],[P1,[12,10,6]]]){ok(A.every(r=>r.reduce((s,x)=>s+x,0)===3));let g=G(A);for(let i=0;i<3;i++)ok(A.reduce((s,r)=>s+r[i],0)===4);for(let [k,x] of [[0,[1,1,1]],[1,[0,1,-1]],[2,[-2,1,1]]])ok(g.every((r,i)=>r.reduce((s,v,j)=>s+v*x[j],0)===lam[k]*x[i]));}
ok(12+10>12+9);ok(12+10+6<12+9+9);
console.log(JSON.stringify({assertions,banks,trimmedColumns:trimmed,scaledRows:scaled,newPositiveCompletionPlacements:added,spectral:{euclid:[12,9,9],competitor:[12,10,6]}}));