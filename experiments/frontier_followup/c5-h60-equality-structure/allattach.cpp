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

bool safe(G const&g,int n){
 unsigned sat[120];int nn=0;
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
   sat[nn++]=q;for(unsigned z=q;z;z&=z-1)if(g[__builtin_ctz(z)]&q)return false;
  }
 }
 return true;
}
long long typeNodes=0,rosters=0, viable=0,edgeNodes=0,hits=0,maxEdges=0;
bool eadd(G const&g,V const& es,int i,int left){
 edgeNodes++;
 if(!left){hits++; if(hits<=3){cout<<"COUNTERCHART ";for(int t=0;t<16;t++)cout<<g[t]<<" ";cout<<endl;}return true;}
 if(i+left>(int)es.size())return false;
 bool win=false;
 for(int j=i;j+left<=(int)es.size();j++){
  G b=g;add(b,es[j]/16,es[j]%16);
  if(safe(b,16)&&eadd(b,es,j+1,left-1))win=true;
 }
 return win;
}
void close(G const&g,int goal){
 rosters++;
 V edges;
 for(int a=8;a<16;a++)for(int b=8;b<a;b++){
  G q=g;add(q,a,b);
  if(safe(q,16))edges.push_back(a*16+b);
 }
 maxEdges=max(maxEdges,(long long)edges.size());
 if(edges.size()>=goal){viable++;eadd(g,edges,0,goal);}
}
void assign(G const&g,array<V,3>const& ts,int j,int n,int to,int start,array<int,3>const& counts,int goal){
 typeNodes++;
 if(j==3){assert(n==16);close(g,goal);return;}
 if(to==0){assign(g,ts,j+1,n,j+1<3?counts[j+1]:0,0,counts,goal);return;}
 for(int k=start;k<(int)ts[j].size();k++){
  G b=g;for(unsigned z=ts[j][k];z;z&=z-1)add(b,n,__builtin_ctz(z));
  if(safe(b,n+1))assign(b,ts,j,n+1,to-1,k,counts,goal);
 }
}
void assignAll(G const&g,V const& t,int n,int j,int da,int db,int e,int cap){
 typeNodes++;
 if(n==16){close(g,19-e+da+db);return;}
 for(int k=j;k<(int)t.size();k++){
  int a=2-pc(t[k]&15),b=2-pc(t[k]>>4);
  if(a+b && 16-n>2*cap-da-db)break;
  if(da+a>cap||db+b>cap)continue;
  G h=g;for(unsigned z=t[k];z;z&=z-1)add(h,n,__builtin_ctz(z));
  if(safe(h,n+1))assignAll(h,t,n+1,k,da+a,db+b,e,cap);
 }
}
bool lone(const G&g){
 V d;
 for(int i=0;i<16;i++)for(int j=0;j<i;j++)if(g[i]>>j&1){
  unsigned c=g[i]&g[j];
  for(unsigned s=c;s;s&=s-1)for(unsigned t=s&(s-1);t;t&=t-1){
   unsigned q=(s&-s)|(t&-t)|(1u<<i)|(1u<<j);
   if(q!=15)for(unsigned z:d)if(!(q&z))return false;
   if(q!=15)d.push_back(q);
  }
 }
 return true;
}
long long nodes=0,yes=0;
int pos[12];
void rec(G const&g,int i){
 nodes++;
 if(i==12){yes++;if(yes<20){cout<<"SURVIVOR ";for(auto a:g)cout<<a<<" ";cout<<endl;}return;}
 int k=pos[i];
 for(int m : {3,5,9,6,10,12}){
  G q=g;for(unsigned r=m;r;r&=r-1)add(q,k,__builtin_ctz(r));
  if(safe(q,16))rec(q,i+1);
 }
}
#include <sstream>
int main(){
 string str;int charts=0;
 while(getline(cin,str))if(str.rfind("witness ",0)==0){
  istringstream in(str);string a,b,c;in>>a>>b>>c;G q{};
  block(q,0,62);
  for(int i=0;i<12;i++){unsigned m;in>>m;assert(in);q[4+i]=m<<4;pos[i]=4+i;}
  assert(ed(q,16)==36&&safe(q,16));
  stable_sort(pos,pos+12,[&](int a,int b){return pc(q[a])>pc(q[b]);});
  rec(q,0);charts++;
 }
 cout<<charts<<" residual charts "<<nodes<<" attachment nodes "<<yes<<" surviving labels"<<endl;
}
