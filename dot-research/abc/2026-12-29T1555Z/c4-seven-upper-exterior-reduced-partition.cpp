// Independent fast integer interval checker for the compressed C4 residual type.
// Exact directed grid arithmetic. Any overflow exits nonzero; no floating point.
#include <bits/stdc++.h>
using namespace std;
using Z=__int128_t;using UZ=__uint128_t;
const Z S=1000000000000LL;
Z add(Z a,Z b){Z c;if(__builtin_add_overflow(a,b,&c))throw runtime_error("add overflow");return c;}
Z sub(Z a,Z b){Z c;if(__builtin_sub_overflow(a,b,&c))throw runtime_error("sub overflow");return c;}
Z neg(Z a){return sub(0,a);}
Z mul(Z a,Z b){Z c;if(__builtin_mul_overflow(a,b,&c))throw runtime_error("mul overflow");return c;}
Z absz(Z a){return a>=0?a:neg(a);}
Z fd(Z a,Z b){if(!b)throw runtime_error("division zero");if(a==numeric_limits<Z>::min()&&b==-1)throw runtime_error("div overflow");Z q=a/b,r=a%b;if(r&&((r>0)!=(b>0)))q=sub(q,1);return q;}
Z cd(Z a,Z b){return neg(fd(neg(a),b));}
Z sqrti(Z a){
 if(a<0)throw runtime_error("sqrt negative");
 UZ n=(UZ)a;if(!n)return 0;
 uint64_t hi=(uint64_t)(n>>64),lo=(uint64_t)n;
 int bits=hi?64+64-__builtin_clzll(hi):64-__builtin_clzll(lo);
 UZ x=(UZ)1<<((bits+1)/2);
 for(;;){UZ y=(x+n/x)/2;if(y>=x)break;x=y;}
 if(x>n/x||(x+1)<=n/(x+1))throw runtime_error("sqrt certificate failed");
 return (Z)x;
}
string str(Z x){if(x<0)return "-"+str(neg(x));string s;do{s.push_back('0'+x%10);x/=10;}while(x);reverse(s.begin(),s.end());return s;}
struct I {
 Z a,b;
 I(Z l,Z h):a(l),b(h){if(l>h)throw runtime_error("empty I");}
 I(long long n=0):a(mul(n,S)),b(a){}
 static I raw(Z q){return I(q,q);}
 I sq()const{Z aa=mul(a,a),bb=mul(b,b);return I(fd(a<=0&&b>=0?0:min(aa,bb),S),cd(max(aa,bb),S));}
 I rt()const{if(a<0)throw runtime_error("interval sqrt");return I(sqrti(mul(a,S)),add(sqrti(mul(b,S)),1));}
};
I P(Z x){return I::raw(x);}
I R(Z n,Z d=1){return I(fd(mul(n,S),d),cd(mul(n,S),d));}
I operator+(I x,I y){return I(add(x.a,y.a),add(x.b,y.b));}
I operator-(I x){return I(neg(x.b),neg(x.a));}
I operator-(I x,I y){return x+(-y);}
I operator*(I x,I y){Z a=mul(x.a,y.a),b=mul(x.a,y.b),c=mul(x.b,y.a),d=mul(x.b,y.b);return I(fd(min({a,b,c,d}),S),cd(max({a,b,c,d}),S));}
I operator/(I x,I y){if(y.a<=0&&y.b>=0)throw runtime_error("interval division zero");Z l=numeric_limits<Z>::max(),h=numeric_limits<Z>::min();for(Z a:{x.a,x.b})for(Z b:{y.a,y.b}){Z n=mul(a,S);l=min(l,fd(n,b));h=max(h,cd(n,b));}return I(l,h);}
struct Box{array<array<Z,2>,5> v;};
I G,K,m,rho,gam,lam;Box init;
bool terminal_mode=false;long long terminal_calls=0,terminal_subnodes=0,terminal_accept=0,reduce_calls=0,reduce_nodes=0,reduce_accept=0;
const Z SLIM=S/100,FREEEXP=S/20;
int partIndex=0,partCount=1;Box wholeInit;
Z ub_hyper(Z a,Z b){I crit=1+1/(2*lam);auto f=[&](Z x){I v=P(x);return v-lam*(v-1).sq();};if(b<=crit.a)return f(b).b;if(a>=crit.b)return f(a).b;return (1+1/(4*lam)).b;}
Z ub_du(Z a,Z b){I crit=K/2;auto f=[&](Z x){I v=P(x);return m*v*(1-v/K);};if(b<=crit.a)return f(b).b;if(a>=crit.b)return f(a).b;return (m*K/4).b;}
Z ub_slack(Z a,Z b,Z ua){I crit=1+2*rho.sq();auto f=[&](Z x){I v=P(x);return rho.sq()*v-(v-1).sq()/4;};I v;if(b<=crit.a)v=f(b);else if(a>=crit.b)v=f(a);else v=rho.sq()*(1+rho.sq());return (v-rho.sq()*P(ua).sq()).b;}
bool empty(const Box& b){for(auto a:b.v)if(a[0]>a[1])return true;return false;}
struct TermData{I C,U,X,P,V;Z q0lo,q0hi,q6lo,Ehi,ell,Plo,cn,Lhi,Blo,Bhi,Flo,Fhi,q0H_global,q6H_global;};
bool boundary_admissible(I C,I U,I X){
 try{
  I pp=(C-X)/(C*X-2*C+1),ff=(X*(C-1)-2*C+2*U)/(X.sq()-2*U*X+C);
  I WW=(ff*(X.sq()+1)-pp-1/pp)/(2*(1+ff*X));
  if(pp.a<=0||ff.a<=0||(1-WW.sq()).a<=0||(C-U.sq()).a<=0)return false;
  I yy=1-U.sq()/C;if(yy.a<=0||C.a<=0)return false;
  I yc=yy.rt(),sc=C.rt(),L0=(1-2*U+C)/yc,rs=(1-C)/(sc*L0),ts=(U-C)/(sc*yc);
  I qs=(U*(1+ff*X)-C*(1+ff))/(sc*yc*(1+ff*X)),ws=rs*ts-1,ks=rs.sq()+ws.sq(),As=rs*(qs+ts)-1,Ms=As+ks,Zs=1+ks+2*ws,us=ks-ws.sq();
  return rs.b<0&&ks.a>0&&ks.b<Ms.a&&Ms.b<S&&us.a>0&&Zs.a>Ms.b;
 }catch(runtime_error const&){return false;}
}
char reduce_leaf(I C,I U,I X,array<array<Z,2>,3> const& b){
 try{
  I c1(b[0][0],b[0][1]),c5(b[1][0],b[1][1]),A(b[2][0],b[2][1]),D=1-c1,Ab=1+A;
  if(D.b<=0)return 'N';
  Z target=(G+1/G).sq().b;
  if(D.a>0&&(C-U.sq()).a>0&& (4+(C-D).sq()/(D*(C-U.sq()))).a>target)return 'N';
  I E=X*(C-1)-2*C+2*U,V=E-c5;if(V.b<=0)return 'N';
  if(D.a<=0||V.a<=0)return 0;
  I q6=X.sq()-2*U*X+C,f=V/q6,P0=C+1-2*U,Rt=(V+P0)/(C-X);
  I ap=Ab-Rt,bp=2*U*A+2*C-X*(C-1)+c5-X*Rt,cp=Ab*C;
  if(ap.b>=0)return 0;
  I disc=bp.sq()-4*ap*cp;if(disc.a<=0)return 0;
  I p=2*cp/(-bp+disc.rt()),W=(f*(X.sq()+D)-Ab*(p+D/p))/(2*(f*X+Ab));
  I SW=2*U*D-W*(C+D);
  for(I k:{D-W.sq(),C-U.sq(),f,p,C-X,X-2*U,D-p.sq(),C-p.sq(),P0,SW})if(k.a<=0)return 0;
  if(((C+D-2*U*W).sq()/((C-U.sq())*(D-W.sq()))).a>target)return 'N';
  I SA=C-D+(C*W-D*U)/p+(U-W)*p,WD=(f-Ab/p)/(2*(f*X+Ab)),SD=C-D+2*W.sq()-2*U*W+2*WD*SW;
  if(SA.a>0&&SD.a>0)return 'R';
  return 0;
 }catch(runtime_error const&){return 0;}
}
bool reduce_rec(I C,I U,I X,array<array<Z,2>,3> b,array<Z,3> caps,int dep,int& budget){
 ++reduce_nodes;if(++budget>64)return false;
 if(reduce_leaf(C,U,X,b))return true;
 if(dep>=10)return false;
 int a=-1;Z best=-1;
 for(int j=0;j<3;++j)if(caps[j]>0&&b[j][1]-b[j][0]>1){Z k=(P(b[j][1]-b[j][0])/P(caps[j])).b;if(k>best){a=j;best=k;}}
 if(a<0)return false;
 Z mid=(b[a][0]+b[a][1])/2;auto left=b,right=b;left[a][1]=mid;right[a][0]=mid;
 return reduce_rec(C,U,X,left,caps,dep+1,budget)&&reduce_rec(C,U,X,right,caps,dep+1,budget);
}
bool reduced_terminal(I C,I U,I X,Z c1,Z c5,Z A){
 if(min({c1,c5,A})<0)return true;
 if(max({c1,c5,A})>S/5||X.a<=2*U.b||X.b>=C.a)return false;
 ++reduce_calls;
 if(!boundary_admissible(C,U,X))return false;
 int budget=0;array<array<Z,2>,3>b={{{0,c1},{0,c5},{0,A}}};
 bool ok=reduce_rec(C,U,X,b,{c1,c5,A},0,budget);if(ok)++reduce_accept;return ok;
}

bool analytic_terminal(const TermData& q,Z c1,Z c2,Z c3,Z c4,Z c5,Z A0,Z L0){
 // Same analytic scalar signs as residual-analytic-terminal.md, evaluated directly
 // on this outward box and all seven nonnegative input intervals down to zero.
 try{
  I C=q.C,U=q.U,X=q.X, D=1-I(0,c1),L=1+I(0,L0),Ab=1+I(0,A0);
  if(X.sq().a<=C.b)return false;
  if(C.a<=S||X.a<=S||(C-U).a<=0)return false;
  I Bz=C-1+2*I(0,L0)*(C-U)+I(0,c2),Az=C*(I(0,c2)+I(0,L0)*(C+1-2*U));if(Bz.a<=0)return false;
  I disc=Bz.sq()-4*L*Az;if(disc.a<=0)return false;
  I delta=2*Az/(Bz+disc.rt()),z=C-delta;
  if((z-X).a<=0||z.a<=0)return false;
  I P0=z-2*U+C/z,E=X*(C-1)-2*C+2*U,q6=X.sq()-2*U*X+C,V=E-I(0,c5),f=V/q6;
  if(q6.a<=0||V.a<=0)return false;
  I T=X*(C-1)-2*C+z+C/z-I(0,c5)+I(0,L0)*P0,Rt=T/(z-X);
  I ap=Ab-Rt,bp=2*U*I(0,A0)+2*C-X*(C-1)+I(0,c5)-I(0,c4)-X*Rt,cp=Ab*C,dd=bp.sq()-4*ap*cp;
  if(ap.b>=0||dd.a<=0)return false;
  I p=2*cp/(-bp+dd.rt());
  if(p.a<=0||f.a<=0)return false;
  I W=(f*(X.sq()+D)-Ab*(p+D/p)-I(0,c3))/(2*(f*X+Ab));
  I S_W=2*U*D-W*(C+D),S_z=V+L*(X-2*U+2*C/z-C*X/z.sq());
  I S_A=C-D+(C*W-D*U)/p+(U-W)*p,WD=(f-Ab/p)/(2*(f*X+Ab));
  I S_D=C-D+2*W.sq()-2*U*W+2*WD*S_W;
  for(I k:{D-W.sq(),C-U.sq(),f,p,z-X,z.sq()-C,D-p.sq(),C-p.sq(),P0,S_W,S_z,S_A,S_D})if(k.a<=0)return false;
  // Zero input equality endpoint and source-domain check, all intervals outward.
  I pp=(C-X)/(C*X-2*C+1),ff=(X*(C-1)-2*C+2*U)/(X.sq()-2*U*X+C);
  I WW=(ff*(X.sq()+1)-pp-1/pp)/(2*(1+ff*X));
  if(pp.a<=0||ff.a<=0||(1-WW.sq()).a<=0||(C-U.sq()).a<=0)return false;
  I yy=1-U.sq()/C;if(yy.a<=0||C.a<=0)return false;
  I yc=yy.rt(),sc=C.rt(),L0s=(1-2*U+C)/yc,rs=(1-C)/(sc*L0s),ts=(U-C)/(sc*yc);
  I qs=(U*(1+ff*X)-C*(1+ff))/(sc*yc*(1+ff*X)),ws=rs*ts-1,ks=rs.sq()+ws.sq(),As=rs*(qs+ts)-1,Ms=As+ks,Zs=1+ks+2*ws,us=ks-ws.sq();
  return rs.b<0&&ks.a>0&&ks.b<Ms.a&&Ms.b<S&&us.a>0&&Zs.a>Ms.b;
 }catch(const runtime_error&){return false;}
}

// If every actual H shape in this subbox is impossible or in the independently
// certified explicit seven-input terminal region, this returns true.
bool terminal_h(const TermData& q,Z w0,Z w1,Z d0,Z d1,int depth,int& budget){
 ++terminal_subnodes;if(++budget>24)return false;
 I W(w0,w1),D(d0,d1);I y2=D-W.sq();if(y2.b<=0)return true;
 Z Yhi=P(y2.b).rt().b;
 if((2*(q.U*W+gam*q.V*I(0,Yhi))-(q.C+D)).b<0)return true;
 I q0=q.P.sq()+2*q.P*W+D,q6=q.X.sq()-2*q.X*W+D;
 if(q0.b<=0||q6.b<=0)return true;
 Z q0l=max<Z>(q.q0H_global,q0.a); // joint actual H energy lower.
 Z q6h=min(q6.b,q.q6H_global),Blo=q.Blo,Bhi=q.Bhi,Flo=q.Flo,Fhi=q.Fhi;
 if(q6h<=0)return true;
 if(q0l>0){
  for(int i=0;i<2;++i){
   Flo=max(Flo,(P(Blo)*P(q0l)/P(q6h)).a);
   if(Flo>=Fhi)return true;
   Bhi=min(Bhi,(P(Fhi)*P(q6h)/P(q0l)).b);
   if(Blo>Bhi)return true;
   if(q.q6lo>0){
    I n=P(Bhi)*P(q.q0hi)-P(q.ell)*P(q.Plo);
    Fhi=min(Fhi,(n/((1+P(q.ell))*P(q.q6lo))).b);
    Blo=max(Blo,(((1+P(q.ell))*P(Flo)*P(q.q6lo)+P(q.ell)*P(q.Plo))/P(q.q0hi)).a);
    if(Blo>Bhi||Flo>=Fhi)return true;
   }
  }
 }
 Z Ahi=max<Z>(0,(P(Bhi)*P(q.P.b)-1).b);
 Z c1=S-d0,c2=q.cn,c3=(P(Fhi)*P(q6h)-P(Blo)*P(q0l)).b;
 Z c4=(P(Bhi)*P(q.q0hi)-(1+P(q.ell))*P(Flo)*P(q.q6lo)-P(q.ell)*P(q.Plo)).b;
 Z c5=(P(q.Ehi)-P(Flo)*P(q.q6lo)).b;
 if(min({c1,c2,c3,c4,c5})<0)return true;
 Z mx=max({c1,c2,c3,c4,c5,Ahi,q.Lhi});
 if(mx<=SLIM&&q.C.a>=sub(R(49981863,10000000).b,FREEEXP)&&q.C.b<=add(R(19992747,4000000).a,FREEEXP)&&q.U.a>=sub(R(39294659,50000000).b,FREEEXP)&&q.U.b<=add(R(15717867,20000000).a,FREEEXP)&&q.X.a>=sub(R(79816527,25000000).b,FREEEXP)&&q.X.b<=add(R(63853237,20000000).a,FREEEXP))return true;
 if(mx<=S/10&&analytic_terminal(q,c1,c2,c3,c4,c5,Ahi,q.Lhi))return true;
 if(depth>=6)return false;
 if((w1-w0)*2>=d1-d0){
  Z mid=(w0+w1)/2;if(mid<=w0||mid>=w1)return false;
  return terminal_h(q,w0,mid,d0,d1,depth+1,budget)&&terminal_h(q,mid,w1,d0,d1,depth+1,budget);
 }else{
  Z mid=(d0+d1)/2;if(mid<=d0||mid>=d1)return false;
  return terminal_h(q,w0,w1,d0,mid,depth+1,budget)&&terminal_h(q,w0,w1,mid,d1,depth+1,budget);
 }
}
bool terminal_free(const array<Z,2>& C,const array<Z,2>& U,const array<Z,2>& x){
 // Exact free center enclosures from residual affine-transfer replay.
 return C[0]>=sub(R(49981863,10000000).b,FREEEXP)&&C[1]<=add(R(19992747,4000000).a,FREEEXP)
     && U[0]>=sub(R(39294659,50000000).b,FREEEXP)&&U[1]<=add(R(15717867,20000000).a,FREEEXP)
     && x[0]>=sub(R(79816527,25000000).b,FREEEXP)&&x[1]<=add(R(63853237,20000000).a,FREEEXP);
}

char bounds(Box& b){
 auto& C=b.v[0];auto& g=b.v[1];auto& x=b.v[2];auto& p=b.v[3];auto& U=b.v[4];
 Z dhCarry=0,wCarry=neg(S),whiCarry=S,q0Carry=0,q6Carry=1000*S;
 for(int it=0;it<5;++it){
  Z c0=C[0],c1=C[1],g0=g[0],g1=g[1],x0=x[0],x1=x[1],pl=p[0],ph=p[1],ul=U[0],uh=U[1];
  Z z0=max(((K*P(x0)+P(pl))/(K-1)).a,sub(c0,g1)),z1=sub(c1,g0);
  if(z0>z1)return 'D';
  C[0]=max(c0,add(z0,g0));g[1]=min(g1,sub(c1,z0));x[1]=min(x1,(m*P(z1)-P(pl)/K).b);p[1]=min(ph,((K-1)*P(z1)-K*P(x0)).b);
  if(empty(b))return 'D';
  c0=C[0];c1=C[1];g0=g[0];g1=g[1];x0=x[0];x1=x[1];pl=p[0];ph=p[1];ul=U[0];uh=U[1];
  z0=max(((K*P(x0)+P(pl))/(K-1)).a,sub(c0,g1));z1=sub(c1,g0);
  if(z0>z1)return 'D';
  Z u2=ub_hyper(c0,c1);if(u2<0)return 'U';
  Z ub=P(u2).rt().b;uh=min(uh,ub);ul=max(ul,neg(ub));U[1]=uh;U[0]=ul;if(uh<ul)return 'U';
  Z e0hi=numeric_limits<Z>::min();for(Z xx:x)for(Z cc:C)e0hi=max(e0hi,(P(xx)*(P(cc)-1)-2*P(cc)).b);Z e=add(e0hi,mul(2,uh));if(e<=0)return 'E';
  auto zpart=[&](Z cc){I v;if(mul(z1,z1)<=mul(cc,S)){I zz=P(z1);v=zz+P(cc)/zz;}else if(mul(z0,z0)>=mul(cc,S)){I zz=P(z0);v=zz+P(cc)/zz;}else v=2*P(cc).rt();return (P(x0)*(P(cc)-1)-2*P(cc)+v).a;};
  Z Zlo=max<Z>(0,min(zpart(c0),zpart(c1))),span=sub(z1,x0);if(span<=0)return 'D';I coef=(K-1)*P(span);
  if((coef*P(e)-P(add(x0,pl))*P(Zlo)).b<=0)return 'F';
  if(Zlo>0){ph=min(ph,(coef*P(e)/P(Zlo)-P(x0)).b);p[1]=ph;}
  ul=max(ul,((P(add(x0,pl))*P(Zlo)/coef-P(e0hi))/2).a);U[0]=ul;if(ph<pl||ul>uh)return 'F';
  Z lamlo=(P(c0)/K).a,ua=max<Z>({0,ul,neg(uh)}),umab=max(absz(ul),absz(uh));
  Z Vhi=P(max<Z>(0,(P(c1)-P(ua).sq()).b)).rt().b,Rhi=(rho*P(Vhi)).b;
  Z dn=max<Z>(0,((P(c0)+P(Rhi).sq()).rt()-P(Rhi)).a),dh=max({lamlo,P(dn).sq().a,dhCarry});if(dh>S)return 'B';
  Z duhi=P(max<Z>(0,ub_du(c0,c1))).rt().b,q=sub(ul,duhi),w;
  if(q>=0){if(ul<=0||P(ul).sq().b<=(m*P(c0)).a)w=(P(q)/(P(c1)/K)).a;else w=q;}else w=(P(q)/P(lamlo)).a;
  w=max(neg(S),w);Z whi=S;
  Z Vlo2=max((P(c0)-P(umab).sq()).a,(lam*(P(c0)-1).sq()).a);
  if((gam.sq()*P(Vlo2)).a>S){
   Z slack=ub_slack(c0,c1,ua);if(slack<0)return 'B';
   Z rt=P(slack).rt().b,d2lo=(P(c0)+rho.sq()*P(Vlo2)).a,d2hi=(P(c1)+rho.sq()*P(Vhi).sq()).b;
   Z aUlo=min(((P(c0)+1)*P(ul)/2).a,((P(c1)+1)*P(ul)/2).a);
   Z aUhi=max(((P(c0)+1)*P(uh)/2).b,((P(c1)+1)*P(uh)/2).b);
   Z diff=(gam*P(Vhi)*P(rt)).b,num=sub(aUlo,diff);
   w=max(w,(P(num)/P(num>=0?d2hi:d2lo)).a);
   Z num2=add(aUhi,diff);whi=min(S,(P(num2)/P(num2>=0?d2lo:d2hi)).b);
  }
  w=max(w,wCarry);whi=min(whi,whiCarry);if(w>whi)return 'B';
  Z q6lo=max((P(Vlo2)+P(max<Z>({0,sub(x0,uh),sub(ul,x1)})).sq()).a,add(add(P(x0).sq().a,min((-2*P(uh)*P(x0)).a,(-2*P(uh)*P(x1)).a)),c0));
  Z q6hi=add(max((P(x0).sq()-2*P(ul)*P(x0)).b,(P(x1).sq()-2*P(ul)*P(x1)).b),c1);
  Z q0lo=max((P(Vlo2)+P(max<Z>({0,add(pl,ul),neg(add(ph,uh))})).sq()).a,add(add(P(pl).sq().a,min((2*P(ul)*P(pl)).a,(2*P(ul)*P(ph)).a)),c0));
  Z q0hi=add(max((P(pl).sq()+2*P(uh)*P(pl)).b,(P(ph).sq()+2*P(uh)*P(ph)).b),c1);
  Z q0Hbase=add(P(pl).sq().a,min((2*P(w)*P(pl)).a,(2*P(w)*P(ph)).a));
  Z q6Hbase=add(P(x1).sq().b,max((-2*P(w)*P(x0)).b,(-2*P(w)*P(x1)).b));
  I cr0=I(ul,uh)*I(sub(x0,ph),sub(x1,pl));
  Z dotup=sub(add((P(ph)*P(x1)).b,cr0.b),c0),dotlo=sub(add((P(pl)*P(x0)).a,cr0.a),c1);
  Z sin2=S,dabs=max<Z>({0,neg(dotup),dotlo});
  if(dabs>0&&q0hi>0&&q6hi>0)sin2=min(S,(1-P(dabs).sq()/(P(q0hi)*P(q6hi))).b);
  if(sin2<0)return 'B';
  Z M=min(K.b,((1+rho.sq()*P(sin2)).rt()+rho*P(sin2).rt()).sq().b);
  optional<Z> RH;
  if(q6lo>0&&add(q0Hbase,dh)>0){RH=max((P(add(q6Hbase,dh))/P(add(q0Hbase,dh))).b,(P(add(q6Hbase,S))/P(add(q0Hbase,S))).b);M=min(M,(P(q0hi)*P(*RH)/P(q6lo)).b);}
  if(q0lo>0&&q0hi>0&&Vlo2>0){
   I Vi(P(Vlo2).rt().a,Vhi),Q0(q0lo,q0hi),XP(add(x0,pl),add(x1,ph));
   I cr=I(neg(dotup),neg(dotlo))/Q0,ci=gam*Vi*XP/Q0,rad=rho*Vi*XP/Q0,LL=(cr.sq()+ci.sq()).rt();
   if(LL.a<=0)throw runtime_error("zero image center");
   I fr=cr*(1+rad/LL),mod=(LL+rad).sq(),test=I(x0,x1).sq()-1+2*(I(x0,x1)*I(pl,ph)+1)*fr+(I(pl,ph).sq()-1)*mod;
   if(test.a>0&&q6lo>0&&add(q0Hbase,S)>0){Z RH2=(P(add(q6Hbase,S))/P(add(q0Hbase,S))).b;RH=RH?min(*RH,RH2):RH2;M=min(M,(P(q0hi)*P(RH2)/P(q6lo)).b);}
  }
  coef=P(sub(M,S))*P(span);
  if(M<=S||(coef*P(e)-P(add(x0,pl))*P(Zlo)).b<=0)return 'M';
  I aa=P(sub(M,S))*P(e);
  g[1]=min({g[1],(P(sub(c1,x0))-P(add(x0,pl))*P(Zlo)/aa).b,(P(sub(c1,x0))-P(add(x0,pl))/P(sub(M,S))).b});
  x[1]=min(x[1],((aa*P(z1)-P(pl)*P(Zlo))/(aa+P(Zlo))).b);
  if(x[0]>x[1]||g[0]>g[1])return 'M';
  U[0]=max(ul,((P(add(x0,pl))*P(Zlo)/coef-P(e0hi))/2).a);
  if(Zlo>0)p[1]=min(ph,(coef*P(e)/P(Zlo)-P(x0)).b);
  if(empty(b))return 'M';
  Z Hmax=(K*P(e)).b;if(q6lo>0)Hmax=min(Hmax,(P(e)*P(min(add(q6Hbase,S),q6Carry))/P(q6lo)).b);
  if(Hmax<=0)return 'B';if(q0lo<=0)throw runtime_error("q0 lower not positive");
  Z bnorm=max<Z>(0,((P(q0lo)+P(Rhi).sq()).rt()-P(Rhi)).a),q0Hlo=max({add(q0Hbase,dh),P(bnorm).sq().a,q0Carry});
  I eta=1-P(Rhi)/(P(q0lo)+P(Rhi).sq()).rt();
  if(eta.a>0&&(eta*gam*P(Vlo2).rt()).a>S)q0Hlo=max(q0Hlo,add(q0Hbase,S));
  p[0]=max({pl,(P(q0lo)/(P(M)*P(e))).a,(P(q0Hlo)/P(Hmax)).a});if(p[0]>p[1])return 'H';pl=p[0];
  Z Bhi=min((P(Hmax)/P(q0Hlo)).b,(P(M)*P(e)/P(q0lo)).b);
  if(RH&&q6lo>0)Bhi=min(Bhi,(P(e)*P(*RH)/P(q6lo)).b);
  if(Bhi<=0)return 'H';p[0]=max(p[0],(1/P(Bhi)).a);pl=p[0];if(pl>p[1])return 'H';
  Z Ahi=max<Z>(0,(P(ph)*P(Bhi)-1).b);if((P(Bhi)*P(ph)).b<=S)return 'H';
  bool late=(mul(2,z0)>=add(c1,S));
  Z cn=late?((1-1/P(z1))*P(g1)).b:((P(c1)-1).sq()/(4*P(z0))).b;
  Z Plo=max<Z>({0,(P(z0)-2*P(uh)+P(c0)/P(z1)).a,(2*P(c0).rt()-2*P(uh)).a});
  optional<Z> D1;Z Lhi=0,rest=0,Bnum=0;
  if(Plo>0){
   Lhi=(P(cn)/P(Plo)).b;Z Dhi=((1+P(Lhi))/P(z0)).b,siglo=(P(z0)/P(c1)).a;
   if(siglo>Dhi&&Dhi<S){
    D1=(P(sub(siglo,Dhi))*P(sub(S,Dhi))).a;
    rest=(P(Ahi)/P(dh)+2*P(add(Bhi,Dhi))*P(max<Z>({0,(P(uh)/P(c0)).b,(P(whi)/P(dh)).b}))).b;
    Bnum=((P(Bhi)+1)*(P(Bhi)+P(c1)/P(z0))).b;
    Z den=(P(*D1)-P(Lhi)*P(rest)).a;
    if(den>0){Ahi=min(Ahi,(P(Lhi)*P(Bnum)/P(den)).b);Bhi=min(Bhi,((1+P(Ahi))/P(pl)).b);}
   }
  }
  Z ell=(P(add(x0,pl))/P(span)).a;if(ell>=M-S)return 'L';
  Z T0lo=(P(M)*P(ell)*P(Plo)/P(sub(sub(M,S),ell))).a,BQ=(P(Bhi)*P(q0hi)).b;if(T0lo>=BQ)return 'X';
  if(D1)for(int ii=0;ii<2;++ii){
   Z Blo=(P(T0lo)/P(q0hi)).a,Alo=max<Z>(0,(P(pl)*P(Blo)-1).a);
   Z Llo=(P(*D1)*P(Alo)/(P(Bnum)+P(Alo)*P(rest))).a;
   if(Llo>Lhi)return 'X';
   if(late){g[0]=max(g[0],(P(Llo)*P(Plo)/(1-1/P(z1))).a);if(g[0]>g[1])return 'X';}
   T0lo=(P(M)*P(ell)*P(Plo)*(1+P(Llo))/P(sub(sub(M,S),ell))).a;if(T0lo>=BQ)return 'X';
  }
  // Joint H-ball / lower-ratio Apollonius disk intersection.
  if(q6lo>0){
   Z Blo=max((1/P(ph)).a,(P(T0lo)/P(q0hi)).a);
   Z Fhi=min((P(e)/P(q6lo)).b,((P(Bhi)*P(q0hi)-P(ell)*P(Plo))/((1+P(ell))*P(q6lo))).b);
   if(Fhi<=0||Blo>Bhi)return 'J';
   Z Rlo=(P(Blo)/P(Fhi)).a;
   if(Rlo>5*S && c1-c0<=S/10 && uh-ul<=S/10 && x1-x0<=S/10 && cn<=S/5){
    I RR=P(Rlo),Jx=-(I(x0,x1)+RR*I(pl,ph))/(RR-1),RA=RR.rt()*I(add(x0,pl),add(x1,ph))/(RR-1);
    I BY=gam*I(P(Vlo2).rt().a,Vhi),BX(ul,uh);
    Z distlo=((BX-Jx).sq()+BY.sq()).a;
    for(int kk:{24,26,28}){
     I l=R(kk,40),cx=l*BX+(1-l)*Jx,cy=l*BY;
     Z rad2=(l*P(Rhi).sq()+(1-l)*P(RA.b).sq()-l*(1-l)*P(distlo)).b;
     if(rad2<0)return 'J';
     Z rad=P(rad2).rt().b;
     Z Dnorm=max<Z>(0,((cx.sq()+cy.sq()).rt()-P(rad)).a);
     dhCarry=max(dhCarry,P(Dnorm).sq().a);
     Z Q0norm=max<Z>(0,(((cx+I(pl,ph)).sq()+cy.sq()).rt()-P(rad)).a);
     q0Carry=max(q0Carry,P(Q0norm).sq().a);
     Z Q6norm=(((cx-I(x0,x1)).sq()+cy.sq()).rt()+P(rad)).b;
     q6Carry=min(q6Carry,P(Q6norm).sq().b);wCarry=max(wCarry,sub(cx.a,rad));whiCarry=min(whiCarry,add(cx.b,rad));
    }
    if(dhCarry>S||wCarry>whiCarry)return 'J';
   }
   if(terminal_mode&&it==4&&Plo>0&&q6lo>0&&c1-c0<=S/20&&uh-ul<=S/20&&x1-x0<=S/20){
    Z hq6hi0=min(add(q6Hbase,S),q6Carry),hq0lo0=max(q0Hlo,q0Carry);
    if(hq6hi0<=0)return 'H';
    Z Flo0=(P(Blo)*P(hq0lo0)/P(hq6hi0)).a;if(RH&&*RH>0)Flo0=max(Flo0,(P(Blo)/P(*RH)).a);
    if(Flo0>=Fhi)return 'H';
    Z c1cap=S-max(dh,dhCarry),c5cap=(P(e)-P(Flo0)*P(q6lo)).b;
    if(reduced_terminal(I(c0,c1),I(ul,uh),I(x0,x1),c1cap,c5cap,Ahi))return 'R';
   }
   if(terminal_mode&&it==4&&Plo>0&&cn<=S/20&&Lhi<=S/20&&late&&P(x0).sq().a>c1&&c1-c0<=S/100&&uh-ul<=S/100&&x1-x0<=S/100){
    Z hq6hi=min(add(q6Hbase,S),q6Carry),hq0lo=max(q0Hlo,q0Carry);
    if(hq6hi<=0)return 'H';
    Z Flo=(P(Blo)*P(hq0lo)/P(hq6hi)).a;
    if(RH&&*RH>0)Flo=max(Flo,(P(Blo)/P(*RH)).a);
    if(Flo>=Fhi)return 'H';
    TermData q{I(c0,c1),I(ul,uh),I(x0,x1),I(pl,ph),I(P(Vlo2).rt().a,Vhi),q0lo,q0hi,q6lo,e,ell,Plo,cn,Lhi,Blo,Bhi,Flo,Fhi,hq0lo,hq6hi};
    int budget=0;++terminal_calls;
    if(terminal_h(q,max(w,wCarry),min(whi,whiCarry),max(dh,dhCarry),S,0,budget)){++terminal_accept;return 'Q';}
   }
  }
 }
 return 0;
}
long long nodes=0;int depth=0;map<char,long long> types;string tree;
void rec(Box b,int d){
 ++nodes;depth=max(depth,d);
 if(nodes%100000==0)cerr<<"PROGRESS "<<nodes<<" "<<depth<<" terminal "<<terminal_calls<<"/"<<terminal_accept<<" Hsub "<<terminal_subnodes<<" reduced "<<reduce_calls<<"/"<<reduce_accept<<" Rsub "<<reduce_nodes<<"\n";
 char tag=bounds(b);if(tag){++types[tag];tree.push_back(tag);return;}
 if(d>=72 || nodes>=2000000){cerr<<"UNRESOLVED "<<d;for(auto a:b.v)cerr<<" ["<<str(a[0])<<","<<str(a[1])<<"]";cerr<<"\n";throw runtime_error("bounded search unresolved");}
 int a=0;Z key=-1;
 for(int j=0;j<5;++j){const long long wt[5]={2,1,2,8,2};Z k=fd(mul(sub(b.v[j][1],b.v[j][0]),1000000000000000LL*wt[j]),sub(wholeInit.v[j][1],wholeInit.v[j][0]));if(k>key){key=k;a=j;}}
 Z lo=b.v[a][0],hi=b.v[a][1],mid=fd(add(lo,hi),2);if(!(lo<mid&&mid<hi))throw runtime_error("grid unsplittable");
 tree.push_back('0'+a);Box left=b,right=b;left.v[a][1]=mid;right.v[a][0]=mid;rec(left,d+1);rec(right,d+1);
}
int main(int argc,char** argv){
 try{
  Z gn=47,gd=20;if(argc>2){gn=stoll(argv[1]);gd=stoll(argv[2]);}terminal_mode=argc>3;if(argc>5){partIndex=stoi(argv[4]);partCount=stoi(argv[5]);if(partIndex<0||partIndex>=partCount)throw runtime_error("partition index");}
  G=R(gn,gd);K=G.sq();m=1-1/K;rho=(G-1/G)/2;gam=(G+1/G)/2;lam=K/(K-1).sq();
  init.v={{{(K/(K-1)).a,K.b},{0,(K-1).b},{S,(K-1).b},{0,((K-1)*K-K).b},{neg(G.b),G.b}}};
  wholeInit=init;Z c_a=init.v[0][0],c_b=init.v[0][1],wid=c_b-c_a;init.v[0][0]=c_a+fd(mul(wid,partIndex),partCount);init.v[0][1]=c_a+fd(mul(wid,partIndex+1),partCount);
  rec(init,0);cout<<"{\"part\":["<<partIndex<<","<<partCount<<"],\"G\":["<<str(G.a)<<","<<str(G.b)<<"],\"scale\":"<<str(S)<<",\"nodes\":"<<nodes<<",\"leaves\":"<<(nodes+1)/2<<",\"depth\":"<<depth<<",\"types\":{";
  bool first=true;for(auto [k,v]:types){if(!first)cout<<",";first=false;cout<<"\""<<k<<"\":"<<v;}cout<<"},\"terminalCalls\":"<<terminal_calls<<",\"terminalAccept\":"<<terminal_accept<<",\"terminalSubnodes\":"<<terminal_subnodes<<",\"reducedCalls\":"<<reduce_calls<<",\"reducedAccept\":"<<reduce_accept<<",\"reducedSubnodes\":"<<reduce_nodes<<",\"treePrefix\":\""<<tree<<"\"}\n";return 0;
 }catch(exception const&e){cerr<<"FAILED "<<e.what()<<" nodes "<<nodes<<" depth "<<depth<<"\n";return 1;}
}
