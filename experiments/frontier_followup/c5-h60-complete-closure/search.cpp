#include <algorithm>
#include <array>
#include <cassert>
#include <bitset>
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
int nbad, ngood, zeros, coreN, targetC, targetGG; long long cores=0,nodes=0,leaves=0,coreTouchPrune=0,singleTouchPrune=0,pairControlPrune=0; double mx=0;
bool klab(G const&g,int n){
 const auto q=cliques(g,n);
 for(unsigned C:q)for(unsigned D:q)if(C<D&&pc(C&D)>=2)return false;
 for(unsigned C:q){
  int cnt1=0,cnt2=0;
  for(int i=0;i<n;i++)if(!(C>>i&1)){
   unsigned w=g[i]&C;int k=pc(w);if(k==0||k>2)return false;
   if(k==1){if(++cnt1>6)return false;}
   else {if(++cnt2>6)return false;}
  }
  for(unsigned a=C;a;a&=a-1)for(unsigned b=(a&(a-1));b;b&=b-1){
   int i=__builtin_ctz(a),j=__builtin_ctz(b);unsigned w=(g[i]&g[j])&~C;
   if(pc(w)>3)return false;
   if(pc(w)==3)for(unsigned z=w;z;z&=z-1)if(g[__builtin_ctz(z)]&w)return false;
  }
 }
 return true;
}
bool all(G const&g,int n){return klab(g,n)&&ok(g,n)&&force(g,n);}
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
int deleted_touch(G const&g,int a,int b,int c,int d){
 unsigned m=(1u<<a)|(1u<<b)|(1u<<c)|(1u<<d);
 return pc(g[a])+pc(g[b])+pc(g[c])+pc(g[d])-(pc(g[a]&m)+pc(g[b]&m)+pc(g[c]&m)+pc(g[d]&m))/2;
}
bool touch12(G const&g){
 for(int a=0;a<16;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++)
  if(deleted_touch(g,a,b,c,d)<24)return false;
 return true;
}

struct U {
 array<uint64_t,4> b{};
 explicit operator bool()const{return b[0]||b[1]||b[2]||b[3];}
 void set(int i){b[i/64]|=UINT64_C(1)<<(i%64);}
 void pop(){for(auto&v:b)if(v){v&=v-1;return;}}
 U& operator&=(const U&t){for(int i=0;i<4;i++)b[i]&=t.b[i];return *this;}
 friend U operator&(U a,const U& b){a&=b;return a;}
 bool operator!=(const U&t)const{return b!=t.b;}
};
struct State {
 const G& b;
 const vector<O>& opts;
 vector<array<U,6>> allow;
 array<int,6> who{}, op{};
 array<int,6> lower{}, upper{};
 int goal;
 State(const G& b,const vector<O>& v,int goal):b(b),opts(v),allow(v.size()*6),goal(goal){}
};
int bitc(U x){int z=0;for(auto v:x.b)z+=__builtin_popcountll(v);return z;}
int bc(U x){for(int i=0;i<4;i++)if(x.b[i])return i*64+__builtin_ctzll(x.b[i]);abort();}
int mxD(State& S,U x){
 int z=-1;for(;x;x.pop())z=max(z,S.opts[bc(x)].h);return z;
}
int mnD(State& S,U x){
 int z=7;for(;x;x.pop())z=min(z,S.opts[bc(x)].h);return z;
}
void csp(G const&g,State&S,array<U,6> dom,int left,int n,int done){
 nodes++;
 if(n==6){
  if(left==0&&touch12(g)){leaves++;if(leaves<=3){cout<<"VALID ";for(int v:g)cout<<v<<" ";cout<<endl;}}
  return;
 }
 int mn=0,mx=0;
 for(int i=0;i<6;i++)if(!(done>>i&1)){
  if(!dom[i])return;S.lower[i]=mnD(S,dom[i]);S.upper[i]=mxD(S,dom[i]);
  mn+=S.lower[i];mx+=S.upper[i];
 }
 if(left<mn||left>mx)return;
 for(int mask=0;mask<64;mask++)if(pc(mask)==4){
  int debt=20,cap=0,internal=0;
  for(unsigned m=mask;m;m&=m-1){
   int j=__builtin_ctz(m);debt-=pc(S.b[j]);internal+=pc(S.b[j]&mask);
   if(done>>j&1)debt-=S.opts[S.op[j]].h;
   else cap+=S.upper[j];
  }
  debt+=internal/2;
  if(debt>min(left,cap)){singleTouchPrune++;return;}
 }
 // Pairwise arc consistency in the high degree domains.
 bool change=true;
 while(change){
  change=false;
  for(int i=0;i<6;i++)if(!(done>>i&1)){
   U z;
   for(U t=dom[i];t;t.pop()){
    const int k=bc(t),h=S.opts[k].h;
    if(left-h<mn-S.lower[i]||left-h>mx-S.upper[i])continue;
    bool ok=true;
    for(int j=0;j<6;j++)if(i!=j&&!(done>>j&1)&&!(S.allow[6*k+i][j]&dom[j])){ok=false;break;}
    if(ok)z.set(k);
   }
   if(!z)return;
   if(z!=dom[i]){dom[i]=z;change=true;}
  }
 }
 int k=-1;
 for(int i=0;i<6;i++)if(!(done>>i&1)&&
    (k<0||bitc(dom[i])<bitc(dom[k])||(bitc(dom[i])==bitc(dom[k])&&pc(S.b[i])>pc(S.b[k]))))k=i;
 assert(k>=0);
 for(U m=dom[k];m;m.pop()){
  const int z=bc(m),h=S.opts[z].h;
  G q=g;for(unsigned t=S.opts[z].mask;t;t&=t-1)add(q,coreN+n,__builtin_ctz(t));
  for(int j=0;j<n;j++)if(S.b[k]>>S.who[j]&1)add(q,coreN+n,coreN+j);
  if(!all(q,coreN+n+1))continue;
  auto next=dom;for(int j=0;j<6;j++)if(j!=k&&!(done>>j&1))next[j]&=S.allow[6*z+k][j];
  S.who[n]=k;S.op[k]=z;
  csp(q,S,next,left-h,n+1,done|(1<<k));
 }
}
bool commonTwo(G const&C,const G&R,int i,int j,int a,int b){
 unsigned m=a&b,t=R[i]&R[j];int c=pc(m)+pc(t);if(c>5)return false;
 int edge=0;
 for(unsigned w=m;w;w&=w-1){int k=pc(C[__builtin_ctz(w)]&m);if(k>1)return false;edge+=k;}
 for(unsigned w=t;w;w&=w-1){int k=pc(R[__builtin_ctz(w)]&t);if(k>1)return false;edge+=k;}
 return c<5||edge<=2;
}
vector<array<bool,2>> precompute(G const&C,const vector<O>& opts){
 vector<array<bool,2>> compat(opts.size()*opts.size());
 for(int i=0;i<(int)opts.size();i++)for(int j=0;j<=i;j++)for(int e=0;e<2;e++){
  G h=C;for(unsigned z=opts[i].mask;z;z&=z-1)add(h,coreN,__builtin_ctz(z));
  for(unsigned z=opts[j].mask;z;z&=z-1)add(h,coreN+1,__builtin_ctz(z));
  if(e)add(h,coreN,coreN+1);
  compat[i*opts.size()+j][e]=compat[j*opts.size()+i][e]=all(h,coreN+2);
 }
 return compat;
}
void pairSearch(G const&C,const G&R,const vector<O>& opts,const vector<array<bool,2>>& compat,int need,int dmax){
 assert(opts.size()<=256);
 State S(R,opts,need);array<U,6> dom{};
 vector<int> use;
 for(int x=0;x<(int)opts.size();x++)if(opts[x].h+5*dmax>=need)use.push_back(x);
 for(int i=0;i<6;i++)for(int x:use) dom[i].set(x);
 for(int i=0;i<6;i++)for(int j=0;j<i;j++)for(int x:use)for(int y:use){
  if(!compat[x*opts.size()+y][(R[i]>>j)&1])continue;
  if(!commonTwo(C,R,i,j,opts[x].mask,opts[y].mask))continue;
  S.allow[6*x+i][j].set(y);S.allow[6*y+j][i].set(x);
 }
 csp(C,S,dom,need,0,0);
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
 // Even placing every future single's best feasible one-vertex mask into
 // this same four-set may be insufficient. This is a safe optimistic cap.
 for(int a=0;a<coreN;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){
  int touch=deleted_touch(C,a,b,c,d);
  if(touch+6*4<24){coreTouchPrune++;return;}
  int maxTo=0,Q=(1<<a)|(1<<b)|(1<<c)|(1<<d);
  for(auto v:pool)maxTo=max(maxTo,pc(v.mask&Q));
  if(touch+6*maxTo<24){coreTouchPrune++;return;}
 }

 vector<array<bool,2>> compat;
 for(auto const&B:bads){
  int m=ed(B,nbad),need=targetC-m-eg,bd=0;
  for(int i=0;i<nbad;i++)bd+=pc(B[i])*(pc(B[i])-1)/2;
  int maxBG=(nbad*(nbad-1)/2*(ngood+5)-bd)/(nbad-1);
  if(need<0||need>nbad*hi||need>maxBG)continue;
  if(compat.empty())compat=precompute(C,pool);
  pairSearch(C,B,pool,compat,need,hi);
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
  bool ok=(lab[i]^lab[j])==15;
  if(ok)E.push_back(16*(i+4)+(j+4));
 }
 if(E.size()>20)abort();
 for(unsigned m=0;m<(1u<<E.size());m++){
  int ne=pc(m);
  int limit=nbad==3?22:nbad==4?28:nbad==5?34:39;
  if(ne+limit<targetC)continue;
  G C=A;for(auto z=m;z;z&=z-1){int i=E[__builtin_ctz(z)];add(C,i/16,i%16);}
  classify(C,ne);
 }
}
int main(int argc,char**argv){
 nbad=atoi(argv[1]);zeros=atoi(argv[2]);assert(nbad==6&&zeros==0);ngood=12-nbad;coreN=4+ngood;targetC=60-(6+24-nbad-zeros);
 badlist();
 for(int mask=0;mask<4096;mask++){
  V v(6);int z=0;for(int j=0;j<6;j++)z+=(v[j]=mask>>(2*j)&3);
  if(z==ngood&&canonical(v)){
  string name;for(int k:v)name+=char('0'+k);
  if(name=="000033"||name=="001023"||name=="002022"||name=="003300")continue;
  if(argc>3&&name!=argv[3])continue;
  long long oldC=cores,oldN=nodes,oldL=leaves,oldT=coreTouchPrune,oldS=singleTouchPrune;
  core(v); cout<<"LABEL ";for(auto a:v)cout<<a;
  cout<<" "<<cores-oldC<<" "<<nodes-oldN<<" "<<leaves-oldL<<" "<<coreTouchPrune-oldT<<" "<<singleTouchPrune-oldS<<endl;
 }
 }
 cout<<nbad<<" "<<zeros<<" exterior "<<targetC<<" cores "<<cores<<" nodes "<<nodes<<" surviving "<<leaves<<" coreTouchPrune "<<coreTouchPrune<<" singlesTouchPrune "<<singleTouchPrune<<endl;
}
