"""C5. Run under experiments/frontier_followup/<packet>/, without -O."""
from pathlib import Path
from collections import Counter
from itertools import combinations
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'three_point_balls'))
import sign_obstruction as o
table=o.signs()
used=set()
def verify(label,rows,ispole):
 balance=Counter();signs=set();sites=set()
 for w,Q in rows:
  assert w>0 and len(Q)==4
  U=set.intersection(*map(set,Q))
  V=set.union(*map(set,Q))-U
  assert len(U)==3 and len(V)==4 and ((16 in U)==ispole) and 16 not in V
  rel=o.relation(table,tuple(U),sorted(V))
  a=frozenset(Q[:2]);b=frozenset(Q[2:])
  assert rel[a]!=rel[b] and list(rel.values()).count(rel[a])==1 and len(a)==len(b)==2
  signs.update(m for terms in rel for m in terms)
  sites.update(U|V)
  for j,x in enumerate(Q):balance[x]+=w if j<2 else -w
 assert balance and not any(balance.values())
 assert used.isdisjoint(signs)
 used.update(signs)
 print(label,len(rows),'rows,',len(balance),'factors,',len(signs),'signs, sites',sorted(sites))
verify('note62',[(1,[tuple(sorted((0,7,*(int(d,16) for d in word)))) for word in row.split()])for row in o.CYCLE],False)
for name,k in [('part',3),('np',4)]:
 for i in range(k):
  file=Path(__file__).with_name(name+str(i)+'.cert')
  rows=[]
  for l in file.read_text().splitlines():
   w,*r=l.split()
   rows.append((int(w),[tuple(int(x,16) for x in a)+((16,)if name=='part' else ())for a in r]))
  verify(file.stem,rows,name=='part')
print('distinct signs used:',len(used))
