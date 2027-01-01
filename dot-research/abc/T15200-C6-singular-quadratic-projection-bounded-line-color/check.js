// Exact bounded controls for pair-selection crossing contradictions.
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const s=Math.sign,det=(e,f)=>e[0]*f[1]-e[1]*f[0],dot=(e,f)=>e[0]*f[0]+e[1]*f[1],mul=(e,t)=>[e[0]*t,e[1]*t];
const E=[];for(let x=-2;x<=2;x++)for(let y=0;y<=2;y++)if(y>0||y===0&&x>0)E.push([x,y]);
let counts={definite:0,rankOne:0,indefinite:0},sameSignControls={definite:0,rankOne:0,indefinite:0};
function outsiderSign(e,f,l,r,h,type){
  const val=p=>{
    let F=det(e,p),G;
    if(type==="definite")G=dot(e,p)-h*dot(e,e);
    else if(type==="rankOne")G=p[1]-h*e[1];
    else G=e[0]*p[1]+e[1]*p[0]-2*e[0]*e[1]*h;
    return s(F*G);
  };
  const a=val(mul(f,-l)),b=val(mul(f,r));return a!==0&&a===b?a:0;
}
for(const e of E)for(const f of E){
  if(det(e,f)===0)continue;
  for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let m=1;m<=3;m++)for(let n=1;n<=3;n++)for(const side of [-1,1]){
    let h=side===1?-a-1:b+1,k=side===1?-m-1:n+1;
    const sector=e[0]>0?0:1,fs=f[0]>0?0:1;
    if(sector===fs){
      assert(dot(e,f)>0,"definite acute sector");
      counts.definite++;
      let x=outsiderSign(e,f,m,n,h,"definite"),y=outsiderSign(f,e,a,b,k,"definite");
      assert(!(x&&y),"definite same side crossing impossible");
      sameSignControls.definite+=Number(Boolean(x||y));
    }
    if(e[1]!==0&&f[1]!==0){
      counts.rankOne++;
      let x=outsiderSign(e,f,m,n,h,"rankOne"),y=outsiderSign(f,e,a,b,k,"rankOne");
      assert(!(x&&y),"rank-one same side crossing impossible");
      sameSignControls.rankOne+=Number(Boolean(x||y));
    }
    // Indefinite orientation by increasing x. Here use direction list with x>0;
    // reflected negative slopes are tested separately below.
    for(const sign of [-1,1])if(e[0]>0&&f[0]>0&&e[1]>0&&f[1]>0){
      const ee=[e[0],sign*e[1]],ff=[f[0],sign*f[1]];
      counts.indefinite++;
      const x=outsiderSign(ee,ff,m,n,h,"indefinite"),y=outsiderSign(ff,ee,a,b,k,"indefinite");
      assert(!(x&&y&&x===y),"indefinite same product sign crossing impossible");
      sameSignControls.indefinite+=Number(Boolean(x&&y));
    }
  }
}
const example=[outsiderSign([1,1],[1,3],10,1,-18,"indefinite"),outsiderSign([1,3],[1,1],17,1,-11,"indefinite")];assert(example[0]===1&&example[1]===-1,"crossing allowed with opposite support signs");
console.log(JSON.stringify({directions:E.length,counts,sameSignControls,indefiniteOppositeSignCrossing:example},null,2));
