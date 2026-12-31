// Exact quota DFS with optional O(n) Hall, endpoint death-Hall,
// and three-zero-label joint-deletion guards. Add-only diagnostic search.
#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cassert>
#include <cstring>
#include <unordered_map>
#include <unordered_set>
#include <string>
#include <utility>
struct Search{
 int n,base,extra,L,minJoint,minTriple,mask,splitDepth,shards,shard,upperSlack=0,badUsed=0;
 int total[40]{},left[40]{},recent[40]{},waive[40]{},lastIntro[40]{},w[240]{};
 unsigned char flank[40][40]{};
 unsigned char gpStatus[40]{},gpCut[40]{},gpStatus2[40]{},gapPast[40]{};
 int gpE1[40],gpE2[40],firstT=-1,firstR=-1,lastX=-1,lastL=-1,lastT=-1;
 int riskA[9880]{},riskB[9880]{},riskC[9880]{},riskN=0;
 uint64_t visits=0,prefixVisits=0,shardVisits=0,prefixes=0,accepted=0,solutions=0;
 uint64_t scalarCuts=0,hallCuts=0,deathCuts=0,tripleCuts=0,limit=0;
 int depthMax=0;bool stopped=false;
 uint64_t projectionCuts=0,survivorCuts=0;
 std::unordered_map<uint64_t,int> memo;
 std::unordered_set<std::string> deadMemo;
 uint64_t memoHits=0,memoInsert=0,noFreshCuts=0,futureFlankCuts=0,coupledFlankCuts=0,handoffCuts=0,gapDead=0,gapCuts=0,gap2Dead=0,gap2Cuts=0,crossBadCuts=0,crossFinalCuts=0,crossEarlyCuts=0,closedCrossCuts=0,tripleWrapCuts=0,tripleWrapForces=0,comboCuts=0;
 static constexpr uint64_t memoCap=500000;
 std::string quota_key(int depth,int used,int prev,int forced,int remExtra,int final) const {
  int A[40],rank[40],r=0;std::fill_n(rank,n,-1);
  for(int x=0;x<used;x++)if(left[x]){rank[x]=r;A[r++]=x;}
  auto enc=[&](int x)->int{return x<0?0:rank[x]>=0?rank[x]+1:255;};
  std::string k;k.reserve(7+5*r+8);auto add=[&](int x){assert(x>=0&&x<256);k.push_back((char)x);};
  add(depth);add(used);add(remExtra);add(enc(prev));add(enc(forced));add(enc(final));add(r);
  for(int i=0;i<r;i++){int x=A[i],rec=0,c=0;for(int j=0;j<r;j++){int y=A[j];rec+=recent[y]<recent[x];c+=y<=lastIntro[x];}
   add(left[x]);add(total[x]);add(waive[x]);add(rec);add(c);if(mask&4096){add(gpStatus[x]);add(gpCut[x]);}if(mask&8192){add(gpStatus2[x]);add(gpE1[x]+1);add(gpE2[x]+1);add(recent[x]+1);}if(mask&16384)add(cross_incoming(x));if(mask&32768)add(gapPast[x]);
  }
  if(mask&8192){int c=0;for(int i=0;i<r;i++)c+=A[i]<=lastX;add(firstT+1);add(firstR+1);add(lastL+1);add(lastT+1);add(c);}
  if(mask&16384){add(badUsed);add(left[n-1]!=0);}
  int dead[40],dn=0;std::fill_n(dead,n,-1);
  for(int i=std::max(0,depth-((mask&2048)?7:4));i<depth;i++){int x=w[i];if(rank[x]>=0)add(rank[x]+1);else{if(dead[x]<0)dead[x]=41+dn++;add(dead[x]);}add(!waive[x]);}
  return k;
 }
 bool no_fresh_ok(int used,int prev,int final){
  if(!(mask&64)||used!=n)return true;
  int A[40],r=0;for(int x=0;x<used;x++)if(left[x])A[r++]=x;
  if(!r)return false;
  int release[40];for(int y=0;y<r;y++){release[y]=r;for(int x=y+1;x<r;x++)if(recent[A[y]]<recent[A[x]]){release[y]=x;break;}}
  // For each candidate actual final label, check necessary gap matching,
  // mandatory leaves covered, and final label not a child.
  for(int f=0;f<r;f++){
   if(final>=0&&A[f]!=final)continue;
   if(final<0&&force_last_rank(used)&&A[f]!=n-1)continue;
   int d[40]{},cnt[40]{},optional[40],op=0,need=0,must=0;bool ok=true;
   for(int i=0;i<r;i++){
    int x=A[i];d[i]=left[x]-1+(x==prev)+(final<0&&i==f);need+=d[i];
    if(i==f)continue;
    if(!(waive[x]&2)){if(d[i]||release[i]>=r){ok=false;break;}++must;++cnt[release[i]];}
    else if(release[i]<r)optional[op++]=release[i];
   }
   if(!ok||need<must||need-must>op)continue;
   std::sort(optional,optional+op);for(int k=0;k<need-must;k++)++cnt[optional[k]];
   int have=0,dem=0;for(int i=0;i<r;i++){have+=cnt[i];dem+=d[i];if(dem>have){ok=false;break;}}
   if(ok)return true;
  }
  ++noFreshCuts;return false;
 }

 bool future_flank_ok(int used,int remExtra,int prev,int final){
  if(!(mask&128))return true;
  int u=n-used,CO=0,Od=0,active=0,C[40]{},D[40]{};
  for(int x=0;x<used;x++)if(left[x]){
   ++active;C[x]=left[x]-1+(x==prev);CO+=C[x];
   if(x!=final&&!(waive[x]&2)){int t=left[x]>=2?used-1:lastIntro[x];assert(t>=x&&t<used);++D[t];++Od;}
  }
  struct P{int oc,cf,dt,bt;bool ok;};
  auto params=[&](int F,int oldExtra)->P{
   int oc=CO+oldExtra,cf=(base-1)*u+remExtra+F+(!used&&u?1:0);
   int B0=u-(!used&&u?1:0),D0=u-F,rb=(u&&used&&!oc)?1:0,rd=(u&&!F)?1:0;
   if((!u&&remExtra)||remExtra<rb+rd)return {0,0,0,0,false};
   int wd=std::min(D0,remExtra-rb),wb=std::min(B0,remExtra-wd);
   return {oc,cf,D0-wd,B0-wb,true};
  };
  auto fixed=[&](int F)->bool{
   P p=params(F,0);if(!p.ok||p.dt+p.bt+Od>p.oc+p.cf)return false;
   int need=p.dt,avail=p.cf;
   for(int x=used-1;x>=0;x--){need+=D[x];if(need>avail)return false;avail+=C[x];}
   return true;
  };
  if(final>=0){if(fixed(0))return true;++futureFlankCuts;return false;}
  if(u&&fixed(1))return true;
  if(u&&force_last_rank(used)){++futureFlankCuts;return false;}
  if(!active){++futureFlankCuts;return false;}
  P p=params(0,1);if(!p.ok){++futureFlankCuts;return false;}
  int need=p.dt,avail=p.cf,t1=-1,t2=-1;
  for(int x=used-1;x>=0;x--){
   need+=D[x];int g=need-avail;
   if(g>=3){++futureFlankCuts;return false;}
   if(g>=2)t2=std::max(t2,x);if(g>=1)t1=std::max(t1,x);
   avail+=C[x];
  }
  for(int f=0;f<used;f++)if(left[f]&&(!force_last_rank(used)||f==n-1)){
   int ex=!(waive[f]&2);
   if(p.dt+p.bt+Od-ex>p.oc+p.cf)continue;
   if(ex){int t=left[f]>=2?used-1:lastIntro[f];if(t>=t1&&f>t2)return true;}
   else if(t2<0&&f>t1)return true;
  }
  ++futureFlankCuts;return false;
 }

 bool coupled_flank_ok(int used,int remExtra,int prev,int final){
  if(!(mask&512))return true;
  int u=n-used,CO=0,Od=0,active=0,d[40]{},H[40]{},S[40]{};
  bool isHi[40]{},isMand[40]{};
  for(int x=0;x<used;x++)if(left[x]){
   ++active;d[x]=left[x]-1+(x==prev);CO+=d[x];if(x==final)continue;
   isMand[x]=!(waive[x]&2);Od+=isMand[x];isHi[x]=isMand[x]&&!d[x];
   assert(lastIntro[x]>=x&&lastIntro[x]<used);++S[lastIntro[x]];if(isHi[x])++H[lastIntro[x]];
  }
  struct P{int oc,cf,dt,bt;bool ok;};
  auto params=[&](int F,int ex)->P{
   int oc=CO+ex,cf=(base-1)*u+remExtra+F+(!used&&u?1:0);
   int B0=u-(!used&&u?1:0),D0=u-F,rb=(u&&used&&!oc)?1:0,rd=(u&&!F)?1:0;
   if((!u&&remExtra)||remExtra<rb+rd)return {0,0,0,0,false};
   int wd=std::min(D0,remExtra-rb),wb=std::min(B0,remExtra-wd);
   return {oc,cf,D0-wd,B0-wb,true};
  };
  auto fixed=[&](int F)->bool{
   P p=params(F,0);if(!p.ok)return false;
   int dd=0,ss=u,hh=p.bt,L=0;
   for(int k=0;k<used;k++){dd+=d[k];if(dd>ss)return false;L=std::max(L,dd-hh);ss+=S[k];hh+=H[k];}
   return Od+p.bt+p.dt-p.oc+L<=p.cf;
  };
  if(final>=0){if(fixed(0))return true;++coupledFlankCuts;return false;}
  if(u&&fixed(1))return true;
  if(u&&force_last_rank(used)){++coupledFlankCuts;return false;}
  if(!active){++coupledFlankCuts;return false;}
  P p=params(0,1);if(!p.ok){++coupledFlankCuts;return false;}
  int A[2]={p.cf-Od-p.bt-p.dt+p.oc,p.cf-Od-p.bt-p.dt+p.oc+1};
  int dd=0,ss=u,hh=p.bt,k0=-1,k1=-1,top=-1000000,a0[2]={-1,-1},a1[2]={-1,-1};
  for(int k=0;k<used;k++){
   dd+=d[k];int X=dd-ss,Y=dd-hh;
   if(X>0){++coupledFlankCuts;return false;}
   if(X>=0)k0=k;if(X>=-1)k1=k;top=std::max(top,Y);
   for(int ex=0;ex<2;ex++){if(Y>=A[ex])a0[ex]=k;if(Y>=A[ex]-1)a1[ex]=k;}
   ss+=S[k];hh+=H[k];
  }
  for(int f=0;f<used;f++)if(left[f]&&(!force_last_rank(used)||f==n-1)){
   int ex=isMand[f],t=lastIntro[f];
   if(f<=k0||t<k1||A[ex]<0||top>A[ex]||f<=a0[ex]||(isHi[f]&&t<a1[ex]))continue;
   return true;
  }
  ++coupledFlankCuts;return false;
 }

 bool gap_alive(int used){
  if(!(mask&4096))return true;
  int A[40],r=0;for(int x=0;x<used;x++)if(left[x])A[r++]=x;
  std::sort(A,A+r,[&](int x,int y){return recent[x]<recent[y];});
  for(int j=0;j<r;j++){int x=A[j];if(gpStatus[x]==2){assert(gpCut[x]>=j+1&&gpCut[x]<=r);if(gpCut[x]==j+1){++gapDead;return false;}}}
  return true;
 }
 void advance_gap(int used,bool first,int y,int oldRecent){
  int A[40],R[40],r=0;std::fill_n(R,n,-1);
  for(int x=0;x<used;x++)if(left[x]||(!first&&x==y))A[r++]=x;
  auto tim=[&](int x){return x==y?oldRecent:recent[x];};
  std::sort(A,A+r,[&](int x,int z){return tim(x)<tim(z);});
  for(int j=0;j<r;j++)R[A[j]]=j;
  int rn=r+(first&&left[y]?1:0)-(!first&&!left[y]?1:0);
  for(int j=0;j<r;j++){int x=A[j];if(x==y)continue;
   if(gpStatus[x]==0||(!first&&R[y]>R[x]&&R[y]<gpCut[x])){gpStatus[x]=1;gpCut[x]=rn;}
   else{gpStatus[x]=2;if(!first&&R[y]<gpCut[x])--gpCut[x];}
  }
  gpStatus[y]=gpCut[y]=0;
 }

 bool can_gap2(int x,int l,int t) const {
  return firstT<0||(x>lastX&&l>lastL&&t>lastT&&l<=firstT&&t<firstR);
 }
 bool gap2_alive(int used){
  if(!(mask&8192))return true;
  if((mask&65536)&&badUsed&&firstT>=0){++comboCuts;return false;}
  int A[40],ts[40],pos[40],r=0;for(int x=0;x<used;x++)if(left[x])A[r++]=x;
  std::sort(A,A+r,[&](int x,int y){return recent[x]<recent[y];});
  for(int j=0;j<r;j++){pos[A[j]]=j;ts[j]=recent[A[j]];}
  auto upper=[&](int t){return int(std::upper_bound(ts,ts+r,t)-ts);};
  int ft=-1,pl=-1,pt=-1;
  for(int x=0;x<used;x++)if(left[x]&&gpStatus2[x]>=2){
   int c=upper(gpE1[x]);assert(c>=pos[x]+1);
   if(c>pos[x]+1)continue; // first component can still merge
   if((mask&65536)&&badUsed){++comboCuts;return false;}
   if((gpStatus2[x]>=3&&upper(gpE2[x])==c)||!can_gap2(x,recent[x],gpE1[x])){++gap2Dead;return false;}
   if(ft<0)ft=gpE1[x];else if(!(recent[x]>pl&&gpE1[x]>pt&&recent[x]<=ft)){++gap2Dead;return false;}
   pl=recent[x];pt=gpE1[x];
  }
  return true;
 }
 void advance_gap2(int used,int y,int old,int depth){
  for(int x=0;x<used;x++)if(x!=y&&left[x]){
   if(gpStatus2[x]==0||(old>recent[x]&&old<=gpE1[x])){gpStatus2[x]=1;gpE1[x]=depth;gpE2[x]=-1;}
   else if(gpStatus2[x]==1||(gpStatus2[x]>=2&&old>gpE1[x]&&old<=gpE2[x])){gpStatus2[x]=2;gpE2[x]=depth;}
   else if(gpStatus2[x]==2)gpStatus2[x]=3;
  }
  gpStatus2[y]=0;gpE1[y]=gpE2[y]=-1;
 }

 bool cross_incoming(int x) const {
  if(!x)return true;
  for(int y=0;y<x;y++)if(lastIntro[y]>=x)return true;
  return false;
 }
 int cross_defect(int x,int depth){
  bool a=!cross_incoming(x),out=false,container=false;
  for(int y=x+1;y<n;y++)if(left[y])out=true;
  bool b=depth+1<L&&!out;
  if(!a&&!b)return 0;
  if((mask&65536)&&(firstT>=0||gpStatus2[x]==2)){++comboCuts;return -1;}
  if(!upperSlack||badUsed)return -1;
  if(a&&b){if(mask&32768)return -1;for(int y=0;y<x;y++)if(left[y])container=true;if(!container)return -1;}
  return 1;
 }
 bool force_last_rank(int used) const {
  return (mask&16384)&&(!upperSlack||(badUsed&&(used<n||left[n-1]))||((mask&65536)&&firstT>=0));
 }
 bool cross_final_ok(int x,int used) const {
  return !force_last_rank(used)||x==n-1;
 }

 int f(const int*p,int r,int u){
  if(!u){if(!r)return 0;int k=0,m=-1;for(int i=r-1;i>=0;i--)if(p[i]>m){m=p[i];++k;}return 2*r-1-k;}
  assert(r+u<=12);uint64_t key=((uint64_t)u<<60)|((uint64_t)r<<56);for(int j=0;j<r;j++)key|=(uint64_t)p[j]<<(4*j);
  auto it=memo.find(key);if(it!=memo.end())return it->second;int q[13];std::copy(p,p+r,q);q[r]=r;int best=1+f(q,r+1,u-1);
  for(int i=0;i<r-1;i++){int x=p[i],del=0,s=0;for(int j=i+1;j<r;j++)if(p[j]<x)del|=1<<p[j];for(int j=0;j<r;j++)if(j!=i&&!(del>>p[j]&1))q[s++]=p[j]-__builtin_popcount((unsigned)(del&((1<<p[j])-1)));q[s++]=x-__builtin_popcount((unsigned)(del&((1<<x)-1)));best=std::max(best,1+f(q,s,u));}
  memo.emplace(key,best);return best;
 }
 bool projection_ok(int used,int active,int remExtra){
  if(!(mask&24))return true;
  static constexpr int lam[]={0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163};
  int u=n-used,ff=base*u+remExtra;if(ff>lam[u]+active){++projectionCuts;return false;}
  int nr=0,nl=0,fw=0,minRecent=100000,q[40];
  for(int x=used-1;x>=0;x--)if(left[x]){q[nr++]=x;fw+=left[x];if(recent[x]>minRecent)++nl;minRecent=std::min(minRecent,recent[x]);
   if(ff+fw>lam[nr+u]+active-2*nr-nl+1){++projectionCuts;return false;}
   if((mask&16)&&nr+u<=12){int p[13],ord[13];for(int j=0;j<nr;j++)ord[j]=j;std::sort(ord,ord+nr,[&](int a,int b){return recent[q[a]]<recent[q[b]];});for(int j=0;j<nr;j++)p[j]=nr-1-ord[j];if(ff+fw>f(p,nr,u)+active-nr+1){++survivorCuts;return false;}}
  }
  return true;
 }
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
   if(mask&257){assert(lastIntro[i]>=i&&lastIntro[i]<used);++bucket[lastIntro[i]];}
  }
  if(active&&(future>2*active-1+n-used||past>2*active-1+used-active)){++scalarCuts;return;}
  if((mask&257)&&active){int demand=0,children=0;
   for(int i=0;i<used;i++){if(left[i])demand+=left[i]-1+((mask&256)&&i==prev);if(demand>children+n-used){++hallCuts;return;}children+=bucket[i];}
  }
  if(force_last_rank(used)&&final>=0&&final!=n-1){++crossEarlyCuts;return;}
  if(!gap_alive(used)||!gap2_alive(used))return;
  if(!projection_ok(used,active,remExtra))return;
  if(!no_fresh_ok(used,prev,final))return;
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
  if(!future_flank_ok(used,remExtra,prev,final))return;
  if(!coupled_flank_ok(used,remExtra,prev,final))return;
  if(!triple_ok(depth)){++tripleCuts;return;}
  bool useMemo=(mask&32)&&depth>=splitDepth;std::string key;uint64_t before=solutions;
  if(useMemo){key=quota_key(depth,used,prev,forced,remExtra,final);if(deadMemo.find(key)!=deadMemo.end()){++memoHits;return;}}
  int latest=-1,count=used+(used<n);
  for(int x=0;x<count&&!stopped;x++){
   bool first=x==used;if(!first&&!left[x])continue;
   if((mask&1024)&&first&&prev>=0&&!left[prev]){++handoffCuts;continue;}
   bool allowed=first||latest<recent[x];latest=std::max(latest,recent[x]);
   if(!allowed||prev==x||(forced>=0&&x!=forced))continue;
   if((mask&4096)&&!first&&gpStatus[x]!=1){++gapCuts;continue;}
   if((mask&8192)&&!first&&(gpStatus2[x]>=3||(gpStatus2[x]==2&&!can_gap2(x,recent[x],gpE1[x])))){++gap2Cuts;continue;}
   if((mask&65536)&&badUsed&&!first&&gpStatus2[x]==2){++comboCuts;continue;}
   if((mask&32768)&&!first&&!gapPast[x]){bool cross=false;for(int y=0;y<used;y++)if(y!=x&&left[y]&&recent[y]>recent[x]){cross=true;break;}if(!cross){++closedCrossCuts;continue;}}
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
  if(useMemo&&!stopped&&solutions==before&&deadMemo.size()<memoCap){if(deadMemo.insert(std::move(key)).second)++memoInsert;}
 }
 void take(int x,bool first,int depth,int used,int prev,int remExtra,int final){
  int old=recent[x],oi=lastIntro[x];--left[x];recent[x]=depth;lastIntro[x]=used-(first?0:1);w[depth]=x;
  bool bornFlank=first&&depth>0&&!(waive[x]&1);
  int guard=-1;
  if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]==w[depth-3]&&w[depth-2]==x&&!waive[x]&&!waive[w[depth-1]]){
   if(depth<4||depth+1==L||!left[w[depth-4]]){++left[x];recent[x]=old;lastIntro[x]=oi;return;}
   guard=w[depth-4];
  }
  if((mask&2048)&&depth>=6){
   int a=w[depth-6],z=w[depth-5],b=w[depth-3];
   bool f=a!=b&&a!=z&&b!=z&&w[depth-4]==a&&w[depth-2]==a&&w[depth-1]==b&&x==z;
   int zz=w[depth-6],aa=w[depth-5],bb=w[depth-4];
   bool g=aa!=bb&&aa!=zz&&bb!=zz&&w[depth-3]==aa&&w[depth-2]==bb&&w[depth-1]==zz&&x==bb;
   if(g){a=aa;b=bb;z=zz;}
   if((f||g)&&!waive[a]&&!waive[b]&&!waive[z]){
    int q=depth>=7?w[depth-7]:-1;
    if(q<0||q==a||q==b||q==z||depth+1==L||!left[q]||(guard>=0&&guard!=q)){
     ++tripleWrapCuts;++left[x];recent[x]=old;lastIntro[x]=oi;return;
    }
    ++tripleWrapForces;guard=q;
   }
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
  int def=(mask&16384)&&ending?cross_defect(x,depth):0;
  if(def<0)++crossBadCuts;
  auto call0=[&](int nextDepth,int nextUsed,int nextPrev,int nextForced,int nextExtra,int nextFinal){
   if(mask&8192){
    unsigned char os[40];int o1[40],o2[40];std::copy(gpStatus2,gpStatus2+n,os);std::copy(gpE1,gpE1+n,o1);std::copy(gpE2,gpE2+n,o2);
    int ofT=firstT,ofR=firstR,olX=lastX,olL=lastL,olT=lastT;
    if(!first&&gpStatus2[x]==2){assert(can_gap2(x,old,gpE1[x]));if(firstT<0){firstT=gpE1[x];firstR=depth;}lastX=x;lastL=old;lastT=gpE1[x];}
    advance_gap2(used,x,old,depth);
    visit(nextDepth,nextUsed,nextPrev,nextForced,nextExtra,nextFinal);
    std::copy(os,os+n,gpStatus2);std::copy(o1,o1+n,gpE1);std::copy(o2,o2+n,gpE2);
    firstT=ofT;firstR=ofR;lastX=olX;lastL=olL;lastT=olT;return;
   }
   if(!(mask&4096)){visit(nextDepth,nextUsed,nextPrev,nextForced,nextExtra,nextFinal);return;}
   unsigned char oldS[40],oldC[40];std::copy(gpStatus,gpStatus+n,oldS);std::copy(gpCut,gpCut+n,oldC);
   advance_gap(used,first,x,old);
   visit(nextDepth,nextUsed,nextPrev,nextForced,nextExtra,nextFinal);
   std::copy(oldS,oldS+n,gpStatus);std::copy(oldC,oldC+n,gpCut);
  };
  auto call=[&](int dd,int nextDepth,int nextUsed,int nextPrev,int nextForced,int nextExtra,int nextFinal){
   int b0=badUsed;badUsed+=dd;
   if(mask&32768){unsigned char pp[40];std::copy(gapPast,gapPast+n,pp);for(int y=0;y<used;y++)if(y!=x&&left[y]&&old>=0&&old<recent[y])gapPast[y]=1;gapPast[x]=0;call0(nextDepth,nextUsed,nextPrev,nextForced,nextExtra,nextFinal);std::copy(pp,pp+n,gapPast);}
   else call0(nextDepth,nextUsed,nextPrev,nextForced,nextExtra,nextFinal);badUsed=b0;
  };
  if(def>=0&&(ending&&final==x)==(depth+1==L)){
   if(!ending||final==x||depth+1!=L){
    bool flank=bornFlank||(ending&&depth+1<L&&!(waive[x]&2));
    if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard==prev))call(def,depth+1,used+first,x,flank?prev:guard,remExtra,final);
   }
  }
  if(ending&&final<0&&depth+1<L&&!stopped&&!cross_final_ok(x,used+first))++crossFinalCuts;
  if(ending&&final<0&&depth+1<L&&!stopped&&cross_final_ok(x,used+first)){
   ++left[x];++total[x];
   if((!bornFlank||(prev>=0&&left[prev]))&&(!bornFlank||guard<0||guard==prev))call(0,depth+1,used+first,x,bornFlank?prev:guard,remExtra,x);
   --left[x];--total[x];
  }
  if(fa>=0){--flank[fa][fb];riskN=oldRisk;}
  ++left[x];recent[x]=old;lastIntro[x]=oi;
 }
 void run(){
  L=base*n+2+extra;
  assert(n>0&&n<=40&&L<240&&splitDepth>=0&&splitDepth<=L&&shards>0&&shard>=0&&shard<shards);
  if(mask&33410)assert(base>=2);if(mask&65536)assert((mask&8192)&&(mask&16384));if(mask&24)assert(n<=31);if(mask&32)assert(!(mask&4));
  if(mask&64512){static constexpr int U[]={0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163};assert(n<=31&&U[n]-L>=0&&U[n]-L<=1);if(mask&4096)assert(U[n]==L);if(mask&8192)assert(U[n]-L==1);assert(!((mask&4096)&&(mask&8192)));if(mask&16384)upperSlack=U[n]-L;if(mask&2048)assert(n>=3&&base>=3&&U[n]==L&&minTriple>3*(base+2)-3&&minTriple<=L-U[n-3]);}
  if((mask&4)&&minTriple)assert(3*(base+2)-minTriple>=2);
  std::fill_n(recent,n,-1);std::fill_n(lastIntro,n,-1);std::fill_n(gpE1,n,-1);std::fill_n(gpE2,n,-1);
  visit(0,0,-1,-1,extra,-1);
  printf("n=%d L=%d complete=%d mask=%d split=%d shard=%d/%d prefixes=%llu accepted=%llu visits=%llu prefixVisits=%llu shardVisits=%llu deepest=%d solutions=%llu scalar=%llu hall=%llu death=%llu triple=%llu projection=%llu survivor=%llu\n",
    n,L,!stopped,mask,splitDepth,shard,shards,(unsigned long long)prefixes,(unsigned long long)accepted,(unsigned long long)visits,(unsigned long long)prefixVisits,(unsigned long long)shardVisits,depthMax,(unsigned long long)solutions,(unsigned long long)scalarCuts,(unsigned long long)hallCuts,(unsigned long long)deathCuts,(unsigned long long)tripleCuts,(unsigned long long)projectionCuts,(unsigned long long)survivorCuts);
  printf("MEMO hits=%llu entries=%llu noFreshCuts=%llu futureFlankCuts=%llu coupledFlankCuts=%llu handoffCuts=%llu gapDead=%llu gapCuts=%llu gap2Dead=%llu gap2Cuts=%llu crossBadCuts=%llu crossFinalCuts=%llu crossEarlyCuts=%llu closedCrossCuts=%llu tripleWrapCuts=%llu tripleWrapForces=%llu comboCuts=%llu\n",(unsigned long long)memoHits,(unsigned long long)memoInsert,(unsigned long long)noFreshCuts,(unsigned long long)futureFlankCuts,(unsigned long long)coupledFlankCuts,(unsigned long long)handoffCuts,(unsigned long long)gapDead,(unsigned long long)gapCuts,(unsigned long long)gap2Dead,(unsigned long long)gap2Cuts,(unsigned long long)crossBadCuts,(unsigned long long)crossFinalCuts,(unsigned long long)crossEarlyCuts,(unsigned long long)closedCrossCuts,(unsigned long long)tripleWrapCuts,(unsigned long long)tripleWrapForces,(unsigned long long)comboCuts);
  fflush(stdout);
 }
};
int main(int argc,char**argv){
 if(argc<5||argc>11)return 2;
 Search s;s.n=atoi(argv[1]);s.base=atoi(argv[2]);s.extra=atoi(argv[3]);s.minJoint=atoi(argv[4]);
 s.minTriple=argc>5?atoi(argv[5]):0;s.mask=argc>6?atoi(argv[6]):0;s.splitDepth=argc>7?atoi(argv[7]):0;s.shards=argc>8?atoi(argv[8]):1;s.shard=argc>9?atoi(argv[9]):0;s.limit=argc>10?strtoull(argv[10],nullptr,10):0;
 s.run();return s.stopped?3:0;
}
