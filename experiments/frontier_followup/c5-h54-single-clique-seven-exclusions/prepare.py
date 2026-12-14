from pathlib import Path
import sys
s=Path('../c5-h54-eight-site-one-clique/fast.cpp').read_text()
def change(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
change('hard=(s==2);','hard=true;')
if sys.argv[1]=='filtered':
    change('bool extra',r'''using L=unsigned long long;
set<L> allowed;
L sig(G const&g,int mask){
 L x[16]={},y[8]={};int cnt=0;
 for(int s=mask;s;s&=s-1){
 int i=__builtin_ctz(s);x[i]=pc(g[i]&mask);
 }
 for(int s=mask;s;s&=s-1){
 int i=__builtin_ctz(s);
 L z=0;for(int j=g[i]&mask;j;j&=j-1)z+=1ULL<<(3*x[__builtin_ctz(j)]);
 y[cnt++]=z*16+x[i];}
 sort(y,y+8);
 L z=0;for(L w:y)z=z*788081523ULL+w;return z;
}
bool permit(G const&g,int n){
 int all=(1<<n)-1,e=ed(g,n);
 for(int i=0;i<n;i++){
 int ei=e-pc(g[i]); if(n==9&&ei==17&&!allowed.count(sig(g,all^(1<<i))))return false;
 if(n==10)for(int j=0;j<i;j++)if(ei-pc(g[j])+int(g[i]>>j&1)==17&&!allowed.count(sig(g,all^(1<<i)^(1<<j))))return false;
 }
 return true;
}
bool extra''')
    change('return safe(g,n)&&','return safe(g,n)&&(n>10||permit(g,n))&&')
    change('init(17);','init(17);for(int i:V{5,6,13,14,15,18,20,21,26,28,31,32,33,34,35,36,37,38,39})allowed.insert(sig(shells[i-1],255));')
    change('safe(h,9)&&cap(h,9)','extra(h,9)')
print(s)
