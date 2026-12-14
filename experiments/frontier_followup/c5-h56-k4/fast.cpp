#include "base.cpp"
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
  if(yes){
   V x(n);for(int i=0;i<n;i++)x[i]=i;
   sort(x.begin(),x.end(),[&](int i,int j){return pc(g[i])>pc(g[j]);});
   G t{};for(int i=0;i<n;i++)for(int j=0;j<i;j++)if(g[x[i]]>>x[j]&1)add(t,i,j);
   bads.push_back(t);
  }
 }
}
struct O{int mask;int h;int zero;};

struct Bits{
 unsigned long long w[16]={};
 void set(int i){w[i/64]|=1ull<<(i%64);}
 int best()const{for(int i=0;i<16;i++)if(w[i])return 64*i+__builtin_ctzll(w[i]);return -1;}
 void take(Bits const&t){for(int i=0;i<16;i++)w[i]&=t.w[i];}
};
map<G,array<unsigned,6>> sym;
struct State{Bits a[6];};
Bits pairs[2][1024];
bool done[2][1024];
G base;
void put(G&g,int i,unsigned m){for(unsigned w=m;w;w&=w-1)add(g,coreN+i,__builtin_ctz(w));}
Bits const& compatible(vector<O>const& pool,int adj,int x){
 if(done[adj][x])return pairs[adj][x];
 done[adj][x]=true;Bits &b=pairs[adj][x];b=Bits{};
 G h=base;put(h,0,pool[x].mask);if(adj)add(h,coreN,coreN+1);
 for(int t=0;t<int(pool.size());t++){
   G z=h;put(z,1,pool[t].mask);
   if(all(z,coreN+2))b.set(t);
 }
 return b;
}
void dfs(G const&g,G const&bad,State const&dom,vector<O>const& pool,int i,int left,int nz){
 nodes++;
 if(i==nbad){
  if(!left&&!nz&&touch12(g)){leaves++;if(leaves){cout<<"SURVIVOR";for(int v:g)cout<<" "<<v;cout<<endl;}}
  return;
 }
 int hi=0;
 for(int j=i+1;j<nbad;j++)hi+=pool[dom.a[j].best()].h;
 for(int l=0;l<16;l++)for(auto w=dom.a[i].w[l];w;w&=w-1){
  int x=l*64+__builtin_ctzll(w);
  auto [m,h,z]=pool[x];
  if(left-h>hi)return;
  if(h>left||nz<z||nz-z>nbad-i-1)continue;
  G q=g;put(q,i,m);
  for(unsigned w=bad[i]&((1u<<i)-1);w;w&=w-1)add(q,coreN+i,coreN+__builtin_ctz(w));
  if(i>=2&&!all(q,coreN+i+1))continue;
  State next=dom;int mx=0;
  auto mask=sym[bad][i];
  for(int j=i+1;j<nbad;j++){
   if(mask>>j&1){
    for(int v=0;v<l;v++)next.a[j].w[v]=0;
    next.a[j].w[l]&=(~0ull)<<(x%64);
   }
   next.a[j].take(compatible(pool,bad[i]>>j&1,x));
   int t=next.a[j].best();if(t<0){mx=-1;break;}mx+=pool[t].h;
  }
  if(mx>=left-h)dfs(q,bad,next,pool,i+1,left-h,nz-z);
 }
}

set<G> seen;
bool uniqueCore(G const&C){
 if(seen.count(C))return false;
 int p[16]{};
 array<int,4> pi{0,1,2,3};
 do{
  for(int i=0;i<4;i++)p[i]=pi[i];
  auto rec=[&](auto self,int i,unsigned used)->void{
   if(i==coreN){
    G h{};for(int j=0;j<i;j++)for(unsigned t=C[j];t;t&=t-1)h[p[j]]|=1u<<p[__builtin_ctz(t)];
    seen.insert(h);return;
   }
   unsigned target=0;
   for(unsigned t=C[i]&15;t;t&=t-1)target|=1u<<p[__builtin_ctz(t)];
   for(int j=4;j<coreN;j++)if(!(used>>j&1)&&target==(C[j]&15)){
    p[i]=j;self(self,i+1,used|(1u<<j));
   }
  };rec(rec,4,15);
 }while(next_permutation(pi.begin(),pi.end()));
 return true;
}
void classify(G const&C,int eg){
 if(!all(C,coreN)||!uniqueCore(C))return;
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
 assert(pool.size()<=1024);
 sort(pool.begin(),pool.end(),[](O a,O b){return a.h>b.h;});
 base=C;for(auto &x:done)fill(x,x+1024,false);
 State start;for(int j=0;j<nbad;j++)for(int k=0;k<int(pool.size());k++)start.a[j].set(k);
 for(auto const&B:bads){
  int m=ed(B,nbad),need=targetC-m-eg,bd=0;
  for(int i=0;i<nbad;i++)bd+=pc(B[i])*(pc(B[i])-1)/2;
  int maxBG=(nbad*(nbad-1)/2*(ngood+5)-bd)/(nbad-1);
  if(need<0||need>nbad*hi||need>maxBG)continue;
  V maxB(nbad+1); for(int i=0;i<nbad;i++)maxB[i]=hi*(nbad-i);
  dfs(C,B,start,pool,0,need,zeros);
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
 nbad=atoi(argv[1]);zeros=atoi(argv[2]);ngood=12-nbad;coreN=4+ngood;targetC=56-(6+24-nbad-zeros);
 badlist();
 for(auto &g:bads){
  V q(nbad);for(int i=0;i<nbad;i++)q[i]=i;
  do{
   G h{};int first=nbad;for(int i=0;i<nbad;i++){
    if(i!=q[i])first=min(first,i);
    for(int j=0;j<i;j++)if(g[i]>>j&1)add(h,q[i],q[j]);
   }
   if(g==h&&first<nbad)sym[g][first]|=1u<<q[first];
  }while(next_permutation(q.begin(),q.end()));
 }
 for(int mask=0;mask<4096;mask++){
  V v(6);int z=0;for(int j=0;j<6;j++)z+=(v[j]=mask>>(2*j)&3);
  if(z==ngood&&canonical(v))core(v);
 }
 cout<<nbad<<" "<<zeros<<" exterior "<<targetC<<" cores "<<cores<<" nodes "<<nodes<<" surviving "<<leaves<<endl;
}
