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
vector<unsigned> diamonds(G const&g,int n=16){
 vector<unsigned> r;
 for(int i=0;i<n;i++)for(unsigned e=g[i]&((1u<<i)-1);e;e&=e-1){
  int j=__builtin_ctz(e);
  for(unsigned c=g[i]&g[j];c;c&=c-1)for(unsigned t=c&(c-1);t;t&=t-1)
    r.push_back((1u<<i)|(1u<<j)|(c&-c)|(t&-t));
 }
 return r;
}
bool allPaired(G const&g){
 auto d=diamonds(g);
 for(unsigned x:d){
  bool z=false;
  for(unsigned y:d)if(!(x&y)){int q=crossn(g,x,y);if(q<4||q>6)return false;z=true;}
  if(!z)return false;
 }
 return true;
}
bool capCore(G const&g){
 for(unsigned c:QUAD){if(c>255)break;if(count4(g,c)+crossn(g,c,65535^c)<24)return false;}
 auto d=diamonds(g,8);
 for(unsigned x:d)for(unsigned y:d)if(!(x&y)){
  const int p=crossn(g,x,y);if(p<4||p>6)return false;
 }
 return true;
}
bool capAll(G const&g,G const&h){
 for(unsigned c:QUAD)if(count4(h,c)+crossn(h,c,65535^c)<24)return false;
 return true;
}
long long typeNodes=0,rosters=0, viable=0,edgeNodes=0,hits=0,maxEdges=0;
bool eadd(G const&g,V const& es,int i,int left){
 edgeNodes++;
 if(!left){
  if(!allPaired(g)||!capAll(g,g))return false;
  hits++; if(hits<=3){cout<<"COUNTERCHART ";for(int t=0;t<16;t++)cout<<g[t]<<" ";cout<<endl;}return true;}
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
 if(!capCore(g))return;
 V edges;
 G H=g;
 for(int a=8;a<16;a++)for(int b=8;b<a;b++){
  G q=g;add(q,a,b);
  if(safe(q,16)){edges.push_back(a*16+b);add(H,a,b);}
 }
 maxEdges=max(maxEdges,(long long)edges.size());
 if(edges.size()>=goal&&capAll(g,H)){viable++;eadd(g,edges,0,goal);}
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
 if(n==16){close(g,18-e+da+db);return;}
 for(int k=j;k<(int)t.size();k++){
  int a=2-pc(t[k]&15),b=2-pc(t[k]>>4);
  if(a+b && 16-n>2*cap-da-db)break;
  if(da+a>cap||db+b>cap)continue;
  G h=g;for(unsigned z=t[k];z;z&=z-1)add(h,n,__builtin_ctz(z));
  if(safe(h,n+1))assignAll(h,t,n+1,k,da+a,db+b,e,cap);
 }
}
int main(int argc,char**argv){
 for(int e=(argc>1?atoi(argv[1]):3);e<=(argc>1?atoi(argv[1]):8);e++){
  auto C=normal(masks(62,62,e,true,true),62,62);
  typeNodes=rosters=viable=edgeNodes=hits=maxEdges=0;
  int nOrbit=0;
  for(int m:C){
   ++nOrbit;
   if(argc>2&&nOrbit!=atoi(argv[2]))continue;
   if(nOrbit%8==0)cerr<<"at join "<<e<<" orbit "<<nOrbit<<" typeNodes "<<typeNodes<<" hits "<<hits<<endl;
   G a{};block(a,0,62);block(a,4,62);cross(a,0,4,m);
   if(!safe(a,8))continue;
   V T;
   for(int x=0;x<16;x++)if(pc(x)<=2)for(int y=0;y<16;y++)if(pc(y)<=2&&4-pc(x)-pc(y)<=2*(e-3)){
    G b=a;unsigned t=x|(y<<4);for(unsigned z=t;z;z&=z-1)add(b,8,__builtin_ctz(z));
    if(safe(b,9))T.push_back(t);
   }
   stable_sort(T.begin(),T.end(),[](int a,int b){return pc(a)>pc(b);});
   assignAll(a,T,8,0,0,0,e,e-3);
  }
  cout<<"join "<<e<<" orbits "<<C.size()<<" nodes "<<typeNodes<<" rosters "<<rosters<<" compatibleMax "<<maxEdges<<" viable "<<viable<<" eNodes "<<edgeNodes<<" hits "<<hits<<endl;
 }
}
