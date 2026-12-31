// Exact quota DFS with optional O(n) Hall, endpoint death-Hall,
// and three-zero-label joint-deletion guards. Add-only diagnostic search.
#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cassert>
#include <cstring>
struct Search{
 int n,base,extra,L,minJoint,minTriple,mask,splitDepth,shards,shard;
 int total[40]{},left[40]{},recent[40]{},waive[40]{},lastIntro[40]{},w[240]{};
 unsigned char flank[40][40]{};
 int riskA[9880]{},riskB[9880]{},riskC[9880]{},riskN=0;
 uint64_t visits=0,prefixVisits=0,shardVisits=0,prefixes=0,accepted=0,solutions=0;
 uint64_t scalarCuts=0,hallCuts=0,deathCuts=0,tripleCuts=0,limit=0;
 int depthMax=0;bool stopped=false;
 int F(int a,int b) const {if(a>b)std::swap(a,b);return flank[a][b];}
 bool triple_ok(int depth){
  if(!(mask&4)||!minTriple)return true;
  int maxDef=3*(base+2)-minTriple;
  for(int u=0;u<riskN;u++){
   int a=riskA[u],b=riskB[u],c=riskC[u],I=F(a,b)+F(a,c)+F(b,c);
   int E=0,inside=0,out=-1,t0=0,t1=0,t2=0,p0=-1,p1=-1,p2=-1;
   for(int j=0;j<depth;j++){int x=w[j];
    if(x==a||x==b||x==c){++inside;
     if(x==a||x==b){if(p0>=0&&p0!=x)++t0;p0=x;}
     if(x==a||x==c){if(p1>=0&&p1!=x)++t1;p1=x;}
     if(x==b||x==c){if(p2>=0&&p2!=x)++t2;p2=x;}
    }else{if(inside>=2&&out==x)++E;inside=0;out=x;}
   }
   int R=(left[a]&&left[b]?3-t0:0)+(left[a]&&left[c]?3-t1:0)+(left[b]&&left[c]?3-t2:0);
   int O=inside&&out>=0&&left[out]?1:0;
   if(I-E-R-O>maxDef)return false;
  }
  return true;
 }
 void visit(int depth,int used,int prev,int forced,int remExtra,int final){
  if(stopped)return;
  if(limit&&visits>=limit){stopped=true;return;}
  ++visits;if(depth<splitDepth)++prefixVisits;else ++shardVisits;
  if(depth>depthMax)depthMax=depth;
  if(depth==splitDepth){uint64_t id=prefixes++;if(id%(uint64_t)shards!=(uint64_t)shard)return;++accepted;}
  if(depth==L){
   if(!triple_ok(depth)){++tripleCuts;return;}
   assert(used==n&&!remExtra&&final==prev);++solutions;
   printf("WORD ");for(int i=0;i<L;i++)printf("%c",char('A'+w[i]));puts("");fflush(stdout);return;
  }
  int active=0,past=0,future=0, bucket[40]{};
  for(int i=0;i<used;i++)if(left[i]){
   ++active;past+=total[i]-left[i];future+=left[i];
   if(mask&1){assert(lastIntro[i]>=i&&lastIntro[i]<used);++bucket[lastIntro[i]];}
  }
  if(active&&(future>2*active-1+n-used||past>2*active-1+used-active)){++scalarCuts;return;}
  if((mask&1)&&active){int demand=0,children=0;
   for(int i=0;i<used;i++){if(left[i])demand+=left[i]-1;if(demand>children+n-used){++hallCuts;return;}children+=bucket[i];}
  }
  if(used==n&&remExtra)return;
  if(mask&2){
   if(used<n&&!remExtra&&final>=0){++deathCuts;return;}
   int demand[40]{};
   int avail=(base-1)*(n-used)+remExtra+(final<0?1:0),need=0,exempt=final<0?1:0;
   // Requires base>=2, so every introduced label has at least two total observations
   // on a genuine quota branch, and each mandated death flank has a penultimate visit.
   for(int i=0;i<used;i++)if(left[i]&&i!=final&&!(waive[i]&2)){
    int t=left[i]>=2?used-1:lastIntro[i];assert(t>=0&&t<used);++demand[t];
   }
   for(int i=used-1;i>=0;i--){need+=demand[i];if(need>avail+exempt){++deathCuts;return;}
    if(left[i])avail+=left[i]-1+(i==prev?1:0);
   }
  }
  if(!triple_ok(depth)){++tripleCuts;return;}
  int latest=-1,count=used+(used<n);
  for(int x=0;x<count&&!stopped;x++){
   bool first=x==used;if(!first&&!left[x])continue;
   bool allowed=first||latest<recent[x];latest=std::max(latest,recent[x]);
   if(!allowed||prev==x||(forced>=0&&x!=forced))continue;
   if(!first)take(x,first,depth,used,prev,remExtra,final);
   else{
    for(int e=0;e<=remExtra&&!stopped;e++){
     if(x+1==n&&e!=remExtra)continue;
     int s=e==0?0:e==1?1:3,t=e==1?2:s;
     for(int wv=s;wv<=t&&!stopped;wv++){
      waive[x]=wv;total[x]=left[x]=base+(x==0)+e;
      take(x,first,depth,used,prev,remExtra-e,final);total[x]=left[x]=waive[x]=0;
     }
    }
   }
  }
 }
 void take(int x,bool first,int depth,int used,int prev,int remExtra,int final){
  int old=recent[x],oi=lastIntro[x];--left[x];recent[x]=depth;lastIntro[x]=used-(first?0:1);w[depth]=x;
  bool bornFlank=first&&depth>0&&!(waive[x]&1);
  int guard=-1;
  if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]==w[depth-3]&&w[depth-2]==x&&!waive[x]&&!waive[w[depth-1]]){
   if(depth<4||depth+1==L||!left[w[depth-4]]){++left[x];recent[x]=old;lastIntro[x]=oi;return;}
   guard=w[depth-4];
  }
  int oldRisk=riskN,fa=-1,fb=-1;
  if((mask&4)&&minTriple&&depth>=2&&w[depth-2]==x&&!waive[x]&&!waive[w[depth-1]]){
   int y=w[depth-1];fa=std::min(x,y);fb=std::max(x,y);++flank[fa][fb];
   int threshold=3*(base+2)-minTriple+1;
   for(int c=0;c<used;c++)if(c!=fa&&c!=fb&&!waive[c]&&F(fa,fb)+F(fa,c)+F(fb,c)==threshold){
    assert(riskN<9880);riskA[riskN]=fa;riskB[riskN]=fb;riskC[riskN]=c;++riskN;
   }
  }
  bool ending=left[x]==0;
  if((ending&&final==x)==(depth+1==L)){
   if(!ending||final==x||depth+1!=L){
    bool flank=bornFlank||(ending&&depth+1<L&&!(waive[x]&2));
    if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard==prev))visit(depth+1,used+first,x,flank?prev:guard,remExtra,final);
   }
  }
  if(ending&&final<0&&depth+1<L&&!stopped){
   ++left[x];++total[x];
   if((!bornFlank||(prev>=0&&left[prev]))&&(!bornFlank||guard<0||guard==prev))visit(depth+1,used+first,x,bornFlank?prev:guard,remExtra,x);
   --left[x];--total[x];
  }
  if(fa>=0){--flank[fa][fb];riskN=oldRisk;}
  ++left[x];recent[x]=old;lastIntro[x]=oi;
 }
 void run(){
  L=base*n+2+extra;
  assert(n>0&&n<=40&&L<240&&splitDepth>=0&&splitDepth<=L&&shards>0&&shard>=0&&shard<shards);
  if(mask&2)assert(base>=2);
  if((mask&4)&&minTriple)assert(3*(base+2)-minTriple>=2);
  std::fill_n(recent,n,-1);std::fill_n(lastIntro,n,-1);
  visit(0,0,-1,-1,extra,-1);
  printf("n=%d L=%d complete=%d mask=%d split=%d shard=%d/%d prefixes=%llu accepted=%llu visits=%llu prefixVisits=%llu shardVisits=%llu deepest=%d solutions=%llu scalar=%llu hall=%llu death=%llu triple=%llu\n",
    n,L,!stopped,mask,splitDepth,shard,shards,(unsigned long long)prefixes,(unsigned long long)accepted,(unsigned long long)visits,(unsigned long long)prefixVisits,(unsigned long long)shardVisits,depthMax,(unsigned long long)solutions,(unsigned long long)scalarCuts,(unsigned long long)hallCuts,(unsigned long long)deathCuts,(unsigned long long)tripleCuts);
  fflush(stdout);
 }
};
int main(int argc,char**argv){
 if(argc<5||argc>11)return 2;
 Search s;s.n=atoi(argv[1]);s.base=atoi(argv[2]);s.extra=atoi(argv[3]);s.minJoint=atoi(argv[4]);
 s.minTriple=argc>5?atoi(argv[5]):0;s.mask=argc>6?atoi(argv[6]):0;s.splitDepth=argc>7?atoi(argv[7]):0;s.shards=argc>8?atoi(argv[8]):1;s.shard=argc>9?atoi(argv[9]):0;s.limit=argc>10?strtoull(argv[10],nullptr,10):0;
 s.run();return s.stopped?3:0;
}
