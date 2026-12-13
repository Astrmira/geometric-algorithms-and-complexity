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
 for(unsigned z=w;z;z&=z-1)if(pc(g[__builtin_ctz(z)]&w)>1)return false;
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
int main(){
 map<tuple<int,int,int,bool,bool>,V> store;
 auto M=[&](int a,int b,int e,bool both,bool n4=0)->V const&{
  auto k=make_tuple(a,b,e,both,n4);auto it=store.find(k);
  if(it==store.end())it=store.emplace(k,masks(a,b,e,both,n4)).first;
  return it->second;
 };
 const V orbits={1,4,2,4,1,1,2,3}, chartCounts={5184,20736,90720,20736,38880,186624,13824,31104};
 int ix=0;
 for(auto [b,c]:vector<pair<int,int>>{{D,D},{K,D},{K,K},{K,C},{K,P}})for(int u=6;u<=8;u++){
  int w=39-6-pc(b)-pc(c)-u, x=19-w;
  if(w<12||w>15||x<4||x>8)continue;
  V n=normal(M(b,c,u,b==c,b==D&&c==D),b,c);
  long long tried=0, wheel=0;
  for(int bc:n)for(int d=w-8;d<=8;d++){
   int e=w-d;
   for(int xb:M(K,b,d,b==K))for(int xc:M(K,c,e,c==K)){
    tried++;
    G g{};block(g,0,K);block(g,4,b);block(g,8,c);
    cross(g,4,8,bc);cross(g,0,4,xb);cross(g,0,8,xc);
    assert(ed(g,12)==39);
    if(!ok(g,12))continue;
    wheel++;
   }
  }
  cout<<b<<","<<c<<","<<u<<": BC orbits "<<n.size()<<"; charts "<<tried
      <<"; graph survivors "<<wheel<<endl;
  assert(n.size()==orbits.at(ix));assert(tried==chartCounts.at(ix));assert(!wheel);ix++;
 }
 assert(ix==8);
}
