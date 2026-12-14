#include "base.cpp"
using namespace std;
vector<G> shells;
void init(int e){
 const V types{62,30,39,7,11,19,3,12,1,0};
 for(int a:types)for(int b:types){
  if(pc(a)<pc(b)||pc(a)+pc(b)+8<e)continue;
  for(int u:normal(masks(a,b,e-pc(a)-pc(b),pc(a)==pc(b),true),a,b)){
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
long long nodes[9];
int A,E,B;
vector<array<int,256>> syms;
int de[256],tip[256],wgt[256];
vector<int> opts;
G O;
using U=__uint128_t; int lo(U z){return (uint64_t)z?__builtin_ctzll((uint64_t)z):64+__builtin_ctzll(z>>64);} int hi(U z){return z>>64?127-__builtin_clzll(z>>64):63-__builtin_clzll((uint64_t)z);}
U domain[8],pairs[2][256],orderMask[256];
unsigned autmask[8];
G MainGraph;
void tables(){
 assert(opts.size()<128);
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
 nodes[r]++;
 if(!need&&r==8){cout<<"SURVIVOR";for(auto x:g)cout<<" "<<x;cout<<endl;return;}
 if(r==8||tips<0||center<0||need>2*(8-r)+center+tips/3||need<0)return;
 for(U z=domain[r];z;z&=z-1){
  int m=opts[lo(z)];
  if(de[m]>need||wgt[m]>center||tip[m]>tips||need-de[m]>2*(7-r)+center-wgt[m]+(tips-tip[m])/3)continue;
  V st;bool ok=true;
  for(int u:sym){int z=syms[u][m];if(z<m){ok=false;break;}if(z==m)st.push_back(u);}
  if(!ok)continue;
  int row=m|(O[r]&((1<<r)-1))<<8;
  G h=g;
  for(int q=row;q;q&=q-1)add(h,8+r,__builtin_ctz(q));
  if(!safe(h,9+r))continue;
  for(int i=0;i<r&&ok;i++)for(int j=0;j<i&&ok;j++)for(int k=0;k<j;k++){
    int t=(1<<i)|(1<<j)|(1<<k)|(1<<r);
    int a=pc((g[8+i]&255))+pc((g[8+j]&255))+pc((g[8+k]&255))+pc(m)+count4(O,t);
    if(a+A>33||a+crossn(O,t,255^t)<22){ok=0;break;}
  }
  if(ok){
    U save[8];int mx=0;
    for(int j=r+1;j<8;j++){
      save[j]=domain[j];
      domain[j]&=pairs[O[r]>>j&1][m];
      if(autmask[r]>>j&1)domain[j]&=orderMask[m];
      if(!domain[j])ok=false;else mx+=de[opts[hi(domain[j])]];
    }
    if(ok&&mx>=need-de[m])dfs(h,r+1,need-de[m],tips-tip[m],center-wgt[m],st);
    for(int j=r+1;j<8;j++)domain[j]=save[j];
  }
 }
}
int main(int argc,char**argv){
 A=atoi(argv[1]);B=atoi(argv[2]);E=55-A-B;init(E);
 cerr<<shells.size()<<endl;
 G g{};
 for(int i=0;i<4;i++)for(int j=4;j<8;j++)add(g,i,j);
 add(g,0,1);if(A==18)add(g,2,3);
 V p{0,1,2,3,4,5,6,7}, sym;
 do{
  bool ok=1;for(int i=0;i<8;i++)for(int j=0;j<i;j++)if((g[i]>>j&1)!=(g[p[i]]>>p[j]&1))ok=0;
  if(!ok)continue;
  array<int,256>x{};for(int m=0;m<256;m++)for(int i=0;i<8;i++)if(m>>i&1)x[m]|=1<<p[i];
  sym.push_back(syms.size());syms.push_back(x);
 }while(next_permutation(p.begin(),p.end()));
 for(int m=0;m<256;m++){
   int a=pc(m>>4),b=pc(m&15);
   de[m]=a+b;tip[m]=a*(a-1)/2;wgt[m]=b*(b-1)/2-((m&3)==3)-(A==18&&(m&12)==12);
   G h=g;for(int i=0;i<8;i++)if(m>>i&1)add(h,8,i);
   if(safe(h,9)){assert(3*de[m]<=6+3*wgt[m]+tip[m]);opts.push_back(m);}
 }
 MainGraph=g;sort(opts.begin(),opts.end(),[](int a,int b){return de[a]!=de[b]?de[a]<de[b]:a<b;});tables();
 int o=0;
 for(auto h:shells){
   O.fill(0);V q={0,1,2,3,4,5,6,7};
   stable_sort(q.begin(),q.end(),[&](int a,int b){return pc(h[a])>pc(h[b]);});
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
   dfs(g,0,B,A==18?0:6,A==18?4:5,sym);
   cerr<<++o<<" "<<nodes[3]<<" "<<nodes[6]<<" "<<nodes[8]<<endl;
 }
 cout<<A<<" "<<B<<" "<<E<<" shells "<<shells.size()<<" nodes";for(auto x:nodes)cout<<" "<<x;cout<<endl;
}
