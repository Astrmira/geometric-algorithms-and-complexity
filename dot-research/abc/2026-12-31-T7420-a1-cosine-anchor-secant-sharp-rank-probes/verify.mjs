function replay(){
 function ck(x,m){if(!x)throw Error(m)}
 let bank=[];for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++)if(a*a+b*b+c*c+d*d===25)bank.push([a,b,c,d]);
 let groups=new Map;for(let q of bank){let A=3*q[0]+4*q[1],B=4*q[0]+3*q[1],x=(4*B-3*A)/7,y=(4*A-3*B)/7;ck(x===q[0]&&y===q[1],'anchor solve');let k=[x,y].join(',');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q)}
 let S={stock:bank.length,anchorGroups:groups.size,pairTests:0,integerTriples:0,universalWins:0,extraVsMarginals:0,actualSharpMin:0,actualSharpMax:0,rankLowerFamilies:0,nearVsFarSurvivorReads:0};
 for(let Q of groups.values()){let u=Q[0],energy=25-u[0]**2-u[1]**2;
 for(let i=0;i<bank.length;i++)for(let j=0;j<bank.length;j++)if(i!==j){let p=bank[i],r=bank[j],D=p.map((v,k)=>v-r[k]),base=u[0]*D[0]+u[1]*D[1],tail2=energy*(D[2]**2+D[3]**2),cert=base>0&&base**2>tail2;S.pairTests++;if(cert){S.universalWins++;
 // Exact comparator for base > sqrt(energy*normP²) + sqrt(energy*normR²).
 let x=energy*(p[2]**2+p[3]**2),y=energy*(r[2]**2+r[3]**2),diff=base**2-x-y;let separate=base>0&&diff>0&&diff**2>4*x*y;if(!separate)S.extraVsMarginals++}
 let sharpMin=false,sharpMax=false;for(let q of Q){S.integerTriples++;let delta=q.reduce((sum,z,k)=>sum+z*D[k],0),res=delta-base;
 ck(res**2<=tail2,'secant envelope');if(cert)ck(delta>0,'certificate');if(res<=0&&res**2===tail2)sharpMin=true;if(res>=0&&res**2===tail2)sharpMax=true}
 if(sharpMin)S.actualSharpMin++;if(sharpMax)S.actualSharpMax++}}
 for(let k=1;k<=12;k++){let r=k*k+1,den=5*k,a=4*k,b=3;ck(a*a+(r-1)*b*b===den*den,'norm');ck(den*den-a*a<a*a,'one certificate');S.rankLowerFamilies++;
 for(let j=0;j<r;j++){let near=Array(r).fill(b),far=Array(r).fill(b);near[j]=a;far[j]=-a;ck(Math.max(...near)===near[j]&&far[j]<Math.max(...far),'winner changes');for(let t=0;t<r;t++)if(j!==t){ck(near[t]===far[t],'same miss');S.nearVsFarSurvivorReads++}}}
 return S
}
console.log(JSON.stringify(replay(),null,2));
