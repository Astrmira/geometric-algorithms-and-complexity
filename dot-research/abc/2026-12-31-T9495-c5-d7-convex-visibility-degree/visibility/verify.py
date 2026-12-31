
from itertools import combinations as C
from collections import Counter
import hashlib,json
U=range(7);F={tuple(sorted((i+j)%7 for j in range(4)))for i in U}
inc=Counter(t for f in F for t in C(f,3))
cand=[f for f in C(U,4)if f not in F and not any(inc[t]==2 for t in C(f,3))]
answers=[]
for add in C(cand,7):
 I=inc.copy()
 for f in add:I.update(C(f,3))
 if set(I.values())!={2}:continue
 # Euler link2 sphere of actual full graph
 ok=True
 for v in U:
  fs=[tuple(x for x in f if x!=v)for f in F|set(add)if v in f]
  es=Counter(e for t in fs for e in C(t,2))
  if len(fs)!=8 or len(es)!=12 or set(es.values())!={2}:ok=False;break
  for w in U:
   if w==v:continue
   ll=[tuple(x for x in f if x!=w)for f in fs if w in f]
   deg=Counter(x for e in ll for x in e)
   if set(deg.values())!={2} or not ll:ok=False;break
   S={ll[0][0]}
   while True:
    B=S|{x for e in ll if set(e)&S for x in e}
    if B==S:break
    S=B
   if S!=set(deg):ok=False;break
  if not ok:break
 if ok:answers.append(add)
print("CAND",len(cand),cand,"ANS",len(answers),answers)
for add in answers:
 E=Counter(e for f in F|set(add)for e in C(f,2));print("EDGEDEG",sorted(E.items()))

for A in answers:
 I=Counter(t for f in A for t in C(f,3));G=[[j for j,g in enumerate(A)if len(set(f)&set(g))==3]for f in A]
 assert all(len(x)==2 for x in G);walk=[0,G[0][0]]
 while len(walk)<7:walk.append(next(j for j in G[walk[-1]]if j!=walk[-2]))
 assert len(set(walk))==7 and 0 in G[walk[-1]]
 assert len(I)==21 and sum(v==1 for v in I.values())==14 and all(v in (1,2)for v in I.values())
 assert set(t for t,v in I.items()if v==1)==set(t for t,v in inc.items()if v==1)
 print('OTHER_TORUS',walk,[A[i]for i in walk])
 print('NEW_EDGES',[tuple(sorted(set(A[walk[i]])&set(A[walk[(i+1)%7]])))for i in range(7)])
 for v in U:
  L=[tuple(x for x in f if x!=v)for f in A if v in f];ed=Counter(e for t in L for e in C(t,2));assert len(L)==4 and len(ed)==9 and set(ed.values())<={1,2};assert len(set(x for t in L for x in t))==6
print("PASS_TWO",hashlib.sha256((json.dumps(answers,separators=(',',':'))+'\n').encode()).hexdigest())

assert len(cand)==14 and len(answers)==2
expected=[(4,6,4,1,1),(5,9,7,2,1),(6,12,10,3,1),(7,15,13,4,1),(7,18,16,5,0),(7,20,19,6,0),(7,21,21,7,0)]
for ti,A in enumerate(answers):
 G=[[j for j,g in enumerate(A)if len(set(f)&set(g))==3]for f in A];walk=[0,G[0][0]]
 while len(walk)<7:walk.append(next(j for j in G[walk[-1]]if j!=walk[-2]))
 seq=[A[i]for i in walk];req=[{j for j,f in enumerate(seq)if {i,(i+3)%7}<=set(f)}for i in U]
 assert all(len(r)==(3 if ti==0 else 2)for r in req)
 max_block={}
 for k in range(1,8):
  opts=[]
  for j in range(7):
   ix={(j+d)%7 for d in range(k)};fs=[seq[(j+d)%7] for d in range(k)];vs=set(x for f in fs for x in f);es={e for f in fs for e in C(f,2)};ts=Counter(t for f in fs for t in C(f,3));chi=len(vs)-len(es)+len(ts)-k
   assert (len(vs),len(es),len(ts),k,chi)==expected[k-1]
   if k<=4:assert len(vs)==k+3
   opts.append(sum(r<=ix for r in req))
  max_block[k]=max(opts)
 assert max_block[4]==(2 if ti==0 else 3)
 for i,r in enumerate(req):
  # boundary ridges of F_i containing t_i
  t={i,(i+3)%7};p=set(F0 for F0 in F if F0==tuple(sorted((i+d)%7 for d in range(4))));assert len(p)==1
  Fi=set(next(iter(p)));ends={j for j,g in enumerate(seq)if len(Fi&set(g))==3 and t<=set(g)}
  assert len(ends)==2 and ends<=r
  for k in range(1,5):
   for j in range(7):
    ix={(j+d)%7 for d in range(k)}
    if ends<=ix:assert r<=ix
 print('VISIBLE_INTERVALS',ti,expected,'REQ',req,'MAX4',max_block[4])
