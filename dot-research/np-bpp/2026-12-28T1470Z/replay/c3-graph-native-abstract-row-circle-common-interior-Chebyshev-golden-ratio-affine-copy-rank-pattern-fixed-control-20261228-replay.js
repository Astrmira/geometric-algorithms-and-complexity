
function run(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const rr=[[1,1],[4,3],[3,2],[2,1],[3,1],[5,1]];
 const raw=[[-2,-4],[-2,-1],[-2,2],[1,-1],[1,2],[4,2]];// all /3 in units B
 let rationalCases=0,rationalAffine=0,smallRational=0;
 for(let [p,q] of rr){
 let R=raw.map(([a,b])=>a*p+b*q),a=[2*p+q,q-p,-p-2*q]; // /3q
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){let lo=R[i],mid=R[j],hi=R[k];rationalCases++;if(!(lo<mid&&mid<hi)||q*(hi-mid)!==p*(mid-lo))continue;rationalAffine++;let tn=mid-lo,td=3*q;if(tn<td)smallRational++;assert(tn>=td,"no rational shallow pattern");
 // λ=1+t; m_raw=(mid/(3q))−t*b_raw; physical scale²=9q²/[4(p²+pq+q²)]
 // compare bracket using exact integer common denom
 let lam=td+tn,mu_num=mid*td-tn*a[1]; // m_raw numerator /td²
 let bracket=BigInt(lam*(3*td-lam))*BigInt(td*td)*BigInt(4*(p*p+p*q+q*q))-BigInt(18*q*q)*BigInt(mu_num)*BigInt(mu_num);
 assert(bracket>=0n&&((bracket===0n)===(tn===2*td&&mu_num===0)),"stationarity bracket rational");
 }
 }
 // Q(φ) exact, φ²=φ+1, every value pair [constant, φ coefficient].
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 let G=raw.map(([a,b])=>[b,a]),phi=[0,1],goldenCases=0,goldenAffine=0,goldenShallow=0,shallowIndices=[];
 // exact sign using φ positive root 1.6<φ<1.7; general fallback square sign comparison
 function sign(x){let [u,v]=x;if(v===0)return Math.sign(u);let t=2*u+v; // 2x=t+v√5
 if(t===0)return Math.sign(v);if(Math.sign(t)===Math.sign(v))return Math.sign(t);return Math.sign(t*t-5*v*v)*Math.sign(t)}
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){goldenCases++;let d=sub(G[j],G[i]),e=sub(G[k],G[j]);if(sign(d)<=0||sign(e)<=0||!eq(e,mul(phi,d)))continue;goldenAffine++;if(sign(sub(d,[3,0]))<0){goldenShallow++;shallowIndices.push([i,j,k]);assert(i===2&&j===3&&k===4,"golden shallow exact pattern");assert(eq(d,[-3,3]),"t=φ−1");assert(sign([-6,9])>0,"bracket (9φ−6)/4 positive")}}
 assert(goldenShallow===1,"unique golden shallow");
 // r=1: canonical roots proportional to (+1,0,−1); inspect full row permutations on fixed cubic controls.
 const perm=[[1,0,-1],[1,-1,0],[0,1,-1],[0,-1,1],[-1,1,0],[-1,0,1]];
 const cyclic=Array.from({length:6},(_,i)=>[i,(i+1)%6,(i+3)%6]);
 const latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+(i+j)%3]);
 let global=[];
 for(let rows of [cyclic,latin]){
 let N=rows.length,states=6**N,stat=0,strict=0,cons=0,weak=0;
 // all 6^9=10,077,696 predeclared abstract assignments
 let t=Array(N).fill(0),q=Array(N).fill(0);
 for(let n=0;n<states;n++){
 q.fill(0);for(let r=0;r<N;r++){let p=perm[t[r]],row=rows[r];q[row[0]]+=p[0];q[row[1]]+=p[1];q[row[2]]+=p[2]}
 let ok=true,pos=true,con=true;
 for(let r=0;r<N;r++){let p=perm[t[r]],row=rows[r],qp=q[row[p.indexOf(1)]],qm=q[row[p.indexOf(0)]],qn=q[row[p.indexOf(-1)]];
 if(qp+qn!==2*qm||qp-qn<2){ok=false;break}if(qp-qn===2)pos=false;if(qp!==3||qm!==0||qn!==-3)con=false}
 if(ok){stat++;if(pos){strict++;assert(con,"common interior positive fields ⇒consensus");}else weak++;if(con)cons++}
 for(let j=0;j<N;j++){t[j]++;if(t[j]<6)break;t[j]=0}
 }
 global.push({N,states,coordinateStationary:stat,strictPositiveFields:strict,consensus:cons,weakFields:weak})
 }
 return {status:"PASS",scope:"fixed abstract exact ternary rank-pattern controls",rationalCases,rationalAffine,smallRational,goldenCases,goldenAffine,goldenShallow,shallowIndices,global}
}

console.log(JSON.stringify(run(),null,2));
