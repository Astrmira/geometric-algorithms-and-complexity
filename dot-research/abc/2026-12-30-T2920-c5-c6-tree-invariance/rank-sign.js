
function det3r(a,b,c){return dot(a,cross(b,c));}
function seedLiftSigns(P,bank){P=P.map(p=>p.map(BigInt));let signs=new Int8Array(bank.five.length),pole=P.length;for(let [i,h] of bank.five.entries()){let F=h.F,A=P[F[0]],Z=F.slice(1).filter(j=>j!==pole).map(j=>sub(P[j],A)),d;if(F.includes(pole))d=det3r(...Z);else{let Q=Z.map(z=>dot(z,z));d=0n;for(let j=0;j<4;j++)d+=BigInt(j%2?1:-1)*Q[j]*det3r(...Z.filter((_,k)=>k!==j));}if(!d)return null;signs[i]=bsg(d);}return signs;}
