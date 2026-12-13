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
 set<unsigned> T;
 for(int a=0;a<n;a++)for(int b=0;b<a;b++)if(g[a]>>b&1){
  unsigned p=g[a]&g[b], q=0;
  for(int x=0;x<n;x++)if(x!=a&&x!=b&&pc(g[x]&p)>=2)q|=1u<<x;
  if(pc(q)>3)return false;
  if(pc(q)==3){if(!T.insert(q).second)return false;
   for(unsigned z=q;z;z&=z-1)if(g[__builtin_ctz(z)]&q)return false;}
 }
 return true;
}
int choose4(G const&g,int n){
 int h=0;for(int a=0;a<n;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){
  int m=(1<<a)|(1<<b)|(1<<c)|(1<<d); h=max(h,(pc(g[a]&m)+pc(g[b]&m)+pc(g[c]&m)+pc(g[d]&m))/2);
 }return h;
}
int main(){
 map<tuple<int,int,int,bool>,V> store;
 auto M=[&](int a,int b,int e,bool both)->V const&{
  auto k=make_tuple(a,b,e,both);auto it=store.find(k);
  if(it==store.end()){V r;for(int m:masks(a,b,e,both,true)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,m);
    if(df(g,8)&&force(g,8))r.push_back(m);
  }it=store.emplace(k,r).first;}
  return it->second;
 };
 const V types={30,39,7,11,19,3,12,1,0};
 long long charts=0,valid=0;
 for(int a:types)for(int b:types)for(int c:types){
  int da=pc(a),db=pc(b),dc=pc(c),e=31-da-db-dc;
  if(da<db||db<dc||e>24)continue;
  for(int bc=e-16;bc<=8;bc++){
   long long h=0;
   for(int m:normal(M(b,c,bc,db==dc),b,c)){
    G B{};block(B,0,b);block(B,4,c);cross(B,0,4,m);
    if(choose4(B,8)>db)continue;
    for(int ab=e-bc-8;ab<=8;ab++){
     int ac=e-bc-ab;
     for(int u:M(a,b,ab,da==db))for(int v:M(a,c,ac,da==dc)){
      charts++;
      G g{};block(g,0,a);block(g,4,b);block(g,8,c);cross(g,0,4,u);cross(g,0,8,v);cross(g,4,8,m);
      if(!ok(g,12)||!df(g,12)||!force(g,12)||choose4(g,12)>da)continue;
      h++;valid++;
      if(true){cout<<"witness "<<a<<","<<b<<","<<c<<" "<<ab<<","<<ac<<","<<bc<<" ";for(int t=0;t<12;t++)cout<<g[t]<<" ";cout<<endl;}
     }
    }
   }
   if(h)cout<<"profile "<<a<<","<<b<<","<<c<<" BC="<<bc<<" count "<<h<<endl;
  }
 }
 cout<<"charts "<<charts<<" all survivors "<<valid<<endl;
}
