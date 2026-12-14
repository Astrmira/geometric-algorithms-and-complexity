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
 nbad=atoi(argv[1]);zeros=atoi(argv[2]);ngood=12-nbad;coreN=4+ngood;targetC=57-(6+24-nbad-zeros);
 badlist();
 for(int mask=0;mask<4096;mask++){
  V v(6);int z=0;for(int j=0;j<6;j++)z+=(v[j]=mask>>(2*j)&3);
  if(z==ngood&&canonical(v))core(v);
 }
 cout<<nbad<<" "<<zeros<<" exterior "<<targetC<<" cores "<<cores<<" nodes "<<nodes<<" surviving "<<leaves<<endl;
}
