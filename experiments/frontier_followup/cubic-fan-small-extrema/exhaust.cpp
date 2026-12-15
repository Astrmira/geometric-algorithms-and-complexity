#include <array>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>

using P = std::array<unsigned char, 64>;
// use orientation as low bit; (runs*2 + last), or 0 for empty
unsigned n;
unsigned best = 0;
uint64_t count[65]{};
char W[66];
uint64_t visited=0;
std::string top;

void dfs(const P &p,unsigned used,unsigned prev,unsigned depth) {
    ++visited;
    if(used==n) {
        ++count[depth];
        if(depth>best){best=depth; top.assign(W,depth);}
    }
    for(unsigned x=0;x<used+(used<n);x++) {
        if(x==prev) continue;
        P q=p;
        bool ok=true;
        for(unsigned y=0;y<n;y++) if(y!=x) {
            unsigned lo=x<y?x:y,hi=x<y?y:x;
            unsigned a=8*lo+hi,d=x==hi;
            unsigned v=p[a];
            if(v&&((v&1)==d)) continue;
            unsigned s=(v>>1)+1;
            if(s>4){ok=false;break;}
            q[a]=(s<<1)|d;
        }
        if(ok){W[depth]=char('A'+x);dfs(q,used+(x==used),x,depth+1);}
    }
}
int main(int argc,char **argv) {
    if(argc!=2)return 2;
    n=std::atoi(argv[1]); if(n<1||n>8)return 2;
    dfs(P{},0,8,0);
    std::printf("n=%u best=%u words_at_top=%llu prefixes=%llu first_max=%s\n",
      n,best,(unsigned long long)count[best],(unsigned long long)visited,top.c_str());
    if(n>=5 && n<=7) {
        std::string fan="A";
        const char z=char('A'+n-1);
        for(char a='B'; a<z; ++a){fan+=a; fan+='A';}
        for(char a=z-1; a>='B'; --a)fan+=a;
        fan+=z;
        for(char a='B'; a<z; ++a){fan+=a; fan+=z;}
        if(best!=5*n-8 || count[best]!=1 || top!=fan)return 1;
    }
}
