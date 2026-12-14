#include "base.cpp"
#include "guard.hpp"
using W=unsigned long long;
W c[13],merit;
using Key=array<W,13>;Key firstkey;
W rank0(G const&g,unsigned M){
 W t=0;for(unsigned z=M;z;z&=z-1)t+=c[pc(g[__builtin_ctz(z)]&M)];return t;
}
Key rank1(G const&g,unsigned M){
 Key o{};int pos=0;
 for(unsigned z=M;z;z&=z-1){int i=__builtin_ctz(z);
  W t=0;for(unsigned y=g[i]&M;y;y&=y-1)t+=c[pc(g[__builtin_ctz(y)]&M)];
  o[pos++]=t*16+pc(g[i]&M);
 }sort(o.begin(),o.end());return o;
}
bool preferred(G const&g,unsigned M){
 W z=rank0(g,M);if(z!=merit)return z<merit;
 return rank1(g,M)<=firstkey;
}
G extend(G h,int v,int m){
 for(int z=m;z;z&=z-1)add(h,v,__builtin_ctz(z));
 return h;
}
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
bool touch(G const&g,int k,int e){
 for(unsigned m=(1u<<(k-13))-1;m<(1u<<(k-1));){
  int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
  if(e-t>36||(e-t==36&&!preferred(g,((1u<<k)-1)^m)))return false;
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 return true;
}
bool dense(G const&g,int k,int e){
 for(unsigned m=(1u<<(k-12))-1;m<(1u<<(k-1));){
  int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
  if(e-t>31)return false;
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 return true;
}
bool degrees(G const&g){
 int a=-1;
 for(int i=0;i<16;i++){
  int d=pc(g[i]);if(d<5)return false;
  if(d==5){if(a>=0)return false;a=i;}
 }
 if(a>=0)for(int z=g[a];z;z&=z-1)if(pc(g[__builtin_ctz(z)])==6)return false;
 return true;
}
int main(){
 c[12]=1;for(int i=11;i>=0;i--)c[i]=14*c[i+1];
 long long rows=0,valid=0,first=0,pairs=0,third=0,surv=0;
 V masks[6];for(int m=0;m<8192;m++)if(pc(m)<=5)masks[pc(m)].push_back(m);
 G g{};
 while(cin>>g[0]){
  for(int i=1;i<13;i++){cin>>g[i];assert(cin);}
  rows++;if(rows%10000==0)cerr<<"step "<<rows<<" "<<valid<<" "<<first<<" "<<pairs<<" "<<third<<" "<<surv<<endl;
  assert(ed(g,13)==36);
  merit=rank0(g,8191);firstkey=rank1(g,8191);
  V pool[6];int low=0;
  for(int i=0;i<13;i++)if(pc(g[i])==5)low|=1<<i;
  for(int m:masks[5]){
   int u=low&~m;bool good=true;
   for(int z=u;z;z&=z-1)if(g[__builtin_ctz(z)]&u){good=false;break;}
   if(!good)continue;
   G h=extend(g,13,m);
   if(touch(h,14,41)&&safe(h,14))pool[5].push_back(m);
  }
  if(pool[5].empty())continue;valid++;first+=pool[5].size();
  bool ready[6]={};ready[5]=true;
  auto prep=[&](int d){if(ready[d])return;ready[d]=true;
   for(int m:masks[d]){G h=extend(g,13,m);if(safe(h,14))pool[d].push_back(m);}
  };
  for(int x:pool[5]){
   G h=extend(g,13,x);
   for(int d=5;d>=4;d--){
    prep(d);
    for(int y:pool[d]){
     if(d==5&&y>x)continue;
     for(int b=(d==4);b<=1;b++){
      G a=extend(h,14,y|(b<<13));
      if(!safe(a,15)||!touch(a,15,41+d+b)||!dense(a,15,41+d+b))continue;
      pairs++;
      for(int z=0;z<4;z++){
       int e=11-d-b-pc(z);if(e>d||e<3)continue;
       prep(e);
       for(int w:pool[e]){
         if(e==d&&w>y)continue;
         G r=extend(a,15,w|(z<<13));third++;
         if(!degrees(r)||!safe(r,16)||!touch(r,16,52)||!dense(r,16,52))continue;
         assert(ed(r,16)==52);surv++;cout<<"SURVIVOR";for(auto v:r)cout<<" "<<v;cout<<endl;
       }
      }
     }
    }
   }
  }
 }
 cerr<<rows<<" "<<valid<<" "<<first<<" "<<pairs<<" "<<third<<" "<<surv<<endl;
}
