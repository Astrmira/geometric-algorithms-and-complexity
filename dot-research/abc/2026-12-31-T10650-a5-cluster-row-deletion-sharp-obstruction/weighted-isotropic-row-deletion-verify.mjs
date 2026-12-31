let assertions=0,banks=0,discarded=0,filled=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)}
let seed=736373736;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},sum=a=>a.reduce((s,x)=>s+x,0),sq=A=>A.reduce((s,r)=>s+r.reduce((z,x)=>z+x*x,0),0),gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},Eu=(M,T)=>{let z=0;while(T){z+=Math.floor(M/T)*T**3;[M,T]=[T,M%T]}return z;};
for(let n=2;n<=12;n++)for(let d=2;d<=14;d++)for(let rep=0;rep<30;rep++){let k=1+rand(3*d),L=Math.ceil(n*k/d),M=L+1+rand(6),A=Array.from({length:M},()=>Array(n).fill(0)),caps=Array(M).fill(d);
for(let i=0;i<n;i++){let left=k;while(left){let cand=caps.flatMap((x,j)=>x>0?[j]:[]),j=cand[rand(cand.length)],x=1+rand(Math.min(left,caps[j]));A[j][i]+=x;left-=x;caps[j]-=x;}}
banks++;for(let i=0;i<n;i++)ok(A.reduce((s,r)=>s+r[i],0)===k);ok(A.every(r=>sum(r)<=d));let mass=A.map(sum),D=sum(mass.map(x=>x*(d-x))),I=mass.map((_,i)=>i).sort((i,j)=>mass[j]-mass[i]).slice(0,L),B=I.map(i=>A[i].slice()),lossmass=n*k-sum(B.map(sum)),losssq=sq(A)-sq(B);
ok(lossmass*d<=D);ok(losssq<=lossmass*d);if(lossmass>0)discarded++;
let C=d*n/gcd(d,n),F=C/d,cap=L*C/n;B=B.map(r=>r.map(x=>x*F));let dr=B.map(r=>C-sum(r)),dc=Array.from({length:n},(_,i)=>cap-B.reduce((s,r)=>s+r[i],0));ok(dr.every(x=>x>=0)&&dc.every(x=>x>=0));ok(sum(dr)===sum(dc));let i=0,j=0;while(i<L&&j<n){let x=Math.min(dr[i],dc[j]);B[i][j]+=x;if(x>0)filled++;dr[i]-=x;dc[j]-=x;if(dr[i]===0)i++;if(dc[j]===0)j++;}
ok(B.every(r=>sum(r)===C));for(let i=0;i<n;i++)ok(B.reduce((s,r)=>s+r[i],0)===cap);let upper=Eu(L,n)*(C/n)**2;ok(sq(B)<=upper);ok(sq(A)*F*F<=upper+D*F*F);}
const g=(a,b)=>{while(b)[a,b]=[b,a%b];return a};let rational=0; // exact theorem constants; finite gamma grid is a diagnostic
ok(37*50*50>125*27*27);ok(-8*2500+22*27*50-12*27*27===952);ok(238*50>19*625);ok(3*125-8*3*25+11*9*5-4*27===162);
for(let q=2;q<=100;q++)for(let p=q+1;5*p<8*q;p++){// gamma=p/q, nu=8q/(5p)
let M=8*q,T=5*p,gg=g(M,T);M/=gg;T/=gg;let E=BigInt(Eu(M,T)),T3=BigInt(T)**3n,N=BigInt(M),TD=BigInt(T),piNum=2n*BigInt(p-q),piDen=BigInt(p); // eta_max
// singleton cap, or row-deletion bound e <= [e(nu)+eta nu]/(1+eta)
let a=N-TD,fnum=TD*TD+a*a;
if(fnum*125n<162n*TD*TD)ok(true);else{let num=E*piDen+piNum*N*TD*TD,den=T3*(piDen+piNum);ok(num*125n<162n*den);}rational++;}
console.log(JSON.stringify({assertions,banks,positiveDiscardBanks:discarded,newFillPlacements:filled,rationalGammaBanks:rational}));