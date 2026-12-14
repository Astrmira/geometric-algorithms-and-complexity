#define main inherited_main
#include "../c5-h56-packing-three-complete/base.cpp"
#undef main
#include "../c5-h56-packing-three-complete/packed.h"
using LL=long long;
V second(V r){
 auto p=aut(62);V ans;for(int m:r){bool ok=true;for(auto a:p){int x=0;for(int z=0;z<16;z++)if(m>>z&1)x|=1<<(4*(z/4)+a[z%4]);if(x<m)ok=false;}if(ok)ans.push_back(m);}return ans;
}
struct M{int m,d;}; vector<M> Pool;
LL stage[5],local[5],surv[5];
bool touch(G const& h){for(unsigned c:QUAD)if(count4(h,c)+crossn(h,c,65535^c)<22)return false;return true;}
G site(G g,int n,int m){for(unsigned q=m;q;q&=q-1)add(g,n,__builtin_ctz(q));return g;}
int target[3];
unsigned char prefixset[8][5][65536];
int missing[6][2];
void prep(){
 int r=0;
 for(int i=0;i<4;i++)for(int j=0;j<i;j++,r++){
   missing[r][0]=i;missing[r][1]=j;
   G z{};block(z,4,62);
   for(int a=0;a<4;a++)for(int b=0;b<a;b++)if(a!=i||b!=j)add(z,a,b);
   for(int m=0;m<65536;m++){
    int e=pc(m);if(e<3||e>7)continue;
    G h=z;cross(h,0,4,m);bool cap=true;
    for(int k=0;k<4;k++)if(pc(h[k]&240)>2||pc(h[k+4]&15)>2)cap=false;
    if(cap&&safe(h,8))for(int k=1;k<=4;k++)prefixset[e][k][m&((1<<(4*k))-1)]|=1<<r;
   }
 }
}
void place(const G&g,vector<M> const& p,int i,int k,int left,int maxR){
 stage[k]++;
 if(k==4)return;
 for(int j=i;j<(int)p.size()&&p[j].d*(4-k)<=left;j++){
  G h=site(g,12+k,p[j].m);
  unsigned hits=0;
  int mask[3]={};
  for(int u=0;u<3;u++)for(int y=0;y<=k;y++)mask[u]|=((h[12+y]>>(4*u))&15)<<(4*y);
  for(int lost=0;lost<6;lost++){
   unsigned work=63;
   for(int u=0;u<3;u++){int e=target[u]-(lost<3 ? (u==lost) : (u==lost-3 ? -1 : 1)); if(e>7){work=0;break;}work&=prefixset[e][k+1][mask[u]];}
   hits|=work;
  }
  if(!hits)continue;
  bool pass=true;
  if(k>0){
    int needPair=pc(h[12+k])+pc(h[12]);
    for(int u=0;u<12&&pass;u++)for(int v=0;v<u;v++){
      int mask=4095|4096|(1<<(12+k));
      if(pc(h[u]&mask)+pc(h[v]&mask)-(int(h[u]>>v)&1)<needPair){pass=false;break;}
    }
  }
  if(!pass||!safe(h,13+k))continue;
  for(unsigned bits=hits;bits;bits&=bits-1){
   auto q=__builtin_ctz(bits);
   G y=h;
   for(int a=0;a<=k;a++)for(int b=0;b<a;b++)if(a!=missing[q][0]||b!=missing[q][1])add(y,a+12,b+12);
   if(!safe(y,13+k))continue;
   if(k<3){place(h,p,j,k+1,left-p[j].d,maxR);break;}
   stage[4]++;
   assert(ed(y,16)==55);
   if(touch(y)){
    surv[4]++;cout<<"SURVIVOR";for(auto u:y)cout<<" "<<u;cout<<endl;
   }
  }
 }
}
using Key=array<unsigned long long,12>;
map<Key,vector<G>> previous;
bool iso(const G&a,const G&b,int n,int covered,int* f){
 if(n==12)return true;
 for(int j=0;j<12;j++)if(!(covered>>j&1)&&pc(a[n])==pc(b[j])){
  int i=0;while(i<n&&((a[n]>>i&1)==(b[j]>>f[i]&1)))i++;
  if(i==n){f[n]=j;if(iso(a,b,n+1,covered|(1<<j),f))return true;}
 }
 return false;
}
bool seen(const G&g){
 Key k{};
 for(int i=0;i<12;i++){
   for(int j=0;j<12;j++)if(g[i]>>j&1)k[i]+=1ULL<<(pc(g[j])*4);
   k[i]+=1ULL<<(32+pc(g[i]));
 }
 sort(k.begin(),k.end());
 auto& pool=previous[k];int f[12];
 for(auto&h:pool)if(iso(g,h,0,0,f))return true;
 pool.push_back(g);return false;
}
void tryR(G const&g,int L,int rhi){
  vector<M> p;
  unsigned req[7]{};
  int hi=6;
  for(int i=0;i<12;i++){
    int d=pc(g[i])+18-L;
    hi=min(hi,d+1);
    if(d<6)req[d+1]|=1<<i;
  }
  target[0]=crossn(g,240,3840);target[1]=crossn(g,15,3840);target[2]=crossn(g,15,240);
  int need=40-L-rhi;
  if(hi*4<need||seen(g))return;
  for(auto m:Pool){
    if(p.empty()&&4*(6-m.d)<need)return;
    if(!p.empty()&&3*(6-p.front().d)+(6-m.d)<need)break;
    int d=6-m.d;if(d>hi||(m.m&req[d])!=req[d])continue;
    if(safe(site(g,12,m.m),13))p.push_back(m);
  }
  if(!p.empty())place(g,p,0,0,L+rhi-16,rhi);
}
int main(int argc,char**argv){
 assert(argc==2);int L=atoi(argv[1]),rhi=5;assert(L==18);prep();
 for(int a=0;a<16;a++)if(pc(a)<=2)for(int b=0;b<16;b++)if(pc(b)<=2)for(int c=0;c<16;c++)if(pc(c)<=2){
   int d=6-pc(a)-pc(b)-pc(c);if(d<=L+rhi-16)Pool.push_back({a|(b<<4)|(c<<8),d});
 }
 sort(Pool.begin(),Pool.end(),[](M a,M b){return tie(a.d,a.m)<tie(b.d,b.m);});
 V J[9][3];
 for(int e=2;e<=7;e++){
  for(int m:masks(62,62,e,true,true)){
   G g{};block(g,0,62);block(g,4,62);cross(g,0,4,m);
   if(safe(g,8))J[e][0].push_back(m);
  }
  J[e][1]=normal(J[e][0],62,62);J[e][2]=second(J[e][0]);
 }
 for(int e1=7;e1>=2;e1--)for(int e2=e1;e2>=2;e2--){
  int e3=L-e1-e2;if(e3>e2||e3<2)continue;
  for(int i=0;i<5;i++)stage[i]=local[i]=surv[i]=0;
  LL tries=0,ok12=0;
  for(int a:J[e1][1])for(int b:J[e2][2]){
   G h{};for(int i=0;i<12;i+=4)block(h,i,62);cross(h,0,4,a);cross(h,0,8,b);
   if(!safe(h,12))continue;
   for(int z:J[e3][0]){
    G g=h;cross(g,4,8,z);tries++;
    if(!safe(g,12))continue;
    ok12++;tryR(g,L,rhi);
   }
  }
  cout<<L<<" "<<e1<<","<<e2<<","<<e3<<" tried "<<tries<<" triple-safe "<<ok12;
  for(int r=0;r<=4;r++)cout<<" | "<<r<<":"<<stage[r]<<","<<local[r]<<","<<surv[r];
  cout<<endl;
 }
}
