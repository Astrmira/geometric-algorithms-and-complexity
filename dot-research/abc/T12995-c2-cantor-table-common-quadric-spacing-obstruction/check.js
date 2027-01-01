let seed=0x19715c2e>>>0,assertions=0,sourceSigns=0,sourceInside=0,blocks=0,recoveries=0,interp=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function ri(a,b){return a+rng()%(b-a+1);}
function abs(a){return a<0n?-a:a;}
function sq(a){return a*a;}
function max(a){return a.reduce((x,y)=>x>y?x:y);}
function min(a){return a.reduce((x,y)=>x<y?x:y);}
function ok(v){assertions++;if(!v)throw Error("check "+assertions);}
function addr(s,L,b){let a=0n;for(let j=L-1;j>=0;j--)a=a*b+BigInt((s>>j)&1);return a;}
function getBlock(L,i,b){
 let B=2**(L-i),U=b**BigInt(i),idx=2+4*ri(0,(B-4)/4),u=idx*2**i,v=u+2**i-1;
 let start=addr(u,L,b),end=addr(v,L,b),left=addr(u-1,L,b),right=addr(v+1,L,b);
 ok(start-left<=b*U&&right-end<=U&&right-left<=2n*b*U);
 ok(end-start<=U);
 let sample=[start,addr(u+2**(i-2),L,b),addr(u+2**(i-1),L,b)];
 ok(sample[1]-sample[0]>=U/(b*b)&&sample[2]-sample[1]>=U/(b*b));
 return {u,v,U,start,end,left,right,sample};
}
for(let [bx0,by0]of [[4,4],[4,8],[8,5],[5,32],[16,4],[16,32]]){
 let bx=BigInt(bx0),by=BigInt(by0),P=bx*by;
 for(let L=5;L<=7;L++){
  let Q=2**L,DX=bx**BigInt(L),DY=by**BigInt(L),xs=[],ys=[];
  for(let i=0;i<Q;i++){xs.push(addr(i,L,bx));ys.push(addr(i,L,by));}
  for(let z=0;z<8;z++){
   let i=ri(2,L-2),X=getBlock(L,i,bx),Y=getBlock(L,L-i,by);blocks++;
   let CX=32n*(X.start+X.end)+BigInt(ri(-1,1))*X.U,CY=32n*(Y.start+Y.end)+BigInt(ri(-1,1))*Y.U;
   let ax=BigInt(ri(28,32))*X.U,ay=BigInt(ri(28,32))*Y.U;
   ok(CX>=64n*X.left&&CX<=64n*X.right&&CY>=64n*Y.left&&CY<=64n*Y.right);
   let xdev=X.sample.map(v=>sq(64n*v-CX)),ydev=Y.sample.map(v=>sq(64n*v-CY));
   ok((max(xdev)-min(xdev))>=sq(64n*X.U/(bx*bx)));
   ok((max(ydev)-min(ydev))>=sq(64n*Y.U/(by*by)));
   let Lnum=ax*ax*DY*DY,Lden=ay*ay*DX*DX,Nnum=X.U*X.U*DY*DY,Nden=Y.U*Y.U*DX*DX;
   ok(Lnum*Nden*P**5n>=Nnum*Lden&&Lnum*Nden<=Nnum*Lden*P**5n);
   for(let s=0;s<Q;s++)for(let t=0;t<Q;t++){
    let val=ax*ax*ay*ay-sq(64n*xs[s]-CX)*ay*ay-sq(64n*ys[t]-CY)*ax*ax;
    let hit=s>=X.u&&s<=X.v&&t>=Y.u&&t<=Y.v;
    ok(hit?val>0n:val<0n);sourceSigns++;if(hit)sourceInside++;
   }
  }
 }
}
function mono(a,b,c,k=1n){return new Map([[a+","+b+","+c,k]]);}
function add(A,B,m=1n){for(let [k,v]of B)A.set(k,(A.get(k)||0n)+m*v);return A;}
function mul(A,B){let M=new Map;for(let [k,v]of A)for(let [l,w]of B){let x=k.split(",").map(Number),y=l.split(",").map(Number),z=x.map((v,i)=>v+y[i]).join(",");M.set(z,(M.get(z)||0n)+v*w);}return M;}
let e=[mono(0,0,0),mono(1,0,0),mono(0,1,1),mono(0,0,1),add(mono(2,0,0,-1n),mono(0,2,1,-1n))];
for(let t=0;t<5000;t++){
 let q={},P=new Map;for(let a=0;a<5;a++)for(let b=a;b<5;b++){let s=BigInt(ri(-100000,100000));q[""+a+b]=s;add(P,mul(e[a],e[b]),s);}
 let get=(a,b,c)=>P.get(a+","+b+","+c)||0n;
 let Q={"44":get(4,0,0),"14":-get(3,0,0),"24":-get(0,3,2),"04":-get(0,2,1),"34":-get(2,0,1)};
 Q["11"]=get(2,0,0)+Q["04"];Q["22"]=get(0,2,2)+Q["34"];
 Q["00"]=get(0,0,0);Q["01"]=get(1,0,0);Q["02"]=get(0,1,1);Q["03"]=get(0,0,1);
 Q["12"]=get(1,1,1);Q["13"]=get(1,0,1);Q["23"]=get(0,1,2);Q["33"]=get(0,0,2);
 for(let k in q)ok(q[k]===Q[k]);
 ok(max(Object.values(q).map(abs))<=2n*max([...P.values()].map(abs)));recoveries++;
}
// Exact norm bounds for the rational univariate interpolation grids.
for(let z=0;z<1000;z++){
 let b=BigInt(ri(2,100)),P=b*BigInt(ri(2,100)),nodes=[0n,1n,b,b*b,b*b+b],den=b**3n;
 for(let i=0;i<5;i++){
  let dnum=1n,normNum=1n;
  for(let j=0;j<5;j++)if(i!==j){dnum*=abs(nodes[i]-nodes[j]);normNum*=den+nodes[j];}
  ok(dnum>0n&&normNum<=16n*P**12n*dnum);interp++;
 }
 // three actual lambda regimes; use arbitrary unit dyadic mantissas inside the separated ranges.
 let D=P**22n,ls=[P**(BigInt(ri(0,12))),P**(BigInt(ri(16,28))),P**(BigInt(ri(32,44)))];
 for(let i=0;i<3;i++){
  let dn=1n,nn=1n;for(let j=0;j<3;j++)if(i!==j){let gap=abs(ls[i]-ls[j]);ok(gap*2n*P**6n>=D);dn*=gap;nn*=D+ls[j];}
  ok(nn<=16n*P**56n*dn);interp++;
 }
}
console.log(JSON.stringify({blocks,sourceSigns,sourceInside,recoveries,interp,assertions},null,2));
