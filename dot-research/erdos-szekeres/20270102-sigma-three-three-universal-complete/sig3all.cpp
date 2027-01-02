
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
constexpr int L=17;
struct Arc{int x,y;};
struct Solver {
 int n,N,K,shard,g[3],c[L]{},co[L]{},d[L]{},doo[L]{},id[L]{},pred[L]{},ta[L]{},td1[L]{},td2[L]{},tl1[L]{},tl2[L]{},ts2[L]{};
 int v2,v3,u2,u3,p1; bool found=false;
 vector<Arc> E0, E1, E2; int Jfound=0;
 uint64_t cNodes=0,cFull=0,cRobust=0,cLocal=0,cDAG=0,dNodes=0,dFull=0,dHeights=0,dRobust=0,dArcs=0,dInner=0,dAdj=0,dLocal=0,dJ=0;
 static int bit(int a){return 1<<a;} static int low(int a){return __builtin_ctz((unsigned)a);} static int pop(int a){return __builtin_popcount((unsigned)a);}
 static int pos(int *t,int h,int x){int i=0;while(i<h&&t[i]<x)i++;return i;}
 int rc(int r,int x)const{return r==0?x:r==1?c[x]:d[x];}
 int minLayer(const int *seq,int height){
  int f[L]{},b[L]{},C[L]{};
  for(int i=0;i<n;i++){f[i]=1;for(int j=0;j<i;j++)if(seq[j]<seq[i])f[i]=max(f[i],f[j]+1);}
  for(int i=n-1;i>=0;i--){b[i]=1;for(int j=i+1;j<n;j++)if(seq[i]<seq[j])b[i]=max(b[i],b[j]+1);}
  for(int i=0;i<n;i++)if(f[i]+b[i]==height+1)C[f[i]]++;
  int z=n;for(int j=1;j<=height;j++)z=min(z,C[j]);return z;
 }
 int lis(const int *seq,int skip=-1){int t[L]{},h=0;for(int i=0;i<n;i++)if(i!=skip){int j=pos(t,h,seq[i]);t[j]=seq[i];h+=(j==h);}return h;}
 bool robust(const int *seq,int h){for(int i=0;i<n;i++)if(lis(seq,i)<h)return false;return true;}
 bool twoPairs(int r,int mask){
  int q=(r+1)%3,S=0,T=0;
  for(int X=mask;X;X&=X-1){int x=low(X);for(int Y=mask;Y;Y&=Y-1){int y=low(Y);if(rc(r,x)<rc(r,y)&&rc(q,x)<rc(q,y)){S|=bit(x);T|=bit(y);}}}
  // Called only on a rank-two rectangle. This is exact there.
  return pop(S)>=2&&pop(T)>=2;
 }
 vector<Arc> arcs(const int*seq,const int*oi,const int*oo){
  int T[L+1][L]{},D[L]{};vector<Arc>A;
  for(int a=0;a<n;a++){for(int i=a;i<n;i++){int z=seq[i],w=1;for(int j=a;j<i;j++)if(seq[j]<z)w=max(w,D[j]+1);D[i]=w;T[a][z]=max(T[a][z],w);}for(int b=1;b<n;b++)T[a][b]=max(T[a][b],T[a][b-1]);}
  for(int a=0;a<n;a++)for(int b=0;b<n;b++){int z=T[a][b]-T[a+1][b]-(b?T[a][b-1]-T[a+1][b-1]:0);if(z){assert(z==1);A.push_back({oi[a],oo[b]});}}
  return A;
 }
 void leaf(){
  dHeights++;
  int s1[L],s2[L];for(int i=0;i<n;i++){s1[i]=c[doo[i]];s2[i]=doo[i];}
  // Scanning d in increasing order: role1 uses c LIS (symmetry), role2 a LIS.
  if(minLayer(s1,g[1])<(g[1]==2?4:2)||minLayer(s2,g[2])<(g[2]==2?4:2))return;
  if(!robust(s1,g[1])||!robust(s2,g[2]))return; dRobust++;
  int cs[L];for(int i=0;i<n;i++)cs[i]=d[co[i]];
  E1=arcs(cs,co,doo);E2=arcs(s2,doo,id);assert(E0.size()==(size_t)g[0]&&E1.size()==(size_t)g[1]&&E2.size()==(size_t)g[2]);
  vector<Arc> *E[3]={&E0,&E1,&E2};
  int F[3],G[3],P[3];for(int r=0;r<3;r++){
   P[r]=F[r]=G[r]=-1;
   for(int i=0;i<g[r];i++){auto e=(*E[r])[i];if(e.x==e.y){if(P[r]>=0)return;P[r]=i;}else {if(F[r]<0||rc((r+1)%3,e.y)<rc((r+1)%3,(*E[r])[F[r]].y))F[r]=i;if(G[r]<0||rc(r,e.x)>rc(r,(*E[r])[G[r]].x))G[r]=i;}}
   if(P[r]<0||F[r]<0||G[r]<0)return;
  }dArcs++;
  for(int r=0;r<3;r++){int t=(r+1)%3,cnt=0;for(int i=0;i<g[r];i++)if(i!=P[r])for(int j=0;j<g[t];j++)if(j!=P[t])cnt+=rc(t,(*E[r])[i].y)<=rc(t,(*E[t])[j].x);if(cnt!=1)return;}
  dInner++;
  for(int r=0;r<3;r++)for(auto f:*E[r])for(auto h:*E[(r+1)%3])if(f.y==h.x)return;dAdj++;
  for(int r=0;r<3;r++){int s=(r+2)%3,t=(r+1)%3;int u=rc(t,(*E[t])[G[t]].x),v=rc(r,(*E[s])[F[s]].y),A=0,B=0;
   for(int x=0;x<n;x++){if(rc(t,x)<=u)A|=bit(x);if(rc(r,x)>=v)B|=bit(x);}if(!twoPairs(r,A)||!twoPairs(r,B))return;}
  dLocal++;
  int J=0;for(auto f:E0)for(auto h:E1)for(auto k:E2){
   if(k.y>f.x||c[f.y]>c[h.x]||d[h.y]>d[k.x])continue;
   bool src=false,tgt=false;for(int x=0;x<n;x++){src|=(x>=k.y&&c[x]>=c[f.y]&&d[x]>=d[h.y]);tgt|=(x<=f.x&&c[x]<=c[h.x]&&d[x]<=d[k.x]);}J+=src&&tgt;
  }
  if(J==n-1){dJ++;found=true;Jfound=J;}
 }
 void df(int mask,int k,int h1,int h2,int b1,int b2,int s2,int w2,int w3,int src,int end){
  dNodes++;
  if(k==n){dFull++;if(h1==g[1]&&h2==g[2]&&b1==2&&b2==2&&s2==2)leaf();return;}
  for(int A=N^mask;A;A&=A-1){
   int x=low(A);if(pred[x]&~mask)continue;
   if(w3>=0&&k>w3&&x>doo[k-1])continue; // high-d input suffix of role2 has rank1.
   int i=pos(td1,h1,c[x]),j=pos(td2,h2,x),g1=h1+(i==h1),g2=h2+(j==h2);
   if(g1>g[1]||g2>g[2]||(k==n-1&&g1>h1))continue;
   int nw2=w2,nw3=w3;
   if(h1==1&&g1==2)nw2=k;
   if(h1==2&&g1==3){if(pop(src)<2||pop(end)<2||k-w2<2)continue;nw3=k;}
   int l=-1,m=-1,z=-1,c1=b1,c2=b2,c3=s2,ol=0,om=0,oz=0;
   if(c[x]>=v2){l=pos(tl1,b1,c[x]);c1=b1+(l==b1);if(c1>2)continue;}
   if(x<=u2){m=pos(tl2,b2,x);c2=b2+(m==b2);if(c2>2)continue;}
   if(nw2>=0){z=pos(ts2,s2,x);c3=s2+(z==s2);if(c3>2)continue;}
   if(l>=0){ol=tl1[l];tl1[l]=c[x];}if(m>=0){om=tl2[m];tl2[m]=x;}if(z>=0){oz=ts2[z];ts2[z]=x;}
   int oi=td1[i],oj=td2[j];td1[i]=c[x];td2[j]=x;d[x]=k;doo[k]=x;
   int S=0;for(int Y=mask;Y;Y&=Y-1){int y=low(Y);if(c[y]<c[x])S|=bit(y);}
   df(mask|bit(x),k+1,g1,g2,c1,c2,c3,nw2,nw3,src|S,end|(S?bit(x):0));
   td1[i]=oi;td2[j]=oj;if(l>=0)tl1[l]=ol;if(m>=0)tl2[m]=om;if(z>=0)ts2[z]=oz;if(found)return;
  }
 }
 void finish(int z2,int z3){
  cFull++;
  if(minLayer(co,g[0])<(g[0]==2?4:2)||!robust(co,g[0]))return;cRobust++;
  v2=z2;v3=z3<0?n:z3; p1=co[n-1];
  int H=0,t[L]{};u2=u3=-1;for(int x=n-1;x>=0;x--){int j=pos(t,H,n-1-c[x]),k=H+(j==H);if(H==1&&k==2)u2=x;if(H==2&&k==3)u3=x;t[j]=n-1-c[x];H=k;}
  assert(u2>=0&&H==g[0]);
  int ma=0,mb=0;
  for(int x=0;x<n;x++){if(c[x]<v3&&c[x]<n-1)ma|=bit(x);if(x>u3&&x>0)mb|=bit(x);}
  if(v2+1>=min(v3,n-1)||u2-1<=max(u3,0)||!twoPairs(0,ma)||!twoPairs(0,mb))return;cLocal++;
  E0=arcs(c,id,co);assert(E0.size()==(size_t)g[0]);for(auto f:E0)if(f.x==0||f.y==p1)return; // no adjacent equality at universal p2/p1.
  for(int x=0;x<n;x++)pred[x]=0;
  for(int x=0;x<n;x++)for(int y=x+1;y<n;y++)if(c[x]<c[y]||(x<=u3&&y<=u3))pred[x]|=bit(y);
  for(int i=v3;i<n;i++)for(int j=i+1;j<n;j++)pred[co[i]]|=bit(co[j]);
  pred[0]|=N^1;for(int x=0;x<n;x++)if(x!=p1)pred[x]|=bit(p1);
  int mask=0;while(mask!=N){int old=mask;for(int x=0;x<n;x++)if(!(mask&bit(x))&&!(pred[x]&~mask))mask|=bit(x);if(mask==old)return;}cDAG++;
  df(0,0,0,0,0,0,0,-1,-1,0,0);
 }
 void cf(int mask,int k,int h,int z2,int z3,int src,int end){
  cNodes++;
  if(k==n){if(h==g[0])finish(z2,z3);return;}
  for(int A=N^mask;A;A&=A-1){
   int x=low(A);if(k==0&&x!=n-1)continue;if(k==n-1&&x==0)continue;
   if(k==2&&K>1&&(co[1]*n+x)%K!=shard)continue;
   int j=pos(ta,h,x),H=h+(j==h);if(H>g[0]||(k==n-1&&H>h))continue;int v=z2,w=z3;
   if(h==1&&H==2)v=k;
   if(h==2&&H==3){if(pop(src)<2||pop(end)<2||k-v<2)continue;w=k;}
   int old=ta[j];ta[j]=x;co[k]=x;c[x]=k;int S=mask&(bit(x)-1);cf(mask|bit(x),k+1,H,v,w,src|S,end|(S?bit(x):0));ta[j]=old;if(found)return;
  }
 }
 void run(int size,int H0,int H1,int H2,int parts,int part){
  n=size;N=bit(n)-1;g[0]=H0;g[1]=H1;g[2]=H2;K=parts;shard=part;
  assert(n==H0+H1+H2+2&&2<=H0&&H0<=H1&&H1<=H2&&H2<=4&&K>0&&shard>=0&&shard<K);
  for(int x=0;x<n;x++)id[x]=x;cf(0,0,0,-1,-1,0,0);
  cout<<"{\"n\":"<<n<<",\"g\":["<<g[0]<<","<<g[1]<<","<<g[2]<<"],\"K\":"<<K<<",\"shard\":"<<shard<<",\"complete\":"<<(found?"false":"true");
#define OUT(x) cout<<",\""#x"\":"<<x;
  OUT(cNodes) OUT(cFull) OUT(cRobust) OUT(cLocal) OUT(cDAG) OUT(dNodes) OUT(dFull) OUT(dHeights) OUT(dRobust) OUT(dArcs) OUT(dInner) OUT(dAdj) OUT(dLocal) OUT(dJ)
#undef OUT
  if(found){cout<<",\"found\":{\"c\":[";for(int i=0;i<n;i++)cout<<(i?",":"")<<c[i];cout<<"],\"d\":[";for(int i=0;i<n;i++)cout<<(i?",":"")<<d[i];cout<<"],\"J\":"<<Jfound<<"}";}else cout<<",\"found\":null";cout<<"}\n";
 }
};
int main(int argc,char**argv){if(argc<4)return 2;int a=atoi(argv[1]),b=atoi(argv[2]),c=atoi(argv[3]);Solver s;s.run(a+b+c+2,a,b,c,argc>4?atoi(argv[4]):1,argc>5?atoi(argv[5]):0);}
