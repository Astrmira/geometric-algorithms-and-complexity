#define main inherited_main
#include "base.cpp"
#undef main
#include "packed.h"
using LL=long long;
V second(V r){
 auto p=aut(62);V ans;for(int m:r){bool ok=true;for(auto a:p){int x=0;for(int z=0;z<16;z++)if(m>>z&1)x|=1<<(4*(z/4)+a[z%4]);if(x<m)ok=false;}if(ok)ans.push_back(m);}return ans;
}
struct M{int m,d;}; vector<M> Pool;
LL stage[5],local[5],surv[5];
bool touch(G const& h){for(unsigned c:QUAD)if(count4(h,c)+crossn(h,c,65535^c)<21)return false;return true;}
G site(G g,int n,int m){for(unsigned q=m;q;q&=q-1)add(g,n,__builtin_ctz(q));return g;}
void place(const G&g,vector<M> const& p,int i,int k,int left,int maxR){
 stage[k]++;
 if(k==4){
  int r=maxR-left;
  if(r>2)for(int s=0;s<12;s+=4)if(crossn(g,15u<<s,61440)>12-r)return;
  for(int x=0;x<64;x++)if(pc(x)==r){
   G h=g;block(h,12,x);if(!safe(h,16))continue;
   local[r]++;
   assert(ed(h,16)==57);
   if(touch(h)&&!fourD(h)){surv[r]++;if(surv[r]<3){cout<<"SURV ";for(auto y:h)cout<<y<<" ";cout<<endl;}}
  }
  return;
 }
 for(int j=i;j<(int)p.size()&&p[j].d*(4-k)<=left;j++){
  G h=site(g,12+k,p[j].m);
  if(safe(h,13+k))place(h,p,j,k+1,left-p[j].d,maxR);
 }
}
void tryR(G const&g,int L,int rhi){
  vector<M> p;
  for(auto m:Pool){if(L==17&&m.d>0&&p.empty())return;if(safe(site(g,12,m.m),13))p.push_back(m);}
  place(g,p,0,0,L+rhi-18,rhi);
}
int main(int argc,char**argv){
 assert(argc==2);int L=atoi(argv[1]),rhi=4;assert(17<=L&&L<=21);
 for(int a=0;a<16;a++)if(pc(a)<=2)for(int b=0;b<16;b++)if(pc(b)<=2)for(int c=0;c<16;c++)if(pc(c)<=2){
   int d=6-pc(a)-pc(b)-pc(c);if(d<=L+rhi-18)Pool.push_back({a|(b<<4)|(c<<8),d});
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
