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
int max4(G const&g,int n){int h=0;for(int a=0;a<n;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){int m=(1<<a)|(1<<b)|(1<<c)|(1<<d);h=max(h,(pc(g[a]&m)+pc(g[b]&m)+pc(g[c]&m)+pc(g[d]&m))/2);}return h;}
bool strength(G const&g,int n){
 for(int i=0;i<n;i++)for(int j=0;j<i;j++){
  unsigned w=g[i]&g[j];if(pc(w)!=5)continue;
  int e=0;for(unsigned z=w;z;z&=z-1)e+=pc(g[__builtin_ctz(z)]&w);
  if(e>=4)return false;
 }
 for(int a:cliques(g,n)){
  map<unsigned,unsigned> T;for(int v=0;v<n;v++)if(!(a>>v&1)&&pc(g[v]&a)==2)T[g[v]&a]|=1<<v;
  for(auto [m,s]:T)if(pc(s)==3)for(unsigned z=s;z;z&=z-1)if(g[__builtin_ctz(z)]&s)return false;
 }
 return true;
}
int main(){
 map<tuple<int,int,int,bool,bool>,V> store;
 auto M=[&](int a,int b,int e,bool both,bool n4=0)->V const&{
  auto k=make_tuple(a,b,e,both,n4);auto it=store.find(k);
  if(it==store.end())it=store.emplace(k,masks(a,b,e,both,n4)).first;
  return it->second;
 };
 V types;
 vector<array<int,4>> all;
 array<int,4> p{0,1,2,3};
 do{all.push_back(p);}while(next_permutation(p.begin(),p.end()));
 for(int X=0;X<64;X++){
  bool small=true;for(auto p:all){G g{};block(g,0,X);int m=0,i=0;for(int a=0;a<4;a++)for(int b=a+1;b<4;b++,i++)if(g[p[a]]>>p[b]&1)m|=1<<i;if(m<X)small=false;}
  if(small)types.push_back(X);
 }
 assert(types.size()==11);
 for(int E=39;E>=37;E--){
  long long charts=0,okay=0,geom=0;map<array<int,6>,long long> cases;
  for(int a:types)for(int b:types)for(int c:types){
   int da=pc(a),db=pc(b),dc=pc(c);
   if(da<db||db<dc||da+db+dc+24<E)continue;
   int crossE=E-da-db-dc;
   for(int u=crossE-16;u<=8;u++){
    V n=normal(M(b,c,u,db==dc,db<6),b,c);
    for(int bc:n){
     G H{};block(H,0,b);block(H,4,c);cross(H,0,4,bc);
     if(max4(H,8)>db)continue;
     for(int d=crossE-u-8;d<=8;d++){
      int e=crossE-u-d;
      for(int ab:M(a,b,d,da==db))for(int ac:M(a,c,e,da==dc)){
       charts++;
       G G12{};block(G12,0,a);block(G12,4,b);block(G12,8,c);
       cross(G12,4,8,bc);cross(G12,0,4,ab);cross(G12,0,8,ac);
       if(!ok(G12,12)||max4(G12,12)>da)continue;
       okay++;
       if(!strength(G12,12))continue;
       geom++;
       cases[{da,db,dc,d,e,u}]++;
       if(geom==1){cout<<"witness "<<E<<" : ";for(int i=0;i<12;i++)cout<<G12[i]<<" ";cout<<endl;}
      }
     }
    }
   }
  }
  cout<<E<<": charts "<<charts<<" graph "<<okay<<" geometry "<<geom<<endl;
  for(auto [t,k]:cases){for(int c:t)cout<<c<<" ";cout<<"=> "<<k<<endl;}
  if(geom>0)break;
 }
}
