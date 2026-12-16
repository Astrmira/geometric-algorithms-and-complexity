#include <array>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <unordered_map>
#include <string>
#include <limits>

struct StateAnswer{unsigned len; uint64_t count;};
std::unordered_map<uint64_t,StateAnswer> memo;
using P=std::array<int,15>;


uint64_t key(const P &p, int r, int u) {
    uint64_t z=uint64_t(u)<<60;
    for(int i=0;i<r;i++) z |= uint64_t(p[i])<<(4*i);
    return z;
}

int transition(const P &p,int r,int pos,P &q) {
    const int v=p[pos];
    unsigned del=0;
    for(int j=pos+1;j<r;j++) if(p[j]<v) del|=1U<<p[j];
    int k=0;
    for(int j=0;j<r;j++) if(j!=pos&&!(del&(1U<<p[j])))
        q[k++]=p[j]-__builtin_popcount(del&((1U<<p[j])-1));
    q[k++]=v-__builtin_popcount(del);
    return k;
}

StateAnswer dfs(const P &p,int r,int u) {
    auto K=key(p,r,u);
    auto hit=memo.find(K);
    if(hit!=memo.end())return hit->second;
    StateAnswer out={0,1};
    auto add=[&](StateAnswer z){++z.len;if(z.len>out.len)out=z;else if(z.len==out.len){
        if(std::numeric_limits<uint64_t>::max()-out.count<z.count)std::abort();
        out.count+=z.count;
    }};
    if(u>0){P q=p;q[r]=r+1;add(dfs(q,r+1,u-1));}
    for(int i=0;i+1<r;i++){
        P q;auto l=transition(p,r,i,q);
        add(dfs(q,l,u));
    }
    memo.emplace(K,out);
    return out;
}

std::string first_word(int n) {
    P p{}, ids{};
    int r=0,u=n; std::string w;
    while(true){
        auto ans=dfs(p,r,u);
        if(ans.len==0)break;
        bool chose=false;
        for(int x=0;x<n;x++){
            int where=-1;
            for(int i=0;i+1<r;i++)if(ids[i]==x)where=i;
            if(where==-1){
                if(u>0&&x==n-u){
                    P q=p;q[r]=r+1;
                    if(dfs(q,r+1,u-1).len+1==ans.len){
                        ids[r++]=n-u;
                        p=q;--u;w+=char('A'+x);chose=true;break;
                    }
                }
                continue;
            }
            P q;int R=transition(p,r,where,q);
            if(dfs(q,R,u).len+1!=ans.len)continue;
            P ni;int j=0;
            for(int i=0;i<r;i++)if(i!=where&&(i<where||p[i]>p[where]))ni[j++]=ids[i];
            ni[j++]=x;
            w+=char('A'+x);r=R;p=q;ids=ni;chose=true;break;
        }
        if(!chose)std::abort();
    }
    return w;
}

bool valid(const std::string &w,int n) {
    unsigned seen[15]{};
    for(unsigned i=0;i<w.size();i++){
        int c=w[i]-'A'; if(c<0||c>=n||(i&&w[i]==w[i-1]))return false;
        ++seen[c];
    }
    for(int i=0;i<n;i++){
        if(!seen[i])return false;
        for(int j=i+1;j<n;j++){
            int prev=-1, runs=0;
            for(char x:w){
                int c=x-'A';
                if(c==i||c==j){if(c!=prev)++runs;prev=c;}
            }
            if(runs>4)return false;
        }
    }
    return true;
}

uint64_t catalan_state_count(int n){
    uint64_t C=1, sum=1;
    for(int r=1;r<=n;r++){
        C=C*(4*r-2)/(r+1);
        sum+=(n-r+1)*C;
    }
    return sum;
}

int main(int argc,char **argv){
    if(argc!=2)return 2;
    int n=std::atoi(argv[1]);if(n<1||n>15)return 2;
    P p{};auto ans=dfs(p,0,n);
    auto w=first_word(n);
    if(w.size()!=ans.len || !valid(w,n) || memo.size()!=catalan_state_count(n))return 1;
    std::printf("n=%d max=%u count=%llu states=%zu word=%s\n",n,ans.len,(unsigned long long)ans.count,memo.size(),w.c_str());
}
