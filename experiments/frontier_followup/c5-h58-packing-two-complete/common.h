#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <string>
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
int choose4(G const&g,int n){
 int h=0;for(int a=0;a<n;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){
  int m=(1<<a)|(1<<b)|(1<<c)|(1<<d); h=max(h,(pc(g[a]&m)+pc(g[b]&m)+pc(g[c]&m)+pc(g[d]&m))/2);
 }return h;
}

bool safe(G const&g,int n){
 unsigned sat[120], forced[16][16]{}, must[16][16]{};int nn=0;bool reciprocal=false;
 for(int i=0;i<n;i++)for(int j=0;j<i;j++){
  unsigned W=g[i]&g[j];int c=pc(W),w=0;if(c>5)return false;
  bool adj=(g[i]>>j)&1;
  for(unsigned z=W;z;z&=z-1){int k=pc(g[__builtin_ctz(z)]&W);
   if(k>1||(adj&&k))return false;w+=k;}
  if(c==5&&w>2)return false;
  if(!adj||c<2)continue;
  unsigned q=0;int cnt=0;
  for(int k=0;k<n;k++)if(k!=i&&k!=j&&pc(g[k]&W)>=2){
   q|=1u<<k; if(++cnt>3)return false;
  }
  if(cnt==3){
   for(int p=0;p<nn;p++)if(sat[p]==q)return false;
   sat[nn++]=q;for(unsigned z=q;z;z&=z-1)if(g[__builtin_ctz(z)]&q)return false;}
  forced[i][j]=q;
  if(cnt==2){
   int x=__builtin_ctz(q),y=__builtin_ctz(q&(q-1));
   if(g[x]>>y&1){
    unsigned v=(1u<<i)|(1u<<j);
    if(must[y][x]&&must[y][x]!=v)return false;
    if(must[i][j]&&must[i][j]!=q)return false;
    must[y][x]=v;must[i][j]=q;reciprocal=true;
   }
  }
 }
 if(reciprocal)
 for(int i=0;i<n;i++)for(int j=0;j<i;j++)
  if(must[i][j] && (forced[i][j]&~must[i][j]))return false;
 return true;
}
bool pairedD(const G&g,int n){
 unsigned D[1820];int d=0;
 for(int a=0;a<n;a++)for(unsigned b=g[a]&((1u<<a)-1);b;b&=b-1){
 int j=__builtin_ctz(b);unsigned z=(1<<a)|(1<<j);
 for(unsigned p=g[a]&g[j];p;p&=p-1)for(unsigned q=p&(p-1);q;q&=q-1){
  unsigned h=z|(p&-p)|(q&-q);
  for(int i=0;i<d;i++)if(!(D[i]&h)) return true;
  D[d++]=h;
 }
 }
 return false;
}
bool triple(const G&g,int n){
 unsigned D[1820];int d=0;
 for(int a=0;a<n;a++)for(unsigned b=g[a]&((1u<<a)-1);b;b&=b-1){
 int j=__builtin_ctz(b);unsigned z=(1<<a)|(1<<j);
 for(unsigned p=g[a]&g[j];p;p&=p-1)for(unsigned q=p&(p-1);q;q&=q-1){
  unsigned h=z|(p&-p)|(q&-q);
  for(int i=0;i<d;i++)if(!(D[i]&h)) for(int k=0;k<i;k++)if(!((D[i]|h)&D[k]))return true;
  D[d++]=h;
 }
 }
 return false;
}
int count4(G const&g,unsigned m){
 int h=0;for(unsigned b=m;b;b&=b-1)h+=pc(g[__builtin_ctz(b)]&m);
 return h/2;
}
int crossn(G const&g,unsigned a,unsigned b){
 int h=0;for(unsigned w=a;w;w&=w-1)h+=pc(g[__builtin_ctz(w)]&b);
 return h;
}
vector<unsigned> all4() {
 vector<unsigned> r;
 for(unsigned v=15;v<65536;){r.push_back(v);unsigned c=v&-v;unsigned a=v+c;v=(((a^v)>>2)/c)|a;}
 return r;
}
vector<unsigned> QUAD=all4();
