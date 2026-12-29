
function audit(Z){
const req=(x,s)=>{if(!x)throw Error(s)},pc=x=>{let a=0;while(x){a+=x&1;x>>=1}return a},dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n);
const P=Z.P.map(p=>p.map(BigInt)),B=10n**70n,E=10n**200n;
req(P.length===10 && (new Set(P.map(p=>p.join(",")))).size===10 && Z.cases.length===2,"bad stock");
let report=[],physicalSigns=0,accessibleProfiles=0;
for(const [j,C] of Z.cases.entries()){
 let strictSigns=0,fives=0;
 const probs=j===0?[[3n,1n,1n],[1n,0n,1n],[B,B-1n,B],[1n,0n,B]]:[[1n,-1n,1n],[B,-1n,B],[1n,-B,B]];
 let bank=Object.keys(C.witness).map(Number);
 for(const [m0,W] of Object.entries(C.witness)){
  const m=Number(m0),[A,C0]=W.profile.map(BigInt),d=BigInt(W.den),a=W.affine.map(BigInt);
  req(pc(m)===3 && d>0n && C.profiles.some(p=>String(p)===String(W.profile)),"bad target/profile");
  req(j===0?A>=0n&&C0<0n:A<=0n&&C0<=0n&&(A<0n||C0<0n),"wrong curvature cone");
  let hit=0;for(let i=0;i<P.length;i++){let [x,y]=P[i],f=d*(A*x*x+C0*y*y)+a[0]*x+a[1]*y+a[2];req(f!==0n,"planar score tie");if(f>0n)hit|=1<<i;strictSigns++}req(hit===m,"wrong witness");
  for(const [K1,K2,D] of probs){
   const G=K1-K2,H=A*K2-C0*K1,Z0=H+G*A;
   req(K1>0n&&G>0n&&H>0n&&Z0*K2-K1*H===K1*G*C0,"curvature profile not accessible");accessibleProfiles++;
   const S=E*E*H*d*K1,lin=[E*G*a[0]*K1,E*G*a[1]*K1,2n*D*Z0*E*E*d],v=G*a[2]*K1,N=2n*D*E*E;
   req(4n*S*v+dot(lin,lin)>0n,"nonpositive radius");
   let q=0;for(let i=0;i<P.length;i++){
    let [x,y]=P[i],p=[2n*D*E*x,2n*D*E*y,K1*x*x+K2*y*y];
    let F=dot(lin,p)*N+v*N*N-S*dot(p,p);req(F!==0n,"quadratic graph power tie");if(F>0n)q|=1<<i;physicalSigns++;
   }req(q===m,"wrong physical ball trace");
  }
 }
 for(let m=0;m<1<<10;m++)if(pc(m)===5){req(bank.some(t=>(m&t)===t),"uncovered five");fives++}
 report.push({branch:j===0?"same-sign-or-one-zero":"opposite-sign",strictSigns,triples:bank.length,fives,profileCount:C.profiles.length,quadraticGraphs:probs.length});
}
return {report,physicalSigns,accessibleProfiles,epsilonDenominator:String(E),curvatureRatioScale:String(B)};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));