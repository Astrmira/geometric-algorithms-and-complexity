from itertools import combinations
from collections import Counter
from pathlib import Path
n=16
H=tuple(map(int,next(l for l in Path('../c5-h57-four-packing-generic-obstruction/CHECK.txt').read_text().splitlines() if l.startswith('SURVIVOR ')).split()[1:]))
A=[((1<<n)-1)^(1<<i)^H[i] for i in range(n)]
def bits(q):
 while q:
  u=q&-q;yield u.bit_length()-1;q^=u
def mask(seq):return sum(1<<i for i in seq)
def iscon(q):
 if not q:return True
 vis=0;pop=q&-q
 while pop:
  i=pop&-pop;pop^=i
  if vis&i:continue
  vis|=i;pop|=A[i.bit_length()-1]&q&~vis
 return vis==q
cn=[iscon(i) for i in range(1<<n)]
TS=[mask(s) for s in combinations(range(n),3) if cn[mask(s)]]
tt={t:i for i,t in enumerate(TS)}
Fs=[(s,sum(1<<tt[t] for v in combinations(s,3) if (t:=mask(v)) in tt)) for s in combinations(range(n),5)]
assert all(b for _,b in Fs)
rest=[]; inspected=Counter()
for M in range(1<<n):
 d=M.bit_count()
 if d<5:continue
 deg=[(A[i]&M).bit_count() for i in bits(M)]
 if min(deg)<3 or sum(deg)>6*d-12:continue
 if not all(cn[M^(1<<i)^(1<<j)] for i,j in combinations(bits(M),2)):continue
 inspected[d]+=1
 cover=sum(1<<j for j,T in enumerate(TS) if cn[T&M] and cn[M&~T])
 if all(f&cover for _,f in Fs):rest.append(M)
print("inspected with 3-connectivity and Euler count",dict(inspected))
print("remaining",len(rest),rest[:24])
