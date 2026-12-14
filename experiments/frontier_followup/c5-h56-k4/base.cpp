#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <tuple>
#include <vector>
using namespace std;
using G=array<unsigned,16>; using V=vector<int>;
int pc(unsigned m){return __builtin_popcount(m);}
void add(G &g,int i,int j){g[i]|=1u<<j;g[j]|=1u<<i;}
bool clique(G const& g,int m){for(int s=m;s;s&=s-1)if(pc(g[__builtin_ctz(s)]&m)!=3)return false; return true;}
bool ok(G const&g,int n=16){for(int i=0;i<n;i++)for(int j=0;j<i;j++){
 unsigned w=g[i]&g[j]; if(pc(w)>5)return false;
 int wt=0; for(unsigned z=w;z;z&=z-1){int a=pc(g[__builtin_ctz(z)]&w); if(a>1)return false; wt+=a;} if(pc(w)==5&&wt>2)return false;
}return true;}
int ed(G const&g,int n){int a=0;for(int i=0;i<n;i++)a+=pc(g[i]);return a/2;}
V cliques(G const&g,int n){V c;
 for(int i=0;i<n;i++)for(int j=0;j<i;j++)if(g[i]>>j&1)
 for(int k=0;k<j;k++)if((g[i]&g[j])>>k&1)
 for(unsigned w=(g[i]&g[j]&g[k])&((1u<<k)-1);w;w&=w-1)c.push_back((1<<i)|(1<<j)|(1<<k)|(w&-w));
 return c;}
void block(G&g,int b,int t){int l=0; for(int i=0;i<4;i++)for(int j=i+1;j<4;j++,l++)if(t>>l&1)add(g,b+i,b+j);}
void cross(G&g,int a,int b,int m){for(int t=0;t<16;t++)if(m>>t&1)add(g,a+t/4,b+t%4);}
const int K=63,D=62,C=30,P=39; // C={02,03,12,13}; P={01,02,03,23}, paw
V masks(int a,int b,int e,bool both,bool n4=false){V r;
 for(int m=0;m<65536;m++)if(pc(m)==e){
  G g{};block(g,0,a);block(g,4,b);cross(g,0,4,m);bool yes=1;
  for(int i=0;i<4;i++)if(pc(g[4+i]&15)>2||(both&&pc(g[i]&240)>2))yes=0;
  if(!yes||!ok(g,8))continue;
  if(n4&&!cliques(g,8).empty())continue;
  r.push_back(m);
 }
 return r;}
vector<array<int,4>> aut(int a){G g{};block(g,0,a);array<int,4>p{0,1,2,3};vector<array<int,4>> r;
 do{bool ok=1;for(int i=0;i<4;i++)for(int j=0;j<4;j++)if((g[i]>>j&1)!=(g[p[i]]>>p[j]&1))ok=0;if(ok)r.push_back(p);}while(next_permutation(p.begin(),p.end()));return r;}
V normal(V const& a,int b,int c){
 auto p=aut(b),q=aut(c);V r;for(int m:a){bool ok=1;for(auto&i:p)for(auto&j:q){int z=0;
  for(int t=0;t<16;t++)if(m>>t&1)z|=1<<(i[t/4]*4+j[t%4]);
  if(z<m)ok=0;
 }if(ok)r.push_back(m);}return r;}

bool df(G const&g,int n){
 for(int a=0;a<n;a++)for(unsigned t=g[a]&((1u<<a)-1);t;t&=t-1)
  if(pc(g[a]&g[__builtin_ctz(t)])>1)return false;
 return true;
}
bool force(G const&g,int n){
 unsigned F[16][16]={}, sat[120]; int nn=0;
 for(int a=0;a<n;a++)for(unsigned e=g[a]&((1u<<a)-1);e;e&=e-1){
  int b=__builtin_ctz(e); unsigned w=g[a]&g[b],q=0;
  if(pc(w)<2)continue;
  // A forcing witness consists of two chosen neighbors in w.
  for(unsigned x=w;x;x&=x-1){int u=__builtin_ctz(x);
   for(unsigned y=x&(x-1);y;y&=y-1)q|=g[u]&g[__builtin_ctz(y)];
  }
  q&=~((1u<<a)|(1u<<b));F[a][b]=F[b][a]=q;
  const int k=pc(q);if(k>3)return false;
  if(k==3){for(int i=0;i<nn;i++)if(sat[i]==q)return false;sat[nn++]=q;
   for(unsigned z=q;z;z&=z-1)if(g[__builtin_ctz(z)]&q)return false;
  }
 }
 unsigned partner[16][16]={};
 for(int a=0;a<n;a++)for(unsigned e=g[a]&((1u<<a)-1);e;e&=e-1){
  int b=__builtin_ctz(e); unsigned q=F[a][b];
  if(pc(q)!=2)continue;
  int u=__builtin_ctz(q),v=__builtin_ctz(q&(q-1));if(!(g[u]>>v&1))continue;
  unsigned ab=(1u<<a)|(1u<<b);
  if(F[u][v]&~ab)return false;
  if((partner[u][v]&&partner[u][v]!=ab)||(partner[a][b]&&partner[a][b]!=q))return false;
  partner[u][v]=partner[v][u]=ab;partner[a][b]=partner[b][a]=q;
 }
 return true;
}
int choose4(G const&g,int n){
 int h=0;for(int a=0;a<n;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){
  int m=(1<<a)|(1<<b)|(1<<c)|(1<<d); h=max(h,(pc(g[a]&m)+pc(g[b]&m)+pc(g[c]&m)+pc(g[d]&m))/2);
 }return h;
}
int nbad, ngood, zeros, coreN, targetC, targetGG; long long cores=0,nodes=0,leaves=0; double mx=0;
bool klab(G const&g,int n){
 for(unsigned C:cliques(g,n)){
  int deficit=0;map<unsigned,unsigned> groups;
  for(int i=0;i<n;i++)if(!(C>>i&1)){
   unsigned w=g[i]&C;int k=pc(w);if(k>2)return false;
   deficit+=2-k;if(deficit>10)return false;
   if(k==2)groups[w]|=1u<<i;
  }
  for(auto [w,v]:groups){
   if(pc(v)>3)return false;
   if(pc(v)==3)for(auto z=v;z;z&=z-1)if(g[__builtin_ctz(z)]&v)return false;
  }
 }
 return true;
}
bool touch12(G const&g){
 for(int a=0;a<16;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){
  unsigned m=(1u<<a)|(1u<<b)|(1u<<c)|(1u<<d);
  int touch=0,inside=0;
  for(int v:{a,b,c,d}){touch+=pc(g[v]);inside+=pc(g[v]&m);}
  if(touch-inside/2<20)return false;
 }
 return true;
}
bool all(G const&g,int n){return ok(g,n)&&force(g,n)&&klab(g,n);}
