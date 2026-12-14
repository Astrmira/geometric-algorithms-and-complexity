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
   deficit+=2-k;if(deficit>8)return false;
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
  if(touch-inside/2<22)return false;
 }
 return true;
}
bool all(G const&g,int n){return ok(g,n)&&force(g,n)&&klab(g,n);}
array<int,6> labels{3,5,9,6,10,12};
vector<V> prem;
bool canonical(const V &L){
 array<int,4> p{0,1,2,3};
 do{V t(6);for(int i=0;i<6;i++){
  int z=0;for(int j=0;j<4;j++)if(labels[i]>>j&1)z|=1<<p[j];
  t[find(labels.begin(),labels.end(),z)-labels.begin()]=L[i];
 }if(t<L)return false;}while(next_permutation(p.begin(),p.end()));return true;
}
vector<G> bads;
void badlist(){
 int n=nbad;V es;for(int i=0;i<n;i++)for(int j=0;j<i;j++)es.push_back(16*i+j);
 for(unsigned m=0;m<(1u<<es.size());m++){
  G g{};for(auto x=m;x;x&=x-1){int i=es[__builtin_ctz(x)];add(g,i/16,i%16);}
  if(!all(g,n))continue;
  V p(n);for(int i=0;i<n;i++)p[i]=i;
  bool yes=true;do{
   G z{};for(int j=0;j<n;j++)for(int k=0;k<j;k++)if(g[j]>>k&1)add(z,p[j],p[k]);
   if(z<g){yes=false;break;}
  }while(next_permutation(p.begin(),p.end()));
  if(yes)bads.push_back(g);
 }
}
struct O{int mask;int h;int zero;};
void dfs(G const&g,G const&bad,V const&maxB,vector<O>const& pool,int i,int left,int nz){
 nodes++;
 if(i==nbad){
  if(!left&&!nz&&touch12(g)){leaves++;if(leaves<=3){cout<<"VALID "<<nbad<<","<<zeros<<","<<targetGG<<" ";for(int v:g)cout<<v<<" ";cout<<endl;}}
  return;
 }
 if(nz<0 || nz>nbad-i||left>maxB[i]||left<0)return;
 for(auto [m,h,z]:pool){
  if(h>left||left-h>maxB[i+1]||nz<z||nz-z>nbad-i-1)continue;
  G q=g;
  for(unsigned w=m;w;w&=w-1)add(q,coreN+i,__builtin_ctz(w));
  for(unsigned w=bad[i]&((1u<<i)-1);w;w&=w-1)add(q,coreN+i,coreN+__builtin_ctz(w));
  if(all(q,coreN+i+1))dfs(q,bad,maxB,pool,i+1,left-h,nz-z);
 }
}
void classify(G const&C,int eg){
 if(!all(C,coreN))return;
 cores++;targetGG=eg;
 vector<O> pool;
 for(int cm: {0,1,2,4,8}){
  if(!cm&&!zeros)continue;
  for(unsigned m=0;m<(1u<<ngood);m++){
   G D=C;int opt=cm|(m<<4);
   for(unsigned w=opt;w;w&=w-1)add(D,coreN,__builtin_ctz(w));
   if(all(D,coreN+1))pool.push_back({opt,pc(m),!cm});
  }
 }
 int hi=0;for(auto v:pool)hi=max(hi,v.h);
 if(!hi)return;
 for(auto const&B:bads){
  int m=ed(B,nbad),need=targetC-m-eg,bd=0;
  for(int i=0;i<nbad;i++)bd+=pc(B[i])*(pc(B[i])-1)/2;
  int maxBG=(nbad*(nbad-1)/2*(ngood+5)-bd)/(nbad-1);
  if(need<0||need>nbad*hi||need>maxBG)continue;
  V maxB(nbad+1); for(int i=0;i<nbad;i++)maxB[i]=hi*(nbad-i);
  dfs(C,B,maxB,pool,0,need,zeros);
 }
}
void core(V const& L){
 G A{};block(A,0,63);V lab;
 for(int i=0;i<6;i++)for(int j=0;j<L[i];j++){
  int x=4+lab.size();lab.push_back(labels[i]);
  for(int b=0;b<4;b++)if(labels[i]>>b&1)add(A,x,b);
 }
 if(!all(A,coreN))return;
 V E;
 for(int i=0;i<ngood;i++)for(int j=0;j<i;j++){
  bool ok=(lab[i]^lab[j])==15 || (lab[i]==lab[j]&&L[find(labels.begin(),labels.end(),lab[i])-labels.begin()]==2);
  if(ok)E.push_back(16*(i+4)+(j+4));
 }
 if(E.size()>20)abort();
 for(unsigned m=0;m<(1u<<E.size());m++){
  int ne=pc(m);
  int limit=0;
  // Bound sum of remaining internal and mixed edges by exact degree balancing.
  for(int r=0;r<=nbad*(nbad-1)/2;r++){
   int a=2*r/nbad,b=2*r%nbad;
   int c=(nbad-b)*a*(a-1)/2+b*a*(a+1)/2;
   int h=(nbad*(nbad-1)/2*(ngood+5)-c)/(nbad-1);
   limit=max(limit,r+h);
  }
  if(ne+limit<targetC)continue;
  G C=A;for(auto z=m;z;z&=z-1){int i=E[__builtin_ctz(z)];add(C,i/16,i%16);}
  classify(C,ne);
 }
}
int main(int argc,char**argv){
 nbad=atoi(argv[1]);zeros=atoi(argv[2]);ngood=12-nbad;coreN=4+ngood;targetC=58-(6+24-nbad-zeros);
 badlist();
 for(int mask=0;mask<4096;mask++){
  V v(6);int z=0;for(int j=0;j<6;j++)z+=(v[j]=mask>>(2*j)&3);
  if(z==ngood&&canonical(v))core(v);
 }
 cout<<nbad<<" "<<zeros<<" exterior "<<targetC<<" cores "<<cores<<" nodes "<<nodes<<" surviving "<<leaves<<endl;
}
