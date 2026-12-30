#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <memory>
#include <map>
#include <tuple>
#include <limits>
#include <random>
#include <string>
#include <vector>

constexpr int NMAX=18;
using P=std::array<uint8_t,NMAX>;
uint32_t C[NMAX+1],offset[NMAX+1][NMAX];
std::unique_ptr<uint8_t[]> F[NMAX+1][NMAX+1];
uint64_t states=0;

uint32_t rank_tree(const P& inv, int start, int base, int r){
    if(r<=1)return 0;
    int a=inv[base]-start,b=r-1-a;
    assert(0<=a&&a<r);
    return offset[r][a]+rank_tree(inv,start,base+1,a)*C[b]+rank_tree(inv,start+a+1,base+a+1,b);
}
uint32_t rank(const P& p,int r){
    P inv;
    for(int i=0;i<r;i++)inv[p[i]]=i;
    return rank_tree(inv,0,0,r);
}
int step(const P& p,int r,int i,uint32_t del,P& q){
    int k=0;
    for(int j=0;j<r;j++)if(j!=i&&!(del&(1U<<p[j]))) q[k++]=p[j]-__builtin_popcount(del&((1U<<p[j])-1));
    q[k++]=p[i]-__builtin_popcount(del);
    return k;
}
unsigned solve(const P& p,int r,int u){
    if(!u){if(!r)return 0;int mx=-1,k=0;for(int i=r-1;i>=0;--i)if(p[i]>mx){mx=p[i];++k;}return 2*r-1-k;}
    auto &f=F[r][u];
    if(!f){f=std::make_unique<uint8_t[]>(C[r]);std::fill_n(f.get(),C[r],255);}
    uint8_t& ans=f[rank(p,r)];
    if(ans!=255)return ans;
    ++states;
    P q{};
    unsigned best=0;
    if(u){q=p;q[r]=r;best=1+solve(q,r+1,u-1);}
    uint32_t seen=r?1U<<p[r-1]:0;
    for(int i=r-2;i>=0;i--){
        uint32_t bit=1U<<p[i],del=seen&(bit-1);
        int r2=step(p,r,i,del,q);
        best=std::max(best,1+solve(q,r2,u));
        seen|=bit;
    }
    assert(best<255);return ans=best;
}
std::vector<int> optimal(const P& p,int r,int u,unsigned L){
    std::vector<int> opts;
    P q{};
    if(u){q=p;q[r]=r;if(1+solve(q,r+1,u-1)==L)opts.push_back(r);}
    uint32_t seen=r?1U<<p[r-1]:0;
    for(int i=r-2;i>=0;i--){
        uint32_t bit=1U<<p[i];int r2=step(p,r,i,seen&(bit-1),q);
        if(1+solve(q,r2,u)==L)opts.push_back(i);
        seen|=bit;
    }
    return opts;
}

std::map<std::tuple<int,int,uint32_t>,uint64_t> Ct;
uint64_t count_max(const P& p,int r,int u){
    unsigned L=solve(p,r,u);if(!L)return 1;
    auto key=std::make_tuple(r,u,rank(p,r));
    auto f=Ct.find(key);if(f!=Ct.end())return f->second;
    uint64_t total=0;
    for(int i:optimal(p,r,u,L)){
        P q{};int r2=r,u2=u;
        if(i==r){q=p;q[r]=r;++r2;--u2;}
        else{
            uint32_t del=0;for(int j=i+1;j<r;j++)if(p[j]<p[i])del|=1U<<p[j];
            r2=step(p,r,i,del,q);
        }
        uint64_t z=count_max(q,r2,u2);
        if(std::numeric_limits<uint64_t>::max()-total<z)std::abort();
        total+=z;
    }
    return Ct[key]=total;
}
std::string word(int n,bool lexical,std::mt19937 &rng){
    P p{},id{};
    int r=0,u=n;
    std::string w;
    while(unsigned L=solve(p,r,u)){
        auto opts=optimal(p,r,u,L);
        P q{};
        auto label=[&](int i){return i==r?n-u:int(id[i]);};
        int i=lexical?*std::min_element(opts.begin(),opts.end(),[&](int x,int y){return label(x)<label(y);}):opts[rng()%opts.size()];
        w+=char('A'+label(i));
        if(i==r){p[r]=r;id[r]=n-u;++r;--u;continue;}
        uint32_t del=0;
        for(int j=i+1;j<r;++j)if(p[j]<p[i])del|=1U<<p[j];
        int r2=step(p,r,i,del,q);P id2{};
        int k=0;for(int j=0;j<r;++j)if(j!=i&&!(del&(1U<<p[j])))id2[k++]=id[j];
        id2[k++]=id[i];assert(k==r2);
        id=id2;p=q;r=r2;
    }
    return w;
}
void check_word(int n,unsigned L,const std::string& w){
    assert(w.size()==L);
    for(int i=0;i<n;i++){
        assert(w.find(char('A'+i))!=std::string::npos);
        for(int j=i+1;j<n;j++){
            int last=-1,run=0;
            for(unsigned t=0;t<w.size();t++){
                int x=w[t]-'A';assert(0<=x&&x<n&&(!t||x!=w[t-1]-'A'));
                if((x==i||x==j)&&x!=last){last=x;++run;}
            }
            assert(run<=4);
        }
    }
}
uint64_t emit_all(const P& p,const P& id,int r,int u,std::string& w,int n,unsigned whole){
    unsigned L=solve(p,r,u);
    if(!L){check_word(n,whole,w);std::puts(w.c_str());return 1;}
    auto opts=optimal(p,r,u,L);
    auto label=[&](int i){return i==r?n-u:int(id[i]);};
    std::sort(opts.begin(),opts.end(),[&](int x,int y){return label(x)<label(y);});
    uint64_t count=0;
    for(int i:opts){
        P q{},id2{};int r2,u2=u;
        if(i==r){q=p;id2=id;q[r]=r;id2[r]=n-u;--u2;r2=r+1;}
        else{
            uint32_t del=0;for(int j=i+1;j<r;j++)if(p[j]<p[i])del|=1U<<p[j];
            r2=step(p,r,i,del,q);int k=0;
            for(int j=0;j<r;j++)if(j!=i&&!(del&(1U<<p[j])))id2[k++]=id[j];
            id2[k++]=id[i];assert(k==r2);
        }
        w+=char('A'+label(i));count+=emit_all(q,id2,r2,u2,w,n,whole);w.pop_back();
    }
    return count;
}


std::map<std::tuple<int,int,uint32_t,int>,uint64_t> Near;
uint64_t count_near(const P& p,int r,int u,int remain){
 if(!remain)return u==0;
 unsigned L=solve(p,r,u);
 if(L<unsigned(remain)||remain<u)return 0;
 auto key=std::make_tuple(r,u,rank(p,r),remain);
 auto it=Near.find(key);if(it!=Near.end())return it->second;
 uint64_t count=0;
 P q{};
 if(u){q=p;q[r]=r;count+=count_near(q,r+1,u-1,remain-1);}
 uint32_t seen=r?1U<<p[r-1]:0;
 for(int i=r-2;i>=0;i--){
   uint32_t bit=1U<<p[i];int r2=step(p,r,i,seen&(bit-1),q);
   count+=count_near(q,r2,u,remain-1);seen|=bit;
 }
 return Near[key]=count;
}

#include <unordered_set>
#include <thread>
#include <mutex>
#include <condition_variable>
#include <deque>
#include <atomic>
using SS=std::unordered_set<std::string>;
constexpr int ML=150, MN=28;
struct Inserter {
 uint8_t next[ML+1][MN],R[ML][ML+1],a[ML],f[MN],l[MN],exp[ML+2];
 int cuts[ML],chosen[ML];int L,n;const std::string* w;SS* out;
 uint64_t raw[2]{};
 std::string canonical(std::string v){
  int m[MN];std::fill_n(m,MN,-1);int k=0;
  for(char &c:v){int i=c-'A';if(m[i]<0)m[i]=k++;c='A'+m[i];}
  return v;
 }
 void emit(int a0,int b0,int lf,int rf,int nc,int kk,int p,int z,int outidx){
  if(!kk){
   std::string res;res.reserve(L+6);
   int ss=2*a0+lf,ff=2*b0-rf,ci=0;int zc=char('A'+n);
   int slots[8],count=0;slots[count++]=ss;
   for(int j=0;j<z;j++)slots[count++]=2*chosen[j];slots[count++]=ff;
   int k=0;
   for(int i=0;i<L;i++){
    if(k<count&&slots[k]==2*i){res+=char(zc);k++;}
    res+=(*w)[i];
    if(k<count&&slots[k]==2*i+1){res+=char(zc);res+=(*w)[i];k++;}
   }
   if(k<count&&slots[k]==2*L){res+=char(zc);k++;}
   assert(k==count);out[outidx].insert(canonical(std::move(res)));raw[outidx]++;return;
  }
  for(int i=p;i<=nc-kk;i++){chosen[z]=cuts[i];emit(a0,b0,lf,rf,nc,kk-1,i+1,z+1,outidx);}
 }
 void run(const std::string& W,int N,int g0,int g1,SS* out0){
  L=W.size();n=N;w=&W;out=out0;std::fill_n(f,n,L);std::fill_n(l,n,0);
  for(int i=0;i<L;i++){int x=W[i]-'A';a[i]=x;f[x]=std::min<int>(f[x],i);l[x]=i;}
  std::fill_n(next[L],n,L);
  for(int i=L-1;i>=0;i--){std::copy_n(next[i+1],n,next[i]);next[i][a[i]]=i;}
  for(int k=1;k<L;k++){int v=L;for(int i=k-1;i>=0;i--){v=std::min<int>(v,next[k][a[i]]);R[i][k]=v;}}
  for(int i=0;i<L;i++){
   int H0=-1,H1=-1,active=0;std::fill_n(exp,L+2,0);
   for(int j=i+1;j<=L;j++){
    int x=a[j-1];if(f[x]<i){H0=std::max<int>(H0,l[x]);H1=std::max<int>(H1,l[x]);}else if(f[x]==i)H1=std::max<int>(H1,l[x]);
    active-=exp[j];int k=j-1;if(k>i&&R[i][k]>=j){active++;exp[R[i][k]+1]++;}
    bool gotCuts=false;int nc=0;
    for(int h=0;h<2;h++){
     int g=h?g1:g0;if(g<3||g>6||active<g-4)continue;
     for(int lf=0;lf<2;lf++)for(int rf=0;rf<2;rf++){
      int kk=g-lf-rf-2;
      if(kk<0||active<kk||(lf?H1:H0)>=j-rf)continue;
      if(!gotCuts){for(int z=i+1;z<j;z++)if(R[i][z]>=j)cuts[nc++]=z;assert(nc==active);gotCuts=true;}
      emit(i,j,lf,rf,nc,kk,0,0,h);
     }
    }
   }
  }
 }
};
struct Work {
 std::deque<std::string> q;
 std::mutex mu;std::condition_variable cv,pushcv;
 bool done=false;std::atomic<uint64_t> processed{0};
 std::vector<std::thread> th;std::vector<std::array<SS,2>> local;
 std::vector<std::array<uint64_t,2>> cnt;
 int n,L0,L1;
 Work(int workers,int n0,int a0,int b0):local(workers),cnt(workers),n(n0),L0(a0),L1(b0){
  for(int i=0;i<workers;i++)th.emplace_back([&,i](){
   Inserter I;
   while(true){
    std::vector<std::string> batch;
    {std::unique_lock<std::mutex> lk(mu);cv.wait(lk,[&]{return done||!q.empty();});if(q.empty()&&done)break;int k=std::min<size_t>(q.size(),256);for(int j=0;j<k;j++){batch.push_back(std::move(q.front()));q.pop_front();}pushcv.notify_all();}
    for(auto &w:batch)I.run(w,n,L0-(int)w.size(),L1-(int)w.size(),local[i].data());
    uint64_t z=processed.fetch_add(batch.size())+batch.size();if(z/100000!=(z-batch.size())/100000){fprintf(stderr,"processed=%llu n=%d local0=%zu local1=%zu\n",(unsigned long long)z,n,local[i][0].size(),local[i][1].size());fflush(stderr);}
   }
   cnt[i]={I.raw[0],I.raw[1]};
  });
 }
 void push(std::string w){std::unique_lock<std::mutex> lk(mu);pushcv.wait(lk,[&]{return q.size()<8192;});q.push_back(std::move(w));cv.notify_one();}
 std::array<SS,2> finish(){
  {std::lock_guard<std::mutex> lk(mu);done=true;cv.notify_all();}
  for(auto &t:th)t.join();
  std::array<SS,2> res;
  uint64_t raw[2]={};
  for(int k=0;k<2;k++){for(size_t j=0;j<local.size();j++){raw[k]+=cnt[j][k];res[k].merge(local[j][k]);}}
  printf("lift %d->%d processed=%llu lengths=%d,%d unique=%zu,%zu raw=%llu,%llu\n",n,n+1,(unsigned long long)processed.load(),L0,L1,res[0].size(),res[1].size(),(unsigned long long)raw[0],(unsigned long long)raw[1]);fflush(stdout);
  return res;
 }
};
uint64_t emit_exact(const P& p,const P& id,int r,int u,std::string& w,int n,int rem,Work& work){
 if(!rem){if(u)return 0;work.push(w);return 1;}
 if(rem<u||solve(p,r,u)<unsigned(rem))return 0;
 uint64_t count=0;P q,id2;
 if(u){q=p;id2=id;q[r]=r;id2[r]=n-u;w+=char('A'+n-u);count+=emit_exact(q,id2,r+1,u-1,w,n,rem-1,work);w.pop_back();}
 uint32_t seen=r?1U<<p[r-1]:0;
 for(int i=r-2;i>=0;i--){
  uint32_t bit=1U<<p[i],del=seen&(bit-1);int r2=step(p,r,i,del,q);
  int k=0;for(int j=0;j<r;j++)if(j!=i&&!(del&(1U<<p[j])))id2[k++]=id[j];id2[k++]=id[i];assert(k==r2);
  w+=char('A'+id[i]);count+=emit_exact(q,id2,r2,u,w,n,rem-1,work);w.pop_back();seen|=bit;
 }
 return count;
}
void validate(const SS& S,int n,int L){
 // Each output is generated by an exact admissible interval test.
 // For the entire small late inventories independently check the
 // original pair predicate; sample every 1000th large inventory.
 size_t i=0;for(const auto&w:S){if(S.size()<100000||i%1000==0)check_word(n,L,w);++i;}
}
int main(int argc,char**argv){
 int workers=argc>1?std::atoi(argv[1]):2;int n=17;
 C[0]=1;
 for(int r=1;r<=n;r++){uint64_t s=0;for(int l=0;l<r;l++){offset[r][l]=s;s+=uint64_t(C[l])*C[r-1-l];}C[r]=s;assert(C[r]==s);}
 P p{};auto L=solve(p,0,n);uint64_t want=1;for(int r=1;r<n;r++)want+=uint64_t(n-r)*C[r];assert(want==states&&L==81);
 printf("DP n=%d max=%u expanded=%llu\n",n,L,(unsigned long long)states);fflush(stdout);
 Work W(workers,n,85,86);std::string w;
 for(int target=81;target>=79;target--){uint64_t c=emit_exact(p,p,0,n,w,n,target,W);printf("enumerated n17 L=%d words=%llu\n",target,(unsigned long long)c);fflush(stdout);assert(c==(target==81?2:target==80?8097:5678432));}
 auto S=W.finish();validate(S[0],18,85);validate(S[1],18,86);
 int maxlen[]={0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,81,86,92,98,104,109,115,121,127,133,139,145};
 for(int m=19;m<=22;m++){
  int hi=maxlen[m],lo=m==22?hi:hi-1; // at n22 only exact maximum needed.
  Work U(workers,m-1,lo,m==22?-100:hi);
  for(int k=0;k<2;k++){for(const auto &v:S[k])U.push(v);S[k].clear();S[k].rehash(0);}
  S=U.finish();validate(S[0],m,lo);if(m<22)validate(S[1],m,hi);
 }
 for(int m=23;m<=28;m++){
  Work U(workers,m-1,maxlen[m],-100);
  for(const auto&v:S[0])U.push(v);S[0].clear();S[0].rehash(0);
  S=U.finish();validate(S[0],m,maxlen[m]);
  if(S[0].size()<=30)for(const auto&w:S[0])printf("WORD %d %s\n",m,w.c_str());
  fflush(stdout);
 }
}
