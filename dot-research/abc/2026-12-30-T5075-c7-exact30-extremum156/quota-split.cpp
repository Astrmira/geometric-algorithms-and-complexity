#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cassert>
struct Search{
 int n,base,extra,L,minJoint;
 int total[40]{},left[40]{},recent[40]{},waive[40]{},w[200]{};
 uint64_t visits=0,solutions=0,prefixVisits=0,frontier=0,selected=0;int depthMax=0,splitDepth=0,parts=1,part=0;
 void visit(int depth,int used,int prev,int forced,int remExtra,int final){
  if(depth<splitDepth){++prefixVisits;}
  else{
   if(depth==splitDepth){uint64_t k=frontier++;if(part<0||k%parts!=uint64_t(part))return;++selected;}
   ++visits;
  }
  if(depth>depthMax){depthMax=depth;}
  if(depth==L){
   assert(used==n&&!remExtra&&final==prev);++solutions;
   printf("WORD ");for(int i=0;i<L;i++)printf("%c",char('A'+w[i]));puts("");fflush(stdout);
   return;
  }
  int active=0,past=0,future=0;
  for(int i=0;i<used;i++)if(left[i]){++active;past+=total[i]-left[i];future+=left[i];}
  if(active&&(future>2*active-1+n-used||past>2*active-1+used-active))return;
  if(used==n&&remExtra)return;
  int latest=-1,count=used+(used<n);
  for(int x=0;x<count;x++){
   bool first=x==used;if(!first&&!left[x])continue;
   bool allowed=first||latest<recent[x];latest=std::max(latest,recent[x]);
   if(!allowed||prev==x||(forced>=0&&x!=forced))continue;
   if(!first)take(x,first,depth,used,prev,remExtra,final);
   else{
    for(int e=0;e<=remExtra;e++){
     if(x+1==n&&e!=remExtra)continue;
     int s=e==0?0:e==1?1:3,t=e==1?2:s;
     for(int wv=s;wv<=t;wv++){
      waive[x]=wv;total[x]=left[x]=base+(x==0)+e;
      take(x,first,depth,used,prev,remExtra-e,final);total[x]=left[x]=waive[x]=0;
     }
    }
   }
  }
 }
 void take(int x,bool first,int depth,int used,int prev,int remExtra,int final){
   int old=recent[x];--left[x];recent[x]=depth;w[depth]=x;
   bool bornFlank=first&&depth>0&&!(waive[x]&1);
   int guard=-1;
   if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]==w[depth-3]&&w[depth-2]==x&&!waive[x]&&!waive[w[depth-1]]){
    if(depth<4||depth+1==L||!left[w[depth-4]]){++left[x];recent[x]=old;return;}
    guard=w[depth-4];
   }
   bool ending=left[x]==0;
   if((ending&&final==x)==(depth+1==L)){
    if(!ending||final==x||depth+1!=L){
     bool flank=bornFlank||(ending&&depth+1<L&&!(waive[x]&2));
     if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard==prev))visit(depth+1,used+first,x,flank?prev:guard,remExtra,final);
    }
   }
   if(ending&&final<0&&depth+1<L){
    ++left[x];++total[x];
    if((!bornFlank||(prev>=0&&left[prev]))&&(!bornFlank||guard<0||guard==prev))visit(depth+1,used+first,x,bornFlank?prev:guard,remExtra,x);
    --left[x];--total[x];
   }
   ++left[x];recent[x]=old;
 }
 void run(int N,int B,int E,int J){
  n=N;base=B;extra=E;minJoint=J;L=base*n+2+extra;
  std::fill_n(recent,n,-1);
  visit(0,0,-1,-1,extra,-1);
  printf("n=%d L=%d splitDepth=%d parts=%d part=%d prefixVisits=%llu frontier=%llu selected=%llu visits=%llu deepest=%d solutions=%llu\n",n,L,splitDepth,parts,part,(unsigned long long)prefixVisits,(unsigned long long)frontier,(unsigned long long)selected,(unsigned long long)visits,depthMax,(unsigned long long)solutions);fflush(stdout);
 }
};
int main(int argc,char**argv){
 if(argc!=8)return 2;
 Search s;s.splitDepth=atoi(argv[5]);s.parts=atoi(argv[6]);s.part=atoi(argv[7]);
 if(s.splitDepth<0||s.splitDepth>=atoi(argv[1])*atoi(argv[2])+2+atoi(argv[3])||s.parts<=0||s.part>=s.parts||s.part< -1)return 2;
 s.run(atoi(argv[1]),atoi(argv[2]),atoi(argv[3]),atoi(argv[4]));
}
