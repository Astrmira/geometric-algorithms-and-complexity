from itertools import combinations
from collections import Counter
tests=[([0,1,3],[66531127,132067115,195505655,219148249,220655575,224259897,225767223,261041643]),([0,1,4],[58059735,121105357,200403319,220180441,223195095,230403897,233418551,263448941])]
tests.append(([0,2,4],[66440947,131197942,200772345,200888179,213892728,216776310,228437881,231337846,237862780,242827123,261467101,262524623,263016301,266586862,334746343,339605242,343668334,362663659,366726766,371061756,376782579,382974710,393311207,396215277,411022941,423458681,431971945,432918231,434081373,434855527,444021497,456487901,465031885,467256279,476952279,493451111,505773790,509195223,509836014,513260252]))
def rank(rows):
 B={}
 for a in rows:
  while a:
   p=a.bit_length()
   if p in B:a^=B[p]
   else:B[p]=a;break
 return len(B)
for ext,masks in tests:
 lab=list(range(7))+ext;n=10;E=[(i,j) for i,j in combinations(range(n),2) if min((lab[j]-lab[i])%7,(lab[i]-lab[j])%7)>=2]
 for M in masks:
  edges={e for i,e in enumerate(E) if M>>i&1}
  # all appear connected? compute comp
  unseen=set(range(n));comp=0
  while unseen:
   Q=[unseen.pop()];comp+=1
   for u in Q:
    for a,b in edges:
     if u in (a,b):
      v=a+b-u
      if v in unseen:unseen.remove(v);Q.append(v)
  need=len(edges)-n+comp-1
  fs=[]
  for k in (4,6,8,10):
   for I in combinations(range(n),k):
    EE=[e for e in edges if set(e)<=set(I)]
    if len(EE)!=k or any(sum(v in e for e in EE)!=2 for v in I):continue
    Q=[I[0]]
    for u in Q:
     for a,b in EE:
      if u in (a,b) and a+b-u not in Q:Q.append(a+b-u)
    if len(Q)==k:fs.append((I,sum(1<<E.index(e) for e in EE)))
  cand=[]
  def go(A,sel):
   if len(sel)==need:
    if rank([fs[j][1] for j in sel])==need:cand.append(sel)
    return
   if len(A)+len(sel)<need:return
   for i,j in enumerate(A):
    I=set(fs[j][0]);go([k for k in A[i+1:] if len(I&set(fs[k][0]))<=1 or (len(I&set(fs[k][0]))==2 and tuple(sorted(I&set(fs[k][0]))) in edges)],sel+[j])
  go(list(range(len(fs))),[])
  print('pattern',ext,'mask',M,'edges',len(edges),'need',need,'solutions',len(cand))
  assert len(cand)==1 and len(edges)==19 and need==9
  if cand:
   # force count and pair intersections
   for sel in cand:
    F=[fs[j][0] for j in sel]
    assert all(len(f)==4 for f in F)
    deg=Counter(e for q in F for e in edges if set(e)<=set(q))
    maxedge=max(deg.values())
    def peel(I):
        I=list(I)
        while I:
            cnt=Counter(v for f in I for v in f)
            j=next((j for j,f in enumerate(I) if any(cnt[v]==1 for v in f)),None)
            if j is None:return False
            I.pop(j)
        return True
    rank6=next((I for I in combinations(F,6) if peel(I)),None)
    print('  maxedge incidence',maxedge,'six circuit supports independent',bool(rank6))
    assert maxedge>=3 and rank6
