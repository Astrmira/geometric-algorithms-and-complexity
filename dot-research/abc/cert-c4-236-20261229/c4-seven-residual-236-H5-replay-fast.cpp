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
Z ub_hyper(Z a,Z b){I crit=1+1/(2*lam);auto f=[&](Z x){I v=P(x);return v-lam*(v-1).sq();};if(b<=crit.a)return f(b).b;if(a>=crit.b)return f(a).b;return (1+1/(4*lam)).b;}
Z ub_du(Z a,Z b){I crit=K/2;auto f=[&](Z x){I v=P(x);return m*v*(1-v/K);};if(b<=crit.a)return f(b).b;if(a>=crit.b)return f(a).b;return (m*K/4).b;}
Z ub_slack(Z a,Z b,Z ua){I crit=1+2*rho.sq();auto f=[&](Z x){I v=P(x);return rho.sq()*v-(v-1).sq()/4;};I v;if(b<=crit.a)v=f(b);else if(a>=crit.b)v=f(a);else v=rho.sq()*(1+rho.sq());return (v-rho.sq()*P(ua).sq()).b;}
bool empty(const Box& b){for(auto a:b.v)if(a[0]>a[1])return true;return false;}
char bounds(Box& b){
 auto& C=b.v[0];auto& g=b.v[1];auto& x=b.v[2];auto& p=b.v[3];auto& U=b.v[4];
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
  Z dn=max<Z>(0,((P(c0)+P(Rhi).sq()).rt()-P(Rhi)).a),dh=max(lamlo,P(dn).sq().a);if(dh>S)return 'B';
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
  if(w>whi)return 'B';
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
  Z Hmax=(K*P(e)).b;if(q6lo>0)Hmax=min(Hmax,(P(e)*P(add(q6Hbase,S))/P(q6lo)).b);
  if(Hmax<=0)return 'B';if(q0lo<=0)throw runtime_error("q0 lower not positive");
  Z bnorm=max<Z>(0,((P(q0lo)+P(Rhi).sq()).rt()-P(Rhi)).a),q0Hlo=max(add(q0Hbase,dh),P(bnorm).sq().a);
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
 }
 return 0;
}
long long nodes=0;int depth=0;map<char,long long> types;string tree;
void rec(Box b,int d){
 ++nodes;depth=max(depth,d);
 if(nodes%100000==0)cerr<<"PROGRESS "<<nodes<<" "<<depth<<"\n";
 char tag=bounds(b);if(tag){++types[tag];tree.push_back(tag);return;}
 if(d>=72)throw runtime_error("depth unresolved");
 int a=0;Z key=-1;
 for(int j=0;j<5;++j){Z k=fd(mul(sub(b.v[j][1],b.v[j][0]),1000000000000000LL),sub(init.v[j][1],init.v[j][0]));if(k>key){key=k;a=j;}}
 Z lo=b.v[a][0],hi=b.v[a][1],mid=fd(add(lo,hi),2);if(!(lo<mid&&mid<hi))throw runtime_error("grid unsplittable");
 tree.push_back('0'+a);Box left=b,right=b;left.v[a][1]=mid;right.v[a][0]=mid;rec(left,d+1);rec(right,d+1);
}
int main(int argc,char** argv){
 try{
  Z gn=47,gd=20;if(argc>2){gn=stoll(argv[1]);gd=stoll(argv[2]);}
  G=R(gn,gd);K=G.sq();m=1-1/K;rho=(G-1/G)/2;gam=(G+1/G)/2;lam=K/(K-1).sq();
  init.v={{{(K/(K-1)).a,K.b},{0,(K-1).b},{S,(K-1).b},{0,((K-1)*K-K).b},{neg(G.b),G.b}}};
  rec(init,0);cout<<"{\"G\":["<<str(G.a)<<","<<str(G.b)<<"],\"scale\":"<<str(S)<<",\"nodes\":"<<nodes<<",\"leaves\":"<<(nodes+1)/2<<",\"depth\":"<<depth<<",\"types\":{";
  bool first=true;for(auto [k,v]:types){if(!first)cout<<",";first=false;cout<<"\""<<k<<"\":"<<v;}cout<<"},\"treePrefix\":\""<<tree<<"\"}\n";return 0;
 }catch(exception const&e){cerr<<"FAILED "<<e.what()<<" nodes "<<nodes<<" depth "<<depth<<"\n";return 1;}
}
