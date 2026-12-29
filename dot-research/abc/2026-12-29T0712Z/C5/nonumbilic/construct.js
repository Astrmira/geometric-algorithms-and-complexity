
function construct(){
const P=[[-2639,-3316],[-4364,-2519],[-4684,2239],[-6755,-11565],[-3427,-2323],[1240,-857],[-174,-2],[6108,3460],[-8358,5056],[-4388,-479]],Q=P.map(p=>p.map(BigInt));
const abs=x=>x<0n?-x:x,pc=x=>x.toString(2).replaceAll("0","").length;
const det=(a,b,c,d)=>a*d-b*c;
const profiles=[[[0,-1],[1,-1],[1,-10]],[[-1,0],[0,-1],[-10,-1]]];
const cases=[];
for(const bank of profiles){
 const witness={},profileCounts=[];
 for(const [q0,q1] of bank){
  const H=Q.map(([x,y])=>BigInt(q0)*x*x+BigInt(q1)*y*y),local=new Set();
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)for(let k=j+1;k<Q.length;k++){
   const [ox,oy]=Q[i],[jx,jy]=Q[j],[kx,ky]=Q[k],ax=jx-ox,ay=jy-oy,bx=kx-ox,by=ky-oy,D0=det(ax,ay,bx,by);
   if(!D0)continue;const D=abs(D0),sgn=D/D0,I=[i,j,k],mask=I.reduce((m,x)=>m|1<<x,0);
   const interp=([x,y,z])=>{let f=y-x,g=z-x,a=sgn*det(f,ay,g,by),b=sgn*det(ax,f,bx,g);return [a,b,D*x-a*ox-b*oy]};
   const dot=(p,a)=>p[0]*a[0]+p[1]*a[1]+a[2];
   const v=interp(I.map(h=>-H[h])),raw=Q.map((p,i)=>D*H[i]+dot(p,v));
   if(raw.filter(x=>x===0n).length!==3)continue;
   const positive=raw.reduce((m,x,i)=>m|(x>0n?1<<i:0),0);if(pc(positive)>3)continue;
   for(let t=mask;;t=(t-1)&mask){
    const target=t|positive;if(pc(target)===3){local.add(target);
     if(!(target in witness)){
      const g=interp(I.map(h=>t&(1<<h)?1n:-1n)),K=1n+Q.reduce((m,p)=>abs(dot(p,g))>m?abs(dot(p,g)):m,0n);
      const a=v.map((x,j)=>K*x+g[j]),d=K*D;
      let actual=0;for(let h=0;h<Q.length;h++){let F=d*H[h]+dot(Q[h],a);if(!F)throw Error("tie");if(F>0n)actual|=1<<h}
      if(actual!==target)throw Error("wrong mask");
      witness[target]={profile:[q0,q1],den:String(d),affine:a.map(String)};
     }
    }
    if(t===0)break;
   }
  }
  profileCounts.push(local.size);
 }
 let covered=0,uncovered=[];for(let m=0;m<1<<10;m++)if(pc(m)===5){if(Object.keys(witness).some(t=>(Number(t)&m)===Number(t)))covered++;else uncovered.push(m)}
 if(uncovered.length)throw Error("uncovered fives");
 cases.push({profiles:bank,profileCounts,witness,covered});
}
return {P,cases};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(construct(),null,2));