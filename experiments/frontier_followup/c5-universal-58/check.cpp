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
bool force(G const&g,int n){
 for(int a=0;a<n;a++)for(int b=0;b<a;b++)if(g[a]>>b&1){
  unsigned p=g[a]&g[b], q=0;
  for(int x=0;x<n;x++)if(x!=a&&x!=b&&pc(g[x]&p)>=2)q|=1u<<x;
  if(pc(q)>3)return false;
  if(pc(q)==3)for(unsigned z=q;z;z&=z-1)if(g[__builtin_ctz(z)]&q)return false;
 }
 return true;
}
bool df(G const&g,int n){for(int a=0;a<n;a++)for(unsigned t=g[a]&((1u<<a)-1);t;t&=t-1)if(pc(g[a]&g[__builtin_ctz(t)])>1)return false;return true;}
V md(int a,int b,int e,bool both){
 V o;for(int m:masks(a,b,e,both,true)){G g{};block(g,0,a);block(g,4,b);cross(g,0,4,m);if(df(g,8)&&force(g,8))o.push_back(m);}return o;
}
int deepest;
bool appendDouble(G const&g,V const& ts,int n,int to,int start){
 deepest=max(deepest,n);
 if(n==to)return true;
 for(int i=start;i<ts.size();i++){
  G h=g;
  for(unsigned z=ts[i];z;z&=z-1)add(h,n,__builtin_ctz(z));
  if(ok(h,n+1)&&force(h,n+1)&&appendDouble(h,ts,n+1,to,i))return true;
 }
 return false;
}
int main(){
 int expected[3]={6,5,1}, counts[3]={84,15,1};
 for(int e=6;e<=8;e++){
  V C=normal(masks(62,62,e,true,true),62,62);
  int yes=0,maxseen=0;
  for(int m:C){
   G a{};block(a,0,62);block(a,4,62);cross(a,0,4,m);
   assert(!cliques(a,8).size());
   if(!force(a,8))continue;
   V T;
   for(int x=1;x<16;x++)if(pc(x)==2)for(int y=1;y<16;y++)if(pc(y)==2){
    G b=a;unsigned t=x|(y<<4);for(unsigned z=t;z;z&=z-1)add(b,8,__builtin_ctz(z));
    if(ok(b,9)&&force(b,9))T.push_back(t);
   }
   deepest=8;
   yes+=appendDouble(a,T,8,8+(20-2*e),0);
   maxseen=max(maxseen,deepest-8);
  }
  assert(C.size()==counts[e-6]&&!yes&&maxseen==expected[e-6]);
  cout<<e<<"-edge D/D join: "<<C.size()<<" orbits, capacity "<<maxseen<<" < demand "<<20-2*e<<endl;
 }
 for(int a:{30,39})for(int b:{30,39}){
  V full=masks(a,b,8,true,true), near=masks(a,b,7,true,true);
  V p,q;
  for(int x:full){G g{};block(g,0,a);block(g,4,b);cross(g,0,4,x);if(df(g,8))p.push_back(x);}
  for(int x:near){G g{};block(g,0,a);block(g,4,b);cross(g,0,4,x);if(df(g,8))q.push_back(x);}
  if(a==30&&b==30){
   assert(p.size()==2&&q.size()==16);
   for(int x:p){G g{};block(g,0,a);block(g,4,b);cross(g,0,4,x);
    for(int i=0;i<8;i++)assert(pc(g[i])==4);
    int S=255^g[0];assert(pc(S)==4);
    for(int i=0;i<8;i++)assert(g[i]==((S>>i&1)?(255^S):S));
   }
   for(int x:q)assert(any_of(p.begin(),p.end(),[&](int y){return (x&y)==x;}));
  }else assert(p.empty()&&q.empty());
 }
 cout<<"Low joins: 2 exact K4,4 masks, 16 exact single deletions and no paw alternatives."<<endl;
 long long charts=0, surviving=0;
 for(int C4:{30,39})for(int b:{7,11,19})for(int c:{7,11,19}){
  V B=md(C4,b,8,false),C=md(C4,c,8,false),bc=normal(md(b,c,8,true),b,c);
  charts+=B.size()*C.size()*bc.size();
  for(int x:B)for(int y:C)for(int z:bc){
   G g{};block(g,0,C4);block(g,4,b);block(g,8,c);
   cross(g,0,4,x);cross(g,0,8,y);cross(g,4,8,z);
   if(ok(g,12)&&df(g,12)&&force(g,12))surviving++;
  }
 }
 assert(charts==16&&!surviving);
 cout<<"Final diamond-free profiles: tested "<<charts<<" combined three-block charts, zero surviving."<<endl;
}
