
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
 int n,N,K,shard,g0,type,pA,sA,p1,lo1,hi1,lo2,hi2;
 bool forceAnchor=false,found=false;
 bool OK[L][L]{};
 int c[L]{},co[L]{},d[L]{},doo[L]{},id[L]{},pred[L]{},ta[L]{},td1[L]{},td2[L]{},tl1[L]{},tl2[L]{};
 int v2,vp,vnext,u2,u3; vector<Arc>E0,E1,E2;int foundJ=0,foundg1=0,foundg2=0;
 uint64_t cNodes=0,cFull=0,cRobust=0,cLocal=0,cBank=0,cDAG=0,dNodes=0,dFull=0,dHeights=0,dRobust=0,dArcs=0,dInner=0,dAdj=0,dLocal=0,dJ=0;
 static int bit(int a){return 1<<a;}static int low(int a){return __builtin_ctz((unsigned)a);}static int pop(int a){return __builtin_popcount((unsigned)a);}
 static int pos(int*t,int h,int x){int j=0;while(j<h&&t[j]<x)j++;return j;}
 int rc(int r,int x)const{return r==0?x:r==1?c[x]:d[x];}
 int lis(const int*seq,int k,int skip=-1){int t[L]{},h=0;for(int i=0;i<k;i++)if(i!=skip){int j=pos(t,h,seq[i]);t[j]=seq[i];h+=(j==h);}return h;}
 int minLayer(const int*seq,int k,int h){int f[L]{},b[L]{},C[L]{};for(int i=0;i<k;i++){f[i]=1;for(int j=0;j<i;j++)if(seq[j]<seq[i])f[i]=max(f[i],f[j]+1);}for(int i=k-1;i>=0;i--){b[i]=1;for(int j=i+1;j<k;j++)if(seq[i]<seq[j])b[i]=max(b[i],b[j]+1);}for(int i=0;i<k;i++)if(f[i]+b[i]==h+1)C[f[i]]++;int z=k;for(int j=1;j<=h;j++)z=min(z,C[j]);return z;}
 bool robust(const int*seq,int k,int h){if(lis(seq,k)!=h)return false;if(minLayer(seq,k,h)<2)return false;for(int i=0;i<k;i++)if(lis(seq,k,i)<h)return false;return true;}
 bool localRobust(int r,int mask,int h){int q=(r+1)%3,A[L],B[L],k=0;for(int X=mask;X;X&=X-1)A[k++]=low(X);sort(A,A+k,[&](int x,int y){return rc(r,x)<rc(r,y);});for(int i=0;i<k;i++)B[i]=rc(q,A[i]);return robust(B,k,h);}
 vector<Arc> arcs(const int*seq,const int*oi,const int*oo){int T[L+1][L]{},D[L]{};vector<Arc>A;for(int a=0;a<n;a++){for(int i=a;i<n;i++){int z=seq[i],w=1;for(int j=a;j<i;j++)if(seq[j]<z)w=max(w,D[j]+1);D[i]=w;T[a][z]=max(T[a][z],w);}for(int b=1;b<n;b++)T[a][b]=max(T[a][b],T[a][b-1]);}for(int a=0;a<n;a++)for(int b=0;b<n;b++){int z=T[a][b]-T[a+1][b]-(b?T[a][b-1]-T[a+1][b-1]:0);if(z){assert(z==1);A.push_back({oi[a],oo[b]});}}return A;}
 bool can(int h1,int h2){for(int i=max(h1,lo1);i<=hi1;i++)for(int j=max(h2,lo2);j<=hi2;j++)if(OK[i][j])return true;return false;}
 bool isolated1(int g1){return g1> sA;}
 bool allowed(int b,int z){
  if(g0+b+z+2!=n||b<2||z<2)return false;
  if(g0+b>z+6||g0+z>b+6||b+z>g0+6)return false;
  if(g0>pA+2)return false; // central-height theorem.
  if(type==1&&b>z)return false; // reflection swaps both singleton sides.
  if(b<sA)return false; // sA already includes the universal.
  if(isolated1(b)&&z>=3)return g0==4&&b==3&&z==3;
  if((b==2||z==2)&&n>12)return false;
  return true;
 }
 void leaf(int g1,int g2){
  dHeights++;int s1[L],s2[L];for(int i=0;i<n;i++){s1[i]=c[doo[i]];s2[i]=doo[i];}
  int k1=2,k2=2;if(g1==2)k1=type==3?4:3;if(type==2&&g1==3)k1=3;if(g2==2)k2=3;
  if(minLayer(s1,n,g1)<k1||minLayer(s2,n,g2)<k2||!robust(s1,n,g1)||!robust(s2,n,g2))return;
  if(isolated1(g1)&&g2>=3){
   // All ordinary1 maximum-chain roots occur strictly after every ordinary2 maximum-chain root in d.
   int f1[L]{},b1[L]{},f2[L]{},b2[L]{};
   for(int i=0;i<n;i++){f1[i]=f2[i]=1;for(int j=0;j<i;j++){if(s1[j]<s1[i])f1[i]=max(f1[i],f1[j]+1);if(s2[j]<s2[i])f2[i]=max(f2[i],f2[j]+1);}}
   for(int i=n-1;i>=0;i--){b1[i]=b2[i]=1;for(int j=i+1;j<n;j++){if(s1[i]<s1[j])b1[i]=max(b1[i],b1[j]+1);if(s2[i]<s2[j])b2[i]=max(b2[i],b2[j]+1);}}
   int first=n,last=-1;for(int i=0;i<n;i++){if(f1[i]+b1[i]==g1+1)first=min(first,i);if(f2[i]+b2[i]==g2+1)last=max(last,i);}if(first<=last)return;
  }
  dRobust++;
  int sg[L];for(int i=0;i<n;i++)sg[i]=d[co[i]];E1=arcs(sg,co,doo);E2=arcs(s2,doo,id);assert(E0.size()==(size_t)g0&&E1.size()==(size_t)g1&&E2.size()==(size_t)g2);
  int O=-1,I=-1,P=-1,Q=-1;for(int i=0;i<g0;i++){if(E0[i].x==n-1)I=i;if(E0[i].y==co[0])O=i;}for(int i=0;i<g1;i++)if(E1[i].x==p1&&E1[i].y==p1)P=i;for(int i=0;i<g2;i++)if(E2[i].x==0&&E2[i].y==0)Q=i;assert(O>=0&&I>=0&&O!=I&&P>=0&&Q>=0);
  dArcs++;
  vector<pair<int,int>>A,B;int fr=0,gr=0;for(int i=0;i<g0;i++)if(i!=O)for(int j=0;j<g1;j++)if(j!=P&&c[E0[i].y]<=c[E1[j].x]){A.push_back({i,j});fr|=bit(i);gr|=bit(j);}
  for(int i=0;i<g2;i++)if(i!=Q)for(int j=0;j<g0;j++)if(j!=I&&E2[i].y<=E0[j].x)B.push_back({i,j});
  if((int)A.size()!=(type==1?1:2)||B.size()!=1||pop(fr)!=pA-1||pop(gr)!=sA-1)return;
  if(type==2&&g2>=3&&fr!=bit(I))return;
  dInner++;
  for(auto f:E0)for(auto g:E1)if(f.y==g.x)return;for(auto h:E2)for(auto f:E0)if(h.y==f.x)return;dAdj++;
  for(auto ij:A){int i=ij.first,j=ij.second,u=c[E1[j].x],v=c[E0[i].y],m=0,k=0,h=0,t=0;for(int x=0;x<n;x++){if(c[x]<=u)m|=bit(x);if(c[x]>=v)k|=bit(x);}for(auto f:E0)h+=c[f.y]<=u;for(auto g:E1)t+=c[g.x]>=v;if(!localRobust(0,m,h)||!localRobust(1,k,t))return;}
  auto ij=B[0];int u=E2[ij.first].y,v=E0[ij.second].x,m=0,k=0;for(int x=0;x<n;x++){if(x>=u)m|=bit(x);if(x<=v)k|=bit(x);}if(!localRobust(0,m,2)||!localRobust(2,k,2))return;
  dLocal++;
  int J=0,M=0;bool adj=false;for(auto f:E0)for(int i=0;i<g1;i++)for(int j=0;j<g2;j++){auto g=E1[i],h=E2[j];if(h.y>f.x||c[f.y]>c[g.x]||d[g.y]>d[h.x])continue;bool src=false,tgt=false;for(int x=0;x<n;x++){src|=(x>=h.y&&c[x]>=c[f.y]&&d[x]>=d[g.y]);tgt|=(x<=f.x&&c[x]<=c[g.x]&&d[x]<=d[h.x]);}if(src&&tgt){J++;M+=(i!=P&&j!=Q);adj|=(g.y==h.x);}}
  if(J==n-1&&M==(type==1?1:0)&&!adj){dJ++;found=true;foundJ=J;foundg1=g1;foundg2=g2;}
 }
 void df(int mask,int k,int h1,int h2,int b1,int b2){
  dNodes++;if(k==n){dFull++;if(OK[h1][h2]&&b1==sA&&b2==2)leaf(h1,h2);return;}
  for(int A=N^mask;A;A&=A-1){int x=low(A);if(pred[x]&~mask)continue;
   int i=pos(td1,h1,c[x]),j=pos(td2,h2,x),g1=h1+(i==h1),g2=h2+(j==h2);if(!can(g1,g2)||(k==n-1&&g1>h1))continue;
   int l=-1,m=-1,c1=b1,c2=b2,ol=0,om=0;if(c[x]>=v2){l=pos(tl1,b1,c[x]);c1=b1+(l==b1);if(c1>sA)continue;}if(x<=u2){m=pos(tl2,b2,x);c2=b2+(m==b2);if(c2>2)continue;}
   if(l>=0){ol=tl1[l];tl1[l]=c[x];}if(m>=0){om=tl2[m];tl2[m]=x;}int oi=td1[i],oj=td2[j];td1[i]=c[x];td2[j]=x;d[x]=k;doo[k]=x;df(mask|bit(x),k+1,g1,g2,c1,c2);td1[i]=oi;td2[j]=oj;if(l>=0)tl1[l]=ol;if(m>=0)tl2[m]=om;if(found)return;
  }
 }
 void finish(int z2,int zp,int zn){
  cFull++;if(!robust(co,n,g0))return;cRobust++;v2=z2;vp=zp;vnext=zn<0?n:zn;p1=co[n-1];assert(v2>=0&&vp>=0);
  int t[L]{},h=0;u2=u3=-1;for(int x=n-1;x>=0;x--){int j=pos(t,h,n-1-c[x]),k=h+(j==h);if(h==1&&k==2)u2=x;if(h==2&&k==3)u3=x;t[j]=n-1-c[x];h=k;}assert(u3>=0&&h==g0);
  int ma=0,mb=0;for(int x=0;x<n;x++){if(c[x]<vnext&&c[x]<n-1)ma|=bit(x);if(x>u3&&x>0)mb|=bit(x);}
  if(vp+1>=min(vnext,n-1)||u2-1<=max(u3,0)||!localRobust(0,ma,pA)||!localRobust(0,mb,2))return;cLocal++;
  E0=arcs(c,id,co);assert(E0.size()==(size_t)g0);for(auto f:E0)if(f.x==0||f.y==p1)return;
  if(forceAnchor&&c[n-1]!=v2)return;
  cBank++;
  for(int x=0;x<n;x++)pred[x]=0;for(int x=0;x<n;x++)for(int y=x+1;y<n;y++)if(c[x]<c[y]||(x<=u3&&y<=u3))pred[x]|=bit(y);
  for(int i=vnext;i<n;i++)for(int j=i+1;j<n;j++)pred[co[i]]|=bit(co[j]);pred[0]|=N^1;for(int x=0;x<n;x++)if(x!=p1)pred[x]|=bit(p1);
  int mask=0;while(mask!=N){int old=mask;for(int x=0;x<n;x++)if(!(mask&bit(x))&&!(pred[x]&~mask))mask|=bit(x);if(mask==old)return;}cDAG++;
  df(0,0,0,0,0,0);
 }
 void cf(int mask,int k,int h,int mx,int loops,int z2,int zp,int zn){
  cNodes++;if(k==n){if(h==g0&&loops>=2&&loops<g0)finish(z2,zp,zn);return;}
  for(int A=N^mask;A;A&=A-1){
   int x=low(A);if(k==0&&(x==0||x==n-1))continue;if(k==n-1&&(x==0||x==n-1))continue;
   if(k==1&&K>1&&(co[0]*n+x)%K!=shard)continue;
   int j=pos(ta,h,x),H=h+(j==h),nl=loops+(x>mx);if(H>g0||nl>=g0||(k==n-1&&H>h))continue;
   if(forceAnchor&&((h==1&&H==2)!=(x==n-1)))continue;
   int v=z2,p=zp,w=zn;if(h==1&&H==2)v=k;if(h==pA-1&&H==pA)p=k;
   if(h==pA&&H==pA+1){if(k-p<2||!robust(co,k,pA))continue;w=k;}
   int old=ta[j];ta[j]=x;co[k]=x;c[x]=k;cf(mask|bit(x),k+1,H,max(mx,x),nl,v,p,w);ta[j]=old;if(found)return;
  }
 }
 void run(int size,int G0,int T,int parts,int part){
  n=size;N=bit(n)-1;g0=G0;type=T;K=parts;shard=part;assert(n>=8&&n<=14&&g0>=3&&g0<=5&&type>=1&&type<=3&&K>0&&shard>=0&&shard<K);
  pA=type==3?3:2;sA=type==2?3:2;lo1=lo2=n;hi1=hi2=0;bool allForce=true;
  for(int b=2;b<n;b++)for(int z=2;z<n;z++)if(allowed(b,z)){OK[b][z]=true;lo1=min(lo1,b);hi1=max(hi1,b);lo2=min(lo2,z);hi2=max(hi2,z);allForce&=(type==2&&z>=3);}
  forceAnchor=allForce;for(int x=0;x<n;x++)id[x]=x;if(hi1>0)cf(0,0,0,-1,0,-1,-1,-1);
  cout<<"{\"n\":"<<n<<",\"g0\":"<<g0<<",\"type\":"<<type<<",\"K\":"<<K<<",\"shard\":"<<shard<<",\"forceAnchor\":"<<(forceAnchor?"true":"false")<<",\"allowed\":[";bool first=true;for(int b=2;b<n;b++)for(int z=2;z<n;z++)if(OK[b][z]){if(!first)cout<<",";first=false;cout<<"["<<b<<","<<z<<"]";}cout<<"],\"complete\":"<<(found?"false":"true");
#define OUT(x) cout<<",\""#x"\":"<<x;
 OUT(cNodes) OUT(cFull) OUT(cRobust) OUT(cLocal) OUT(cBank) OUT(cDAG) OUT(dNodes) OUT(dFull) OUT(dHeights) OUT(dRobust) OUT(dArcs) OUT(dInner) OUT(dAdj) OUT(dLocal) OUT(dJ)
#undef OUT
 if(found){cout<<",\"found\":{\"g1\":"<<foundg1<<",\"g2\":"<<foundg2<<",\"c\":[";for(int i=0;i<n;i++)cout<<(i?",":"")<<c[i];cout<<"],\"d\":[";for(int i=0;i<n;i++)cout<<(i?",":"")<<d[i];cout<<"],\"J\":"<<foundJ<<"}";}else cout<<",\"found\":null";cout<<"}\n";
 }
};
int main(int argc,char**argv){if(argc<4)return 2;Solver s;s.run(atoi(argv[1]),atoi(argv[2]),atoi(argv[3]),argc>4?atoi(argv[4]):1,argc>5?atoi(argv[5]):0);}
