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

int bestfan=0,bestwheel=0;std::string fanword,wheelword;int fcenter=-1,wcenter=-1;
void evaluate(const std::string&w,int n){
 int C[20][20]{};for(size_t i=1;i<w.size();i++){int a=w[i-1]-'A',b=w[i]-'A';C[a][b]++;C[b][a]++;}
 int k=n-1,N=1<<k;
 for(int c=0;c<n;c++){
  int A[20],z=0,sp=0;for(int j=0;j<n;j++)if(j!=c){A[z++]=j;sp+=C[c][j];}
  std::vector<int> P(N*k,-1000),Q(N*k,-1000);
  for(int j=0;j<k;j++)P[(1<<j)*k+j]=0;
  Q[k]=0;
  for(int m=1;m<N;m++)for(int j=0;j<k;j++)if(m&(1<<j)){
   int prev=m^(1<<j);if(!prev)continue;
   for(int i=0;i<k;i++)if(prev&(1<<i)){
    P[m*k+j]=std::max(P[m*k+j],P[prev*k+i]+C[A[i]][A[j]]);
    Q[m*k+j]=std::max(Q[m*k+j],Q[prev*k+i]+C[A[i]][A[j]]);
   }
  }
  int u=-1,v=-1;for(int j=0;j<k;j++){u=std::max(u,sp+P[(N-1)*k+j]);v=std::max(v,sp+Q[(N-1)*k+j]+C[A[j]][A[0]]);}
  if(u>bestfan){bestfan=u;fanword=w;fcenter=c;}
  if(v>bestwheel){bestwheel=v;wheelword=w;wcenter=c;}
 }
}
uint64_t emit_exact_wheel(const P&p,const P&id,int r,int u,std::string&w,int n,int rem){
 if(!rem){if(u)return 0;evaluate(w,n);return 1;}
 if(rem<u||solve(p,r,u)<unsigned(rem))return 0;
 uint64_t count=0;P q,id2;
 if(u){q=p;id2=id;q[r]=r;id2[r]=n-u;w+=char('A'+n-u);count+=emit_exact_wheel(q,id2,r+1,u-1,w,n,rem-1);w.pop_back();}
 uint32_t seen=r?1U<<p[r-1]:0;
 for(int i=r-2;i>=0;i--){
  uint32_t bit=1U<<p[i],del=seen&(bit-1);int r2=step(p,r,i,del,q);
  int k=0;for(int j=0;j<r;j++)if(j!=i&&!(del&(1U<<p[j])))id2[k++]=id[j];id2[k++]=id[i];assert(k==r2);
  w+=char('A'+id[i]);count+=emit_exact_wheel(q,id2,r2,u,w,n,rem-1);w.pop_back();seen|=bit;
 }
 return count;
}
int main(int argc,char**argv){
 int n=atoi(argv[1]),cap=argc>2?atoi(argv[2]):100;
 C[0]=1;for(int r=1;r<=n;r++){uint64_t s=0;for(int l=0;l<r;l++){offset[r][l]=s;s+=uint64_t(C[l])*C[r-1-l];}C[r]=s;}
 P p{};int L=solve(p,0,n);std::string w;
 for(int len=L;len>=n&&L-len<=cap;len--){
  if(std::min(bestfan,bestwheel)>=len-1)break;
  uint64_t z=emit_exact_wheel(p,p,0,n,w,n,len);printf("n=%d L=%d words=%llu fan=%d wheel=%d\n",n,len,(unsigned long long)z,bestfan,bestwheel);fflush(stdout);
 }
 printf("FAN word=%s center=%c value=%d\n",fanword.c_str(),char('A'+fcenter),bestfan);
 printf("WHEEL word=%s center=%c value=%d\n",wheelword.c_str(),char('A'+wcenter),bestwheel);
}
