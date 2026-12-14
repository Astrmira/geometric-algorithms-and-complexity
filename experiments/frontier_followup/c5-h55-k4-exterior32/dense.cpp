#include "base.cpp"
#include "guard.hpp"
int countIn(const G&g,int v){int s=0;for(unsigned t=v;t;t&=t-1)s+=pc(g[__builtin_ctz(t)]&v);return s/2;}
int between(const G&g,int x,int y){int s=0;for(unsigned t=x;t;t&=t-1)s+=pc(g[__builtin_ctz(t)]&y);return s;}
bool usable(const G&g,int n){
 if(!all(g,n))return false;
 for(unsigned v:cliques(g,n)){
  int d=0,z=0;
  for(int i=0;i<n;i++)if(!(v>>i&1)){
    int q=pc(g[i]&v); d+=q==2;z+=!q;
  }
  if(d>6||z>1||n-4-d+z>7)return false;
 }
 return !bad_five(g.data(),n);
}
using Key=array<unsigned long long,12>;
Key signature(const G&g,int n){
 Key s{};for(int i=0;i<n;i++){
  for(unsigned t=g[i];t;t&=t-1)s[i]+=1ull<<(4*pc(g[__builtin_ctz(t)]));
  s[i]+=1ull<<(48+pc(g[i]));
 }
 return s;
}
struct U {G g;Key k;};
map<Key,vector<U>> pool[13];
bool iso(const U&a,const U&b,int n,int level,int visited,int *p){
 if(level==n)return true;
 for(int i=0;i<n;i++)if(!(visited>>i&1)&&a.k[level]==b.k[i]){
  int j=0;while(j<level&&((a.g[level]>>j&1)==(b.g[i]>>p[j]&1)))j++;
  if(j<level)continue;
  p[level]=i;if(iso(a,b,n,level+1,visited|1<<i,p))return true;
 }
 return false;
}
bool fresh(const G&g,int n){
 Key k=signature(g,n);U x{g,k};sort(k.begin(),k.end());auto&v=pool[n][k];int p[12];
 for(auto&h:v)if(iso(x,h,n,0,0,p))return false;
 v.push_back(x);return true;
}
void emit(const G&g,int n){for(int i=0;i<n;i++)cout<<g[i]<<" ";cout<<'\n';}
int main(int argc,char**argv){
 const V types={63,62,30,39,7,11,19,3,12,1,0};
 for(int h=14;h<=20;h++){
  int count=0;
  for(int a:types)for(int b:types)if(pc(a)>=pc(b)){
   int c=h-pc(a)-pc(b);if(c<0||c>8)continue;
   for(int z:normal(masks(a,b,c,pc(a)==pc(b),false),a,b)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,z);
    if(choose4(g,8)>pc(a)||!usable(g,8)||!fresh(g,8))continue;
    count++;emit(g,8);
   }
  }
  cerr<<h<<" "<<count<<endl;
 }
 return 0;
}
