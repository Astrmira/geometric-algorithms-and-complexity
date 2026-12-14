#include "shell.hpp"
using U=unsigned;
G anchor;
V rows;
U compat[128][2],dom[9];
long long visits[10];
int survivors=0;
bool capnew(G const&g,int n){
 if(n<11)return true;
 for(U m=127;m<(1u<<(n-1));){
  U z=m|(1u<<(n-1)); int e=0;
  for(U w=z;w;w&=w-1)e+=pc(g[__builtin_ctz(w)]&z);
  if(e>34)return false;
  U a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 return true;
}
bool admiss(G const&g,int n){
 return safe(g,n)&&(n!=8||cap(g,n))&&capnew(g,n);
}
void prepare(){
 block(anchor,0,63);for(int i=4;i<7;i++)for(int j=4;j<i;j++)add(anchor,i,j);
 for(int i:{4,5})for(int j:{0,1})add(anchor,i,j);
 for(int j:{2,3})add(anchor,6,j);
 for(int m=0;m<128;m++)if(pc(m)==2){
  G h=anchor;for(int i=0;i<7;i++)if(m>>i&1)add(h,i,7);
  if(admiss(h,8))rows.push_back(m);
 }
 for(int m:rows)for(int j=0;j<int(rows.size());j++){
  G h=anchor;for(int i=0;i<7;i++){if(m>>i&1)add(h,i,7);if(rows[j]>>i&1)add(h,i,8);}
  for(int b:{0,1}){if(b)add(h,7,8);if(admiss(h,9))compat[m][b]|=1u<<j;}
 }
}
V rev[10]; // 7 rows into exterior
bool check(G const&h,int r){
 int mx=0;
 for(int i=0;i<7;i++){
  int p=h[i]>>7;
  if(rev[r][p]<0)return false;
  mx+=rev[r][p];
 }
 return mx>=18;
}
void dfs(G g,G const& other,int r){
 visits[r]++;
 if(r==9){
  survivors++;
  if(survivors==1){for(auto x:g)cout<<x<<" ";cout<<endl;}return;
 }
 for(U m=dom[r];m;m&=m-1){
  int v=rows[__builtin_ctz(m)]; G h=g;int z=v|((other[r]&((1<<r)-1))<<7);
  for(int a=z;a;a&=a-1)add(h,7+r,__builtin_ctz(a));
  if(!check(h,r+1))continue;
  U save[9];bool valid=true;
  for(int j=r+1;j<9;j++){
   save[j]=dom[j];dom[j]&=compat[v][other[r]>>j&1];
   if(!dom[j])valid=false;
  }
  if(valid&&admiss(h,8+r))dfs(h,other,r+1);
  for(int j=r+1;j<9;j++)dom[j]=save[j];
 }
}
int main(){
 init(17);assert(shells.size()==39);prepare();
 set<G> orbit;V p={0,1,2,3,4,5,6};
 do{G h{};for(int i=0;i<7;i++)for(int j=0;j<i;j++)if(anchor[i]>>j&1)add(h,p[i],p[j]);orbit.insert(h);}while(next_permutation(p.begin(),p.end()));
 int seven=0;
 for(U x=0;x<(1u<<21);x++)if(pc(x)>=15){
  G h{};int bit=0;
  for(int i=0;i<7;i++)for(int j=0;j<i;j++,bit++)if(x>>bit&1)add(h,i,j);
  if(!admiss(h,7))continue;
  ++seven;if(!orbit.count(h)){cout<<"OTHER ";for(int i=0;i<7;i++)cout<<h[i]<<" ";cout<<endl;return 1;}
 }
 cout<<"seven "<<seven<<" orbit "<<orbit.size()<<endl;
 cout<<"rows "<<rows.size()<<endl;
 int shapes=0;
 for(int i=0;i<39;i++){int count=0;
 for(int m=0;m<256;m++)if(pc(m)==4){
  G o=shells[i];for(int j=0;j<8;j++)if(m>>j&1)add(o,8,j);
  bool good=true;for(int j=0;j<8;j++)if(pc(o[j])<4)good=false;
  if(!good||!admiss(o,9))continue;
  ++count;++shapes;
  V order={0,1,2,3,4,5,6,7,8};sort(order.begin(),order.end(),[&](int a,int b){return pc(o[a])>pc(o[b])||(pc(o[a])==pc(o[b])&&a<b);});
  G t{};for(int j=0;j<9;j++)for(int k=0;k<j;k++)if(o[order[j]]>>order[k]&1)add(t,j,k);
  for(int r=0;r<=9;r++)rev[r]=V(1<<r,-1);
  for(int v=0;v<512;v++){
   G h=t;for(int a=v;a;a&=a-1)add(h,9,__builtin_ctz(a));
   if(!admiss(h,10))continue;
   for(int r=0;r<=9;r++){int& s=rev[r][v&((1<<r)-1)];s=max(s,pc(v));}
  }
  fill(dom,dom+9,(1u<<rows.size())-1);
  dfs(anchor,t,0);
 }
 cout<<i+1<<" "<<count;for(auto k:visits)cout<<" "<<k;cout<<" final "<<survivors<<endl;
 }
 cout<<"shapes "<<shapes<<" survivors "<<survivors<<endl;
}
