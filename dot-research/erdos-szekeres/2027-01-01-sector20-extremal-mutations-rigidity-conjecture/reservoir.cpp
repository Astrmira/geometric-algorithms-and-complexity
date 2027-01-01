#include <bits/stdc++.h>
using namespace std;
using ll=long long;using I=__int128_t;
I ai(I x){return x<0?-x:x;}
I gcdI(I a,I b){a=ai(a);b=ai(b);while(b){I t=a%b;a=b;b=t;}return a;}
string str(I x){if(x==0)return "0";bool n=x<0;x=ai(x);string s;while(x){s+=char('0'+x%10);x/=10;}if(n)s+='-';reverse(s.begin(),s.end());return s;}
struct P{ll x,y;};struct Q{I x,y,w;};struct Line{ll a,b,c;bool operator<(const Line&o)const{return tie(a,b,c)<tie(o.a,o.b,o.c);}};
Line norm(ll a,ll b,ll c){ll g=std::gcd(std::gcd(llabs(a),llabs(b)),llabs(c));a/=g;b/=g;c/=g;if(a<0||(a==0&&b<0))a=-a,b=-b,c=-c;return{a,b,c};}
using V=tuple<ll,ll,ll>;
V vertex(Line l,Line m){
 I X=I(l.b)*m.c-I(l.c)*m.b,Y=I(l.c)*m.a-I(l.a)*m.c,W=I(l.a)*m.b-I(l.b)*m.a;
 if(W<0)X=-X,Y=-Y,W=-W;I g=gcdI(gcdI(X,Y),W);X/=g;Y/=g;W/=g;
 assert(ai(X)<LLONG_MAX&&ai(Y)<LLONG_MAX&&W<LLONG_MAX);
 return{ll(X),ll(Y),ll(W)};
}
using Dir=pair<ll,ll>;
int half(Dir d){return d.second>0||(d.second==0&&d.first>0)?0:1;}
I cross(Dir a,Dir b){return I(a.first)*b.second-I(a.second)*b.first;}
struct DH{bool operator()(Dir a,Dir b)const{return half(a)!=half(b)?half(a)<half(b):cross(a,b)>0;}};
struct Hash{size_t operator()(const array<uint64_t,4>&a)const{uint64_t h=0x9e3779b97f4a7c15ULL;for(auto x:a){x^=x>>30;x*=0xbf58476d1ce4e5b9ULL;x^=x>>27;x*=0x94d049bb133111ebULL;x^=x>>31;h^=x+0x9e3779b97f4a7c15ULL+(h<<6)+(h>>2);}return h;}};
vector<P>P0;int n;int old[32][32][32];int SG[32][32][32];
int sign(I x){return (x>0)-(x<0);}
int cmpx(int i,int j,const Q&q){if(i==j)return 0;if(i==n)return sign(q.x-I(P0[j].x)*q.w);if(j==n)return -cmpx(j,i,q);return sign(I(P0[i].x)-P0[j].x);}
int cmpy(int i,int j,const Q&q){if(i==j)return 0;if(i==n)return sign(q.y-I(P0[j].y)*q.w);if(j==n)return -cmpy(j,i,q);return sign(I(P0[i].y)-P0[j].y);}
void fillS(const Q&q){
 memcpy(SG,old,sizeof(SG));
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){
  I x=q.x-I(P0[i].x)*q.w,y=q.y-I(P0[i].y)*q.w;
  int s=sign(I(P0[j].x-P0[i].x)*y-I(P0[j].y-P0[i].y)*x);assert(s);
  SG[i][j][n]=SG[j][n][i]=SG[n][i][j]=s;
  SG[j][i][n]=SG[i][n][j]=SG[n][j][i]=-s;
 }
}
bool longcup(const vector<int>&J,int s,int lim){
 int dp[32][32]={};int N=J.size();
 for(int j=1;j<N;j++)for(int i=0;i<j;i++){
  dp[i][j]=1;
  for(int h=0;h<i;h++)if(SG[J[h]][J[i]][J[j]]==s)dp[i][j]=max(dp[i][j],dp[h][i]+1);
  if(dp[i][j]>lim)return true;
 }
 return false;
}
bool longconv(const vector<int>&J,int K){
 int N=J.size();
 for(int i=0;i<N;i++){
  int u[32][32]={},c[32][32]={};
  for(int j=i+1;j<N;j++){
   u[i][j]=c[i][j]=1;int U=1,C=1;
   for(int k=i+1;k<j;k++){
    for(int h=i;h<k;h++){
     int s=SG[J[h]][J[k]][J[j]];
     if(s>0&&u[h][k])u[k][j]=max(u[k][j],u[h][k]+1);
     if(s<0&&c[h][k])c[k][j]=max(c[k][j],c[h][k]+1);
    }
    U=max(U,u[k][j]);C=max(C,c[k][j]);
   }
   if(U+C>K)return true;
  }
 }
 return false;
}
int test(const Q&q,bool insert=true){
 int N=n+int(insert);if(insert)fillS(q);else memcpy(SG,old,sizeof(SG));
 vector<int>x(N),y(N);iota(x.begin(),x.end(),0);iota(y.begin(),y.end(),0);
 sort(x.begin(),x.end(),[&](int i,int j){return cmpx(i,j,q)<0;});sort(y.begin(),y.end(),[&](int i,int j){return cmpy(i,j,q)<0;});
 for(int i=0;i<N;i++)for(int j=i+1;j<N;j++)for(int k=j+1;k<N;k++)
  if(cmpy(x[i],x[j],q)>0&&cmpy(x[j],x[k],q)>0&&SG[x[i]][x[j]][x[k]]>0)return 1;
 if(longcup(x,1,3))return 2;
 if(longcup(y,-1,3))return 3;
 if(longconv(x,6))return 4;
 return 0;
}
int main(){
 cin>>n;P0.resize(n);for(auto&p:P0)cin>>p.x>>p.y;
 assert(n<=30);set<ll>sx,sy;for(auto p:P0){assert(sx.insert(p.x).second);assert(sy.insert(p.y).second);}
 for(int i=0;i<n;i++)for(int j=0;j<n;j++)for(int k=0;k<n;k++)if(i!=j&&j!=k&&i!=k){
  auto a=P0[i],b=P0[j],c=P0[k];old[i][j][k]=sign(I(b.x-a.x)*(c.y-a.y)-I(b.y-a.y)*(c.x-a.x));assert(old[i][j][k]);
 }
 assert(test(Q{0,0,1},false)==0);
 set<Line>setL;for(int i=0;i<n;i++){
  setL.insert(norm(1,0,-P0[i].x));setL.insert(norm(0,1,-P0[i].y));
  for(int j=i+1;j<n;j++){ll a=P0[j].y-P0[i].y,b=P0[i].x-P0[j].x,c=-(a*P0[i].x+b*P0[i].y);setL.insert(norm(a,b,c));}
 }
 vector<Line>L(setL.begin(),setL.end());assert(L.size()<=256);
 map<V,vector<int>>verts;for(int i=0;i<(int)L.size();i++)for(int j=i+1;j<(int)L.size();j++)if(I(L[i].a)*L[j].b!=I(L[i].b)*L[j].a){auto v=vertex(L[i],L[j]);verts[v].push_back(i);verts[v].push_back(j);}
 long long target=1+L.size(),samples=0;for(auto&[v,A]:verts){sort(A.begin(),A.end());A.erase(unique(A.begin(),A.end()),A.end());target+=A.size()-1;}
 unordered_set<array<uint64_t,4>,Hash>seen;
 map<Dir,I>cache;
 long long counts[5]={};vector<tuple<ll,ll,ll>>bank;long long compactCount=0;mt19937_64 rng(123456789+n);
 for(auto&[v,A]:verts){
  auto[X,Y,W]=v;vector<Dir>dirs;
  for(int i:A){ll x=L[i].b,y=-L[i].a,g=gcd(llabs(x),llabs(y));x/=g;y/=g;dirs.emplace_back(x,y);dirs.emplace_back(-x,-y);}
  sort(dirs.begin(),dirs.end(),DH());dirs.erase(unique(dirs.begin(),dirs.end()),dirs.end());
  for(int i=0;i<(int)dirs.size();i++){
   Dir a=dirs[i],b=dirs[(i+1)%dirs.size()];assert(cross(a,b)>0);
   Dir d={a.first+b.first,a.second+b.second};
   I T=0;if(cache.count(d))T=cache[d];else{for(auto l:L)T=max(T,ai(I(l.a)*d.first+I(l.b)*d.second));T++;cache[d]=T;}
   Q q={I(X)*T+d.first,I(Y)*T+d.second,I(W)*T};
   array<uint64_t,4>key={0,0,0,0};
   for(int j=0;j<(int)L.size();j++){auto l=L[j];I z=I(l.a)*q.x+I(l.b)*q.y+I(l.c)*q.w;assert(z);if(z>0)key[j/64]|=1ULL<<(j%64);}
   samples++;if(!seen.insert(key).second)continue;
   int cls=test(q);counts[cls]++;
   if(cls==0){
    vector<int>ord(n+1);iota(ord.begin(),ord.end(),0);sort(ord.begin(),ord.end(),[&](int i,int j){return cmpx(i,j,q)<0;});
    bool nl=false;for(int i=0;i<=n;i++)for(int j=i+1;j<=n;j++)for(int k=j+1;k<=n;k++){
        int x=ord[i],y=ord[j],z=ord[k];if((cmpy(x,z,q)<0&&cmpy(z,y,q)<0)||(cmpy(y,x,q)<0&&cmpy(x,z,q)<0))nl=true;
    }
    if(nl){
      I pp=0,dd=0;
      for(auto l:L){I c=I(l.a)*X+I(l.b)*Y+I(l.c)*W,D=I(l.a)*d.first+I(l.b)*d.second;
       if(c&&D&&sign(c)!=sign(D)){I p2=ai(c),d2=ai(D);if(!dd||p2*dd<pp*d2){pp=p2;dd=d2;}}}
      Q mid;if(dd){mid={2*dd*X+pp*d.first,2*dd*Y+pp*d.second,2*dd*W};}
      else{mid={I(X)+I(W)*d.first,I(Y)+I(W)*d.second,I(W)};}
      auto rounddiv=[](I a,I b){if(a<0)return -((-a+b/2)/b);return (a+b/2)/b;};
      bool found=false;
      for(I den=1;den<=1000000;den*=10){I xx=rounddiv(mid.x*den,mid.w),yy=rounddiv(mid.y*den,mid.w);bool ok=true;
       for(int j=0;j<(int)L.size();j++){auto l=L[j];I v=I(l.a)*xx+I(l.b)*yy+I(l.c)*den;if(!v||(v>0)!=bool((key[j/64]>>(j%64))&1)){ok=false;break;}}
       if(ok&&den==1&&ai(xx)<500000&&ai(yy)<500000){
         compactCount++;auto t=make_tuple(ll(xx),ll(yy),ll(den));
         if(bank.size()<12)bank.push_back(t);else {auto j=rng()%compactCount;if(j<bank.size())bank[j]=t;}
         found=true;break;}}
      
    }
   }
  }
 }
 assert((long long)seen.size()==target);
 cout<<"L "<<L.size()<<" V "<<verts.size()<<" samples "<<samples<<" cells "<<seen.size()<<" target "<<target<<"\n";
 cout<<"counts";for(auto a:counts)cout<<" "<<a;cout<<"\nCOMPACT_COUNT "<<compactCount<<"\n";for(auto [x,y,d]:bank)cout<<"STOCK "<<x<<" "<<y<<" "<<d<<"\n";
}
