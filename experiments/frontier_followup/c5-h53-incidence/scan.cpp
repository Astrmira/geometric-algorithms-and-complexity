#include "base.cpp"
#include "guard.hpp"
using L=long long;
int l,m,n,U; // l low sites, m matching pairs, n=16-l columns
int row[16],grp[17][16],ng[17],hi;
V ps[11];
L mat,models,pass,seen[16];
bool canonical(int i,int x){
 for(int k=0;k<ng[i];k++){
  int b=grp[i][k];
  int y=x&b,z=b^y;if(y&&z&&__builtin_ctz(z)<31-__builtin_clz(y))return false;
 }
 for(int a=0;a<i;a++){
  if(a<2*m && (i>=2*m || a%2))continue;
  for(int k=0;k<ng[a];k++){
   int b=grp[a][k],d=pc(b&row[a])-pc(b&x);
   if(d<0)return false;if(d>0)break;
  }
 }
 return true;
}
bool cap12(const G&g){
 for(unsigned u=15;u<65536;){
  int p=0;for(int z=u;z;z&=z-1)p+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
  if(p<22)return false;
  unsigned a=u&-u,b=u+a;u=b|(((b^u)>>2)/a);
 }
 return true;
}
int eligible[10];V sub[1024][11];
void fillR(G const&g,array<int,10>d,int rem){
 nodes++;for(int z=rem;z;z&=z-1)if(d[__builtin_ctz(z)]==0)rem^=z&-z;
 int v=-1,cost=100000;
 for(int z=rem;z;z&=z-1){
  int j=__builtin_ctz(z),k=d[j];
  int r=pc(rem&eligible[j]);if(k>r)return;
  int p=sub[rem&eligible[j]][k].size();
  if(p<cost){v=j;cost=p;}
 }
 if(v==-1){
  leaves++;if(!cap12(g)||!force(g,16)||bad_five(g.data(),16))return;
  assert(ed(g,16)==53&&ok(g));pass++;
  cout<<"SURVIVOR";for(auto x:g)cout<<" "<<x;cout<<endl;return;
 }
 int b=rem^(1<<v);
 for(int t:sub[b&eligible[v]][d[v]]){G h=g;
  int yes=1;auto ds=d;
  for(int z=t;z;z&=z-1){int j=__builtin_ctz(z);if(--ds[j]<0){yes=0;break;}add(h,l+j,l+v);}
  if(!yes||!ok(h)||!force(h,16))continue;
  fillR(h,ds,b);
 }
}
void extra(G const&g,int k,int start,array<int,10>d){
 if(k){
  for(int i=start;i<n;i++){d[i]++;extra(g,k-1,i,d);d[i]--;}
  return;
 }
 int rem=0;
 for(int i=0;i<n;i++){if(d[i]<0||d[i]>=n)return;if(d[i])rem|=1<<i;}
 models++;fillR(g,d,rem);
}
bool improve(int pos,int rem,int partner,const int *gr){
 if(pos==l)return false;
 int can=rem;
 if(pos<2*m)can=(pos&1)?(1<<partner):(rem&((1<<(2*m))-1));
 for(int z=can;z;z&=z-1){
   int a=__builtin_ctz(z),x=row[a],next[10],q=0,cmp=0;
   for(int k=0;k<ng[pos];k++){
    int b=gr[k];cmp=pc(b&x)-pc(grp[pos][k]&row[pos]);
    if(cmp)break;
    if(b&x)next[q++]=b&x;
    if(b&~x)next[q++]=b&~x;
   }
   if(cmp>0)return true;
   if(!cmp){
    assert(q==ng[pos+1]);
    if(improve(pos+1,rem^(1<<a),a^1,next))return true;
   }
 }
 return false;
}
void gen(G const&g,int i){
 seen[i]++;
 if(i==l){
  if(improve(0,(1<<l)-1,-1,grp[0]))return;
  mat++;if(mat%1000==0)cerr<<"step "<<l<<" "<<m<<" "<<mat<<" "<<models<<" "<<nodes<<" "<<leaves<<" "<<pass<<endl;array<int,10>d{};
  for(int j=0;j<n;j++)d[j]=7+int(m&&((hi>>j)&1))-pc(g[l+j]);
  fill(eligible,eligible+10,0);
  for(int j=0;j<n;j++)for(int k=0;k<j;k++){
   G h=g;add(h,l+j,l+k);
   if(ok(h)&&force(h,16)){eligible[j]|=1<<k;eligible[k]|=1<<j;}
  }
  extra(g,m?0:l-6,0,d);return;
 }
 for(int x:ps[i<2*m?5:6]){
  if(i<2*m && i%2){if((x|row[i-1])!=U)continue;if(i>1&&(x&row[i-1])!=hi)continue;}
  if(!canonical(i,x))continue;
  bool yes=true;
  for(int a=0;a<i&&yes;a++){
   int b=x&row[a];if(pc(b)>5){yes=false;break;}
  }
  if(!yes)continue;
  G h=g;for(int t=x;t;t&=t-1)add(h,i,l+__builtin_ctz(t));
  if(!ok(h)||!force(h,16))continue;
  row[i]=x;if(i==1&&m)hi=x&row[0];
  int q=0;
  for(int j=0;j<ng[i];j++){int b=grp[i][j];if(b&x)grp[i+1][q++]=b&x;if(b&~x)grp[i+1][q++]=b&~x;}
  ng[i+1]=q;gen(h,i+1);
 }
}
int main(int argc,char**argv){

 for(int m=0;m<1024;m++)for(int z=m;z;z=(z-1)&m)sub[m][pc(z)].push_back(z);
 for(l=9;l>=6;l--){
  n=16-l;U=(1<<n)-1;
  for(auto &v:ps)v.clear();for(int t=0;t<=U;t++)ps[pc(t)].push_back(t);
  for(m=l/2;m>=0;m--){
   if(argc>1&&l!=atoi(argv[1]))continue;if(argc>2&&m!=atoi(argv[2]))continue;
   mat=models=nodes=leaves=pass=0;fill(seen,seen+16,0);
   G g{};for(int j=0;j<m;j++)add(g,2*j,2*j+1);
   ng[0]=1;grp[0][0]=U;
   gen(g,0);cerr<<l<<" "<<m<<" "<<mat<<" "<<models<<" "<<nodes<<" "<<leaves<<" "<<pass;
   for(int i=0;i<=l;i++)cerr<<" "<<seen[i];cerr<<endl;
  }
 }
}
