#include "base.cpp"
#include "guard.hpp"
#include <cstring>
using W=unsigned;
struct Con{
 W F[16][16];
 bool adm(G const&g,int a,int b,W m){
   if(pc(m)>3)return false;
   for(W z=m;z;z&=z-1){
    int x=__builtin_ctz(z);W s=g[x]&(z&(z-1));if(!s)continue;
    if(pc(m)==3)return false;
    if(F[__builtin_ctz(s)][x]&~((1u<<a)|(1u<<b)))return false;
   }
   return true;
 }
};
using Edge=tuple<int,int,int>;
vector<vector<Edge>> Q;
int depth=0;
bool rec(G const&g, Con p,int d){
 nodes++;depth=max(depth,d);
 vector<Edge> branch;
 bool update=true;
 while(update){
  update=false;
  int sat[120],cnt=0;
  for(int a=0;a<16;a++)for(int b=0;b<a;b++){
   int m=p.F[a][b];if(!m)continue;
   if(!p.adm(g,a,b,m))return false;
   if(pc(m)==3){for(int i=0;i<cnt;i++)if(sat[i]==m)return false;sat[cnt++]=m;}
   if(pc(m)==2){
    int x=__builtin_ctz(m),y=__builtin_ctz(m&(m-1));
    if((g[x]>>y&1)&&p.F[y][x]!=((1u<<a)|(1u<<b))){
      p.F[y][x]|=(1u<<a)|(1u<<b);update=true;
    }
   }
  }
  branch.clear();
  for(auto &q:Q){
   bool ok=false;vector<Edge> picks;
   for(auto [a,b,w]:q){
    if(p.F[a][b]&w){ok=true;break;}
    if(p.adm(g,a,b,p.F[a][b]|w))picks.emplace_back(a,b,w);
   }
   if(ok)continue;
   if(picks.empty())return false;
   if(picks.size()==1){auto [a,b,w]=picks[0];p.F[a][b]|=w;update=true;continue;}
   if(branch.empty()||picks.size()<branch.size())branch=picks;
  }
 }
 if(branch.empty())return true;
 for(auto [a,b,w]:branch){
  Con c=p;c.F[a][b]|=w;
  if(rec(g,c,d+1))return true;
 }
 return false;
}
int main(){
 G g{};string tag;int i=0;
 while(cin>>tag){
  for(auto &v:g)cin>>v;
  Q.clear();Con init{};
  for(int i=0;i<16;i++)for(int j=0;j<i;j++)if(g[i]>>j&1){
   int t=g[i]&g[j];for(int k=0;k<16;k++)if(k!=i&&k!=j&&pc(g[k]&t)>=2)init.F[i][j]|=1<<k;
  }
  for(unsigned m=31;m<(1u<<16);){
   bool yes=false;vector<Edge> q;
   for(int z=m;z&&!yes;z&=z-1){
    int b=__builtin_ctz(z);
    for(int t=z&(z-1);t;t&=t-1){
     int a=__builtin_ctz(t),u=m&~(g[a]|g[b]|(1<<a)|(1<<b));if(!u)continue;
     if(!(g[a]>>b&1)){yes=true;break;}
     if(init.F[a][b]&u){yes=true;break;}
     for(;u;u&=u-1)q.emplace_back(a,b,u&-u);
    }
   }
   if(!yes)Q.push_back(move(q));
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
  nodes=0;depth=0;bool live=rec(g,init,0);
  cout<<i++<<" "<<Q.size()<<" "<<nodes<<" "<<depth<<" "<<live<<endl;
 }
}
