#include "shell.hpp"
V labels{3,5,6,9,10,12,1,2,4,8,0};
int m[8],q; long long profiles[17],alive[17][18],hits[17][9];
using L=unsigned long long;
set<L> allowed;
L sig(G const&g,int mask){
 L x[16]={},y[8]={};int cnt=0;
 for(int s=mask;s;s&=s-1){
 int i=__builtin_ctz(s);x[i]=pc(g[i]&mask);
 }
 for(int s=mask;s;s&=s-1){
 int i=__builtin_ctz(s);
 L z=0;for(int j=g[i]&mask;j;j&=j-1)z+=1ULL<<(3*x[__builtin_ctz(j)]);
 y[cnt++]=z*16+x[i];}
 sort(y,y+8);
 L z=0;for(L w:y)z=z*788081523ULL+w;return z;
}
bool permit(G const&g,int n){
 int joins0=(1<<n)-1,e=ed(g,n);
 for(int i=0;i<n;i++){
 int ei=e-pc(g[i]); if(n==9&&ei==17&&!allowed.count(sig(g,joins0^(1<<i))))return false;
 if(n==10)for(int j=0;j<i;j++)if(ei-pc(g[j])+int(g[i]>>j&1)==17&&!allowed.count(sig(g,joins0^(1<<i)^(1<<j))))return false;
 }
 return true;
}
long long got[17];
bool keep(G const&g){
 for(int i=0;i<8;i++)for(int j=0;j<i;j++)for(int k=0;k<j;k++)for(int l=0;l<k;l++){
  int u=15|(1<<(4+i))|(1<<(4+j))|(1<<(4+k))|(1<<(4+l));
  int e=6+pc(g[4+i]&u)+pc(g[4+j]&u)+pc(g[4+k]&u)+pc(g[4+l]&u);
  e+=pc(m[i])+pc(m[j])+pc(m[k])+pc(m[l]);e=(e+6)/2;
  if(e>17||(e==17&&!allowed.count(sig(g,u))))return false;
 }
 return true;
}
using A=array<int,8>;
using Word=unsigned long long;
using Block=array<Word,32>;
vector<G> joins0;
Block same[256][256][2];
long long pairs0,tests,end0;
int target;
struct Single{G r;A x;};
map<L,vector<Single>> bal;
void addbal(G const&h,int e){
 if(e+2*q!=42-target)return;
 G g{};A x{};for(int i=0;i<8;i++){g[i]=h[4+i]>>4;x[i]=m[i];}
 bal[sig(g,255)].push_back({g,x});
}

struct Frame{G g;int p;vector<A> labels0;};
map<L,vector<Frame>> bag;
void additem(G const&h,int e){
 if(e+2*q<=42-target){addbal(h,e);return;}
 G g{};A x{},v{};int used=0;
 for(int i=0;i<8;i++){
 int score=-1,jj=-1;
 for(int j=0;j<8;j++)if(!(used>>j&1)){int a=pc((h[4+j]>>4)&used)*16+pc(h[4+j]>>4);if(a>score){score=a;jj=j;}}
 v[i]=jj;x[i]=m[jj];used|=1<<jj;
 for(int l=0;l<i;l++)if(h[4+jj]>>(v[l]+4)&1)add(g,i,l);
 }
 int p=42-target-e-q;
 auto &pool=bag[sig(g,255)];
 for(auto&f:pool)if(f.p==p){
 A map0{},w{};
 auto rec=[&](auto self,int i,int avail)->bool{
  if(i==8)return true;
  for(int z=avail;z;z&=z-1){
   int j=__builtin_ctz(z);if(pc(f.g[i])!=pc(g[j]))continue;
   bool ok=true;for(int k=0;k<i;k++)if((f.g[i]>>k&1)!=(g[j]>>map0[k]&1)){ok=false;break;}
   if(ok){map0[i]=j;w[i]=x[j];if(self(self,i+1,avail^(1<<j)))return true;}
  }
  return false;};
 if(rec(rec,0,255)){f.labels0.push_back(w);return;}
 }
 pool.push_back({g,p,{x}});
}
void combine(G const&g,A const&x,A const&y){
 pairs0++;int tags[8];for(int i=0;i<8;i++)tags[i]=x[i]+16*y[i];
 Block live;int n=(joins0.size()+63)/64;for(int k=0;k<n;k++)live[k]=~0ULL;
 for(int bit=1;bit>=0;bit--)for(int i=1;i<8;i++)for(int j=0;j<i;j++)if(int(g[i]>>j&1)==bit){
 auto &z=same[tags[i]][tags[j]][bit];Word sum=0;
 for(int k=0;k<n;k++){live[k]&=z[k];sum|=live[k];}if(!sum)return;
 }
 for(int k=0;k<n;k++)for(auto l=live[k];l;l&=l-1){
  G h=joins0[64*k+__builtin_ctzll(l)];tests++;
  for(int i=0;i<8;i++)h[8+i]=tags[i]|(g[i]<<8);
  for(int i=0;i<8;i++)for(int l=tags[i];l;l&=l-1)h[__builtin_ctz(l)]|=1<<(8+i);
  if(safe(h,16)){end0++;if(end0<4){for(auto v:h)cout<<v<<" ";cout<<endl;}}
 }
}
void pair0(Single const& a,Single const&b){
 int p[8]={};A y{};
 auto rec=[&](auto self,int i,int avail)->void{
 if(i==8){combine(a.r,a.x,y);return;}
 for(int x=avail;x;x&=x-1){
 int j=__builtin_ctz(x);if(pc(a.r[i])!=pc(b.r[j]))continue;
 bool z=true;for(int k=0;k<i;k++)if((a.r[i]>>k&1)!=(b.r[j]>>p[k]&1)){z=false;break;}
 if(z){p[i]=j;y[i]=b.x[j];self(self,i+1,avail^(1<<j));}
 }
 };
 rec(rec,0,255);
}

long long depth[9];
int less0[16],equal0[16];
void decorate(Frame const&f,G s,int r,int rem,A&y,int sym){
 depth[r]++;
 if(r==8){assert(!rem);if(keep(s))for(auto&x:f.labels0)combine(f.g,x,y);return;}
 for(int a:labels){
  if(sym&less0[a]||pc(a)>rem||pc(a)+2*(7-r)<rem)continue;
  bool ok=true;
  if(pc(a)==2)for(int z=f.g[r]&((1<<r)-1);z;z&=z-1){int b=y[__builtin_ctz(z)];if(pc(b)==2&&b!=a&&(a&b)){ok=false;break;}}
  if(!ok)continue;
  G h=s;int row=a|((f.g[r]&((1<<r)-1))<<4);for(int z=row;z;z&=z-1)add(h,4+r,__builtin_ctz(z));
  if(!safe(h,5+r))continue;
  y[r]=a;m[r]=a;decorate(f,h,r+1,rem-pc(a),y,sym&equal0[a]);
 }
}
struct Cache {
 int b;G f{};unsigned short opts[16]={}, compat[256][16][2]={};
};
vector<Cache> T; long long node[5][9],tries[5];
int wmax[1<<16];
void initT(){
 for(int i=1;i<65536;i++)wmax[i]=max(wmax[i&(i-1)],pc(__builtin_ctz(i)));
 for(int b=target;b<=target;b++)for(int z:masks(63,63,b,true)){
  bool sorted=true;for(int j=1;j<4;j++)if(((z>>4*j)&15)<((z>>4*(j-1))&15))sorted=false;
  if(!sorted)continue;
  Cache t;t.b=b;block(t.f,0,63);block(t.f,4,63);cross(t.f,4,0,z);if(!safe(t.f,8))continue;
  for(int x:labels)for(int y:labels){
    G h=t.f;for(int l=x|(y<<4);l;l&=l-1)add(h,8,__builtin_ctz(l));
    if(!safe(h,9))continue;t.opts[x]|=1<<y;
    for(int a:labels)for(int d:labels){
      G g=h;for(int l=a|(d<<4);l;l&=l-1)add(g,9,__builtin_ctz(l));
      for(int u=0;u<=1;u++){
       if(u)add(g,8,9);
       if(safe(g,10))t.compat[x+y*16][a][u]|=1<<d;
      }
    }
  }
  T.push_back(t);
  set<int> seen;
  for(auto perm:aut(63)){
   int u=0;for(int i=0;i<4;i++)u|=((z>>(4*perm[i]))&15)<<(4*i);
   if(!seen.insert(u).second)continue;
   G f{};block(f,0,63);block(f,4,63);cross(f,4,0,u);
   int j=joins0.size();assert(j<2048);joins0.push_back(f);
   int tr[16]={};for(int w:labels)for(int i=0;i<4;i++)if(w>>i&1)tr[w]|=1<<perm[i];
   for(int x:labels)for(int y:labels)if(t.opts[x]>>tr[y]&1)
   for(int a:labels)for(int d:labels)if(t.opts[a]>>tr[d]&1)
   for(int bit=0;bit<2;bit++)if(t.compat[x+16*tr[y]][a][bit]>>tr[d]&1)same[x+y*16][a+d*16][bit][j/64]|=1ULL<<(j%64);
  }
 }
}
void row(G g,int r,int e,int maxe,int goal){
 hits[q][r]++;
 if(r==8){alive[q][e]++;if(keep(g)){++got[q];additem(g,e);}return;}
 if(e+maxe<goal)return;
 int must=0;
 for(int i=0;i<r;i++)if(pc(m[i])<2||pc(m[r])<2||(m[i]==m[r]||!(m[i]&m[r])))must|=1<<i;
 for(int mask=must;mask>=0;mask=mask?(mask-1)&must:-1){
 if(e+pc(mask)+maxe-pc(must)<goal||e+pc(mask)>17)continue;
 G h=g;for(int z=m[r]|mask<<4;z;z&=z-1)add(h,4+r,__builtin_ctz(z));
 if(!safe(h,5+r))continue;
 bool can=true;for(int i=0;i<r;i++)if(m[i]==m[r]){
  int a=h[4+i]&(1<<(4+i))-1,b=h[4+r]&(1<<(4+i))-1;if(a>b)can=false;
 }
 if(can)row(h,r+1,e+pc(mask),maxe-pc(must),goal);
 }
}
void gen(int r,int first,int sum){
 if(sum+2*(8-r)<11)return;
 if(r<8){for(int j=first;j<int(labels.size());j++){m[r]=labels[j];gen(r+1,j,sum+pc(m[r]));}return;}
 q=sum;int avail=0;for(int i=0;i<8;i++)for(int j=0;j<i;j++)if(pc(m[i])<2||pc(m[j])<2||(m[i]==m[j]||!(m[i]&m[j])))avail++;
 if(avail<38-2*q)return;
 for(auto p:aut(63)){
  V a,b;for(int z:m){int t=0;for(int i=0;i<4;i++)if(z>>i&1)t|=1<<p[i];a.push_back(t);b.push_back(z);}
  sort(a.begin(),a.end());sort(b.begin(),b.end());if(a<b)return;
 }
 profiles[q]++;
 G g{};block(g,0,63);row(g,0,0,avail,38-2*q);
}
int main(int argc,char**argv){
 target=atoi(argv[1]);assert(target>=1&&target<=4);
 init(17);assert(shells.size()==39);
 for(int i:V{6,13,15,18,20,26,28})allowed.insert(sig(shells[i-1],255));
 initT();cout<<"b "<<target<<" joins "<<T.size()<<" labeled "<<joins0.size()<<endl;
 gen(0,0,0);
 int total=0;
 for(int q=11;q<=16;q++){
  int e=17;while(!alive[q][e])e--;
  cout<<q<<" profiles "<<profiles[q]<<" max "<<e<<" kept "<<got[q]<<endl;
  assert(e+2*q<42);
 }
 for(auto&[key,v]:bal){
  total+=v.size();for(int i=0;i<int(v.size());i++)for(int l=0;l<=i;l++)pair0(v[i],v[l]);
 }
 cout<<"balanced charts "<<total<<" pairs "<<pairs0<<" checks "<<tests<<" alive "<<end0<<endl;
 assert(!end0);pairs0=tests=end0=0;
 int b=0;for(auto&perm:aut(63)){
  for(int a:labels){int v=0;for(int i=0;i<4;i++)if(a>>i&1)v|=1<<perm[i];if(v<a)less0[a]|=1<<b;if(v==a)equal0[a]|=1<<b;}b++;
 }
 int j=0;long long tot=0;for(auto&[_,l]:bag)for(auto&f:l){
  G s{};block(s,0,63);A y{};tot+=f.labels0.size();
  decorate(f,s,0,f.p,y,(1<<24)-1);
  ++j;
 }
 cout<<"unbalanced frames "<<j<<" charts "<<tot<<" pairs "<<pairs0<<" checks "<<tests<<" alive "<<end0<<endl;
 assert(!end0);
}
