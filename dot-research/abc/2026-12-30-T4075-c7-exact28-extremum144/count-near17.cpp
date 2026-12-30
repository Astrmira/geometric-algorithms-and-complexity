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
int main(int argc,char**argv){
 int n=argc>1?std::atoi(argv[1]):17;int top=argc>2?std::atoi(argv[2]):3;
 C[0]=1;
 for(int r=1;r<=n;r++){uint64_t s=0;for(int l=0;l<r;l++){offset[r][l]=s;s+=uint64_t(C[l])*C[r-1-l];}C[r]=s;assert(C[r]==s);}
 P p{};auto L=solve(p,0,n);uint64_t want=1;for(int r=1;r<n;r++)want+=uint64_t(n-r)*C[r];assert(want==states);
 printf("n=%d max=%u states=%llu\n",n,L,(unsigned long long)states);fflush(stdout);
 for(int k=0;k<top;k++){uint64_t count=count_near(p,0,n,L-k);printf("L=%d count=%llu memo=%zu\n",int(L)-k,(unsigned long long)count,Near.size());fflush(stdout);}
}
