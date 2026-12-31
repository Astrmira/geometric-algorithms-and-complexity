import json,hashlib
from itertools import combinations as C
from pathlib import Path
raw=Path('classes.json').read_bytes();assert hashlib.sha256(raw).hexdigest()=='cdbdc1e1913b45b8e959c2e079686873a5b61ed93e67b8acf395bee54c8813d8';bank=json.loads(raw)
def bits(f):return tuple(i for i in range(16)if f>>i&1)
for ci,virt in [(11,((0,1),(0,3),(3,7))),(18,((0,1),(0,3),(3,6)))]:
 F=[bits(f)for f in bank[ci][0]];H={tuple(x for x in f if not(x in F[i-1]and x in F[(i+1)%9]))for i,f in enumerate(F)};T=set(t for f in F for t in C(f,3));E=set(e for f in F for e in C(f,2));bad={tuple(x for x in F[i]if x in F[(i+1)%9])for i in range(9)}
 exc=0
 for e in virt:
  L=[tuple(x for x in f if x not in e)for f in F if set(e)<=set(f)];D={v:sum(v in l for l in L)for l in L for v in l};assert set(D.values())=={2} and len(D)==len(L) and e not in H;exc+=len(L)-3
 assert {t for t in T if sum(set(e)<=set(t)for e in virt)%2}==bad
 b={e:int((e not in H)^(e in virt))for e in E};c={0:0}
 while len(c)<len(set(x for f in F for x in f)):
  for u,v in E:
   if u in c:c[v]=c[u]^b[u,v]
   elif v in c:c[u]=c[v]^b[u,v]
 assert all(c[u]^c[v]==b[u,v]for u,v in E)
 assert all(c[u]==0 and c[v]==0 for u,v in virt)
 sizes=[sum(c[v]==0 for v in q)for q in F];assert sizes.count(3)==4 and sizes.count(2)==5 and exc==4
 print('VIRTUAL_CONTRADICTION',ci,sizes,exc,12-exc)
