"use strict";
function g(a,b){while(b){let t=a%b;a=b;b=t}return a}
let bn=1728n,bd=2197n,cn=667n,cd=500n,n=bd*cd,d=bn*cn*4000n,k=g(n,d);n/=k;d/=k;if(n*5000n<=d)throw Error("lower bound too small");console.log(JSON.stringify({c:"667/500",B:"1728/2197",lower:n.toString()+"/"+d.toString(),strictlyGreaterThan:"1/5000"}));
