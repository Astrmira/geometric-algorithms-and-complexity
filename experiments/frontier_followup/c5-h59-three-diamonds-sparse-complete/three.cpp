#define main inherited_main
#include "base.cpp"
#undef main
using LL=long long;
V second(V r){
 auto p=aut(62);V ans;for(int m:r){bool ok=true;for(auto a:p){int x=0;for(int z=0;z<16;z++)if(m>>z&1)x|=1<<(4*(z/4)+a[z%4]);if(x<m)ok=false;}if(ok)ans.push_back(m);}return ans;
}
struct M{int m,d;}; vector<M> Pool;
LL nd[5],full[5],total[5],num[5],prefix[5];int rst;
bool touch(const G& h){for(unsigned c:QUAD)if(count4(h,c)+crossn(h,c,65535^c)<23)return false;return true;}
G setr(G g,int n,int m){for(unsigned q=m;q;q&=q-1)add(g,n,__builtin_ctz(q));return g;}
void findR(G const&g,const array<vector<M>,4>&O,const array<int,4>& order,int n,int k,int r){
 nd[r]++;
 if(n==4){if(k)return;full[r]++;if(!touch(g))return;total[r]++;if(total[r]<=2){cout<<"SURVIVOR r="<<r<<" ";for(int y:g)cout<<y<<" ";cout<<endl;}return;}
 for(auto q:O[order[n]])if(q.d<=k){
  G h=setr(g,12+order[n],q.m);
  if(safe(h,16))findR(h,O,order,n+1,k-q.d,r);
 }
}
void tryR(G const&g,int L,int rlo,int rhi){
 for(int r=rlo;r<=rhi;r++){
  int d=L+r-20; if(d<0)continue;
  // All 9 graph types of order four without a diamond or a four-clique; exact fixed shape.
  for(int c:{30,39,7,11,19,3,12,1,0})if(pc(c)==r){
    num[r]++;G h=g;block(h,12,c);array<vector<M>,4> O;
    bool empty=false;for(int j=0;j<4;j++){
     for(auto m:Pool)if(m.d<=d&&safe(setr(h,12+j,m.m),16))O[j].push_back(m);
     if(O[j].empty()){empty=true;break;}
    }
    if(empty)continue;
    array<int,4> ord{0,1,2,3};
    sort(ord.begin(),ord.end(),[&](int a,int b){return O[a].size()<O[b].size();});
    prefix[r]++;
    findR(h,O,ord,0,d,r);
  }
 }
}
int main(int argc,char**argv){
 assert(argc==4);int L=atoi(argv[1]),rlo=atoi(argv[2]),rhi=atoi(argv[3]);assert(16<=L&&L<=21&&0<=rlo&&rhi<=4&&rlo<=rhi);
 for(int a=0;a<16;a++)if(pc(a)<=2)for(int b=0;b<16;b++)if(pc(b)<=2)for(int c=0;c<16;c++)if(pc(c)<=2){
   int d=6-pc(a)-pc(b)-pc(c);if(d<=L+rhi-20)Pool.push_back({a|(b<<4)|(c<<8),d});
 }
 V J[9][3];
 for(int e=2;e<=8;e++){
  for(int m:masks(62,62,e,true,true)){
   G g{};block(g,0,62);block(g,4,62);cross(g,0,4,m);
   if(safe(g,8))J[e][0].push_back(m);
  }
  J[e][1]=normal(J[e][0],62,62);J[e][2]=second(J[e][0]);
 }
 for(int e1=8;e1>=2;e1--)for(int e2=e1;e2>=2;e2--){
  int e3=L-e1-e2;if(e3>e2||e3<2)continue;
  for(int i=0;i<5;i++)nd[i]=full[i]=total[i]=num[i]=prefix[i]=0;
  LL tries=0,ok12=0;
  for(int a:J[e1][1])for(int b:J[e2][2]){
   G h{};for(int i=0;i<12;i+=4)block(h,i,62);cross(h,0,4,a);cross(h,0,8,b);
   if(!safe(h,12))continue;
   for(int z:J[e3][0]){
    G g=h;cross(g,4,8,z);tries++;
    if(!safe(g,12))continue;
    ok12++;tryR(g,L,rlo,rhi);
   }
  }
  cout<<L<<" "<<e1<<","<<e2<<","<<e3<<" tried "<<tries<<" triple-safe "<<ok12;
  for(int r=rlo;r<=rhi;r++)cout<<" | "<<r<<":"<<num[r]<<","<<prefix[r]<<","<<nd[r]<<","<<full[r]<<","<<total[r];
  cout<<endl;
 }
}
