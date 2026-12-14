#include "base.cpp"
#include "guard.hpp"
bool safe(G const&g,int n){return ok(g,n)&&force(g,n)&&!bad_five(g.data(),n);}
using namespace std;
vector<G> shells;
void init(int e){
 const V types{63,62,30,39,7,11,19,3,12,1,0};
 for(int a:types)for(int b:types){
  if(pc(a)<pc(b)||pc(a)+pc(b)+8<e)continue;
  for(int u:normal(masks(a,b,e-pc(a)-pc(b),pc(a)==pc(b),false),a,b)){
   G h{};block(h,0,a);block(h,4,b);cross(h,0,4,u);
   if(choose4(h,8)>pc(a)||!safe(h,8))continue;
   bool dup=false;
   for(auto &g:shells){
     V p(8);auto rec=[&](auto self,int i,int used)->bool{
       if(i==8)return true;
       for(int j=0;j<8;j++)if(!(used>>j&1)&&pc(g[j])==pc(h[i])){
         bool ok=true;for(int t=0;t<i;t++)if((h[i]>>t&1)!=(g[j]>>p[t]&1))ok=false;
         if(ok){p[i]=j;if(self(self,i+1,used|(1<<j)))return true;}
       }
       return false;
     };
     if(rec(rec,0,0)){dup=true;break;}
   }
   if(!dup)shells.push_back(h);
  }
 }
}
long long visits[9];
int A,E,B,S,T;
vector<array<int,256>> syms;
int de[256],tip[256],wgt[256];
vector<int> opts;
G O;
using U=__uint128_t; int lo(U z){return (uint64_t)z?__builtin_ctzll((uint64_t)z):64+__builtin_ctzll(z>>64);} int hi(U z){return z>>64?127-__builtin_clzll(z>>64):63-__builtin_clzll((uint64_t)z);}
U high[2]={},paid[2]={},domain[8],pairs[2][256],orderMask[256];
unsigned autmask[8];
G MainGraph;
void tables(){
 assert(opts.size()<128);
 for(unsigned i=0;i<opts.size();i++)for(int j=0;j<2;j++){int m=opts[i],a=pc(m&(j?15:240)),b=de[m]-a;if(a>=3)high[j]|=U(1)<<i;if(a>=2&&b)paid[j]|=U(1)<<i;}
 for(unsigned i=0;i<opts.size();i++)for(unsigned j=0;j<opts.size();j++){
   int m=opts[i],v=opts[j];
   if(v>=m)orderMask[m]|=U(1)<<j;
   G h=MainGraph;for(int k=0;k<8;k++){
    if(m>>k&1)add(h,8,k);
    if(v>>k&1)add(h,9,k);
   }
   if(safe(h,10))pairs[0][m]|=U(1)<<j;
   add(h,8,9);
   if(safe(h,10))pairs[1][m]|=U(1)<<j;
 }
}
void dfs(G const&g,int r,int need,int tips,int center,V const&sym){
 visits[r]++;
 if(!need&&r==8){cout<<"SURVIVOR";for(auto x:g)cout<<" "<<x;cout<<endl;return;}
 if(r==8||tips<0||center<0||need>2*(8-r)+center+tips||need<0)return;
 for(U z=domain[r];z;z&=z-1){
  int m=opts[lo(z)];
  if(S==1&&T==0&&E==17&&pc(m>>4)>=2&&(pc(m>>4)!=4||pc(O[r])!=2))continue;
  if(de[m]>need||wgt[m]>center||tip[m]>tips||need-de[m]>2*(7-r)+center-wgt[m]+(tips-tip[m]))continue;
  V st;bool ok=true;
  for(int u:sym){int z=syms[u][m];if(z<m){ok=false;break;}if(z==m)st.push_back(u);}
  if(!ok)continue;
  int row=m|(O[r]&((1<<r)-1))<<8;
  G h=g;
  for(int q=row;q;q&=q-1)add(h,8+r,__builtin_ctz(q));
  if(S<2&&T==0){
    // An extender of a part sees two vertices complete to that part.
    unsigned ext[2]={},touch[2]={};
    for(int i=8;i<=8+r;i++)for(int side=0;side<2;side++){
      int key=side?240:15;
      int witnesses=255^key;
      for(int j=8;j<=8+r;j++)if((h[j]&key)==key)witnesses|=1<<j;
      if(pc(witnesses&h[i])>=2){ext[side]++;touch[side]+=!!(h[i]&key);}
    }
    if(ext[0]>2-S||ext[1]>2-T||touch[0]>1||touch[1]>1)continue;
  }
  if(!safe(h,9+r))continue;
  if(ok){
    U save[8];int mx=0;
    for(int j=r+1;j<8;j++){
      save[j]=domain[j];
      domain[j]&=pairs[O[r]>>j&1][m];
      if(autmask[r]>>j&1)domain[j]&=orderMask[m];
      if(!domain[j])ok=false;else mx+=de[opts[hi(domain[j])]];
    }
    if(ok&&S==0){
      U future=0;
      for(int j=r+1;j<8;j++)future|=domain[j];
      int poss=min(tips-tip[m],int(bool(future&high[0]))+int(bool(future&paid[0])))
              +min(center-wgt[m],int(bool(future&high[1]))+int(bool(future&paid[1])));
      if(need-de[m]>2*(7-r)+poss)ok=false;
    }
    if(ok&&mx>=need-de[m])dfs(h,r+1,need-de[m],tips-tip[m],center-wgt[m],st);
    for(int j=r+1;j<8;j++)domain[j]=save[j];
  }
 }
}
int main(int argc,char**argv){
 S=atoi(argv[1]);T=atoi(argv[2]);A=16+S+T;E=atoi(argv[3]);B=54-A-E;init(E);
 cerr<<shells.size()<<endl;
 G g{};
 for(int i=0;i<4;i++)for(int j=4;j<8;j++)add(g,i,j);
 if(S)add(g,0,1);if(S==2)add(g,2,3);if(T)add(g,4,5);if(T==2)add(g,6,7);
 V p{0,1,2,3,4,5,6,7}, sym;
 do{
  bool ok=1;for(int i=0;i<8;i++)for(int j=0;j<i;j++)if((g[i]>>j&1)!=(g[p[i]]>>p[j]&1))ok=0;
  if(!ok)continue;
  array<int,256>x{};for(int m=0;m<256;m++)for(int i=0;i<8;i++)if(m>>i&1)x[m]|=1<<p[i];
  sym.push_back(syms.size());syms.push_back(x);
 }while(next_permutation(p.begin(),p.end()));
 for(int m=0;m<256;m++){
   int a=pc(m>>4),b=pc(m&15);
   de[m]=a+b;tip[m]=a>=2?a+b-2:0;wgt[m]=b>=2?a+b-2:0;
   G h=g;for(int i=0;i<8;i++)if(m>>i&1)add(h,8,i);
   if(S==0&&(a==4||b==4))continue;if(S<2&&T==0&&a+b==5)continue;if(safe(h,9)){assert(a<=1||b<=1);if((a>=2&&S==2)||(b>=2&&T==2))continue;opts.push_back(m);}
 }
 MainGraph=g;sort(opts.begin(),opts.end(),[](int a,int b){return de[a]!=de[b]?de[a]<de[b]:a<b;});tables();
 int o=0;
 for(auto h:shells){
   O.fill(0);V q={0,1,2,3,4,5,6,7};
   stable_sort(q.begin(),q.end(),[&](int a,int b){return (S==1&&T==0&&E==17)?pc(h[a])<pc(h[b]):pc(h[a])>pc(h[b]);});
   if(S==1&&T==0&&E==17&&pc(h[q[0]])!=2)continue;
   for(int i=0;i<8;i++)for(int j=0;j<i;j++)if(h[q[i]]>>q[j]&1)add(O,i,j);
   V r={0,1,2,3,4,5,6,7};fill(autmask,autmask+8,0);
   do{
    bool ok=1;int f=8;
    for(int i=0;i<8&&ok;i++){
      if(i!=r[i])f=min(f,i);
      for(int j=0;j<i;j++)if((O[i]>>j&1)!=(O[r[i]]>>r[j]&1))ok=0;
    }
    if(ok&&f<8)autmask[f]|=1<<r[f];
   }while(next_permutation(r.begin(),r.end()));
   fill(domain,domain+8,(U(1)<<opts.size())-1);
   dfs(g,0,B,S==2?0:2,T==2?0:T==1?2:(S<2?2:3),sym);
   cerr<<++o<<" "<<visits[3]<<" "<<visits[6]<<" "<<visits[8]<<endl;
 }
 cout<<S<<T<<" "<<A<<" "<<B<<" "<<E<<" shells "<<shells.size()<<" visits";for(auto x:visits)cout<<" "<<x;cout<<endl;
}
