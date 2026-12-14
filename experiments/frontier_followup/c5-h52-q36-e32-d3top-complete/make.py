from pathlib import Path
import sys
s=Path(sys.argv[1]).read_text()
pairs=[
(' if(pc(low)>(n==12?3:4))return ~0ULL;', ''' if(pc(low)>3)return ~0ULL;
 if(n==12&&low){
   int five=0;for(int u=m;u;u&=u-1){int j=__builtin_ctz(u);if(pc(g[j]&m)==5)five|=1<<j;}
   for(int u=low;u;u&=u-1)if(pc(g[__builtin_ctz(u)]&five)>4-pc(low))return ~0ULL;
 }'''),
('if(pc(coreLow)!=4)continue;','if(pc(coreLow)!=3)continue;'),
('if(pc(m&coreLow)>=2&&safe','if(pc(m&coreLow)>=1&&safe')]
for a,b in pairs:
 assert s.count(a)==1
 s=s.replace(a,b)
Path(sys.argv[2]).write_text(s)
