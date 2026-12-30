import itertools, json
import sympy as S
from functools import lru_cache
t=S.symbols('t')
def bank(C,offset):
 P=[S.Poly(sum(v*t**k for k,v in enumerate(c))+o,t,domain=S.QQ) for c,o in zip(C,offset)]
 roots=[]
 for i,j in itertools.combinations(range(len(P)),2):
  q=P[i]-P[j]
  if q.is_zero or S.gcd(q,q.diff()).degree()!=0:return None
  for I,m in q.intervals(eps=S.Rational(1,10**30)):
   if m!=1:return None
   roots.append((I[0],I[1],i,j))
 roots.sort()
 if not roots or any(a[1]>=b[0] for a,b in zip(roots,roots[1:])):return None
 X=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
 orders=[tuple(i for v,i in sorted((p.eval(x),i) for i,p in enumerate(P))) for x in X]
 @lru_cache(None)
 def word(mask):
  w=[];sw=[]
  for j,O in enumerate(orders):
   i=next(i for i in O if mask>>i&1)
   if not w or i!=w[-1]:
    if w:sw.append(j-1)
    w.append(i)
  return tuple(w),tuple(sw)
 return roots,word
def stock(d):
 C=d["coeff"];n=len(C);mask=(1<<n)-1
 old=bank(C,[0]*n);assert old
 R,W=old;w,bounds=W(mask)
 assert ''.join(chr(65+x) for x in w)==d["w"]
 elig=[i for i in range(1,len(w)-1) if all(w.index(w[j])<j<len(w)-1-w[::-1].index(w[j]) for j in (i-1,i,i+1))]
 chosen=[]
 for i in elig:
  if not chosen or i>chosen[-1]+1:chosen.append(i)
 for k in range(40):
  eps=S.Rational(1,2**k)
  new=bank(C,[eps*(n-1-j) for j in range(n)])
  if not new:continue
  Q,V=new;v,cuts=V(mask)
  if v!=w:continue
  valid=True; spans=[]
  for i in chosen:
   a,b=R[bounds[i-1]],R[bounds[i]];c,d=Q[cuts[i-1]],Q[cuts[i]]
   if not a[1]<c[0]<c[1]<b[0]<b[1]<d[0] or spans and spans[-1][1]>=a[0]:
    valid=False;break
   spans.append(d)
  if valid:break
 else:raise AssertionError("no forward family")
 marks=[(w[i],w[i-1],w[i+1],bounds[i-1],bounds[i],cuts[i-1],cuts[i]) for i in chosen]
 total=best=checks=0;covered=0
 for roles in itertools.product(range(3),repeat=n):
  kept=[z for z in marks if roles[z[0]]==0 and roles[z[1]]==1 and roles[z[2]]==2]
  m=len(kept);total+=m;best=max(best,m)
  if not m:continue
  covered+=1
  # Actual selected role masks, not all colored labels.
  O=sum(1<<j for j in set(z[0] for z in kept))
  L=sum(1<<j for j in set(z[1] for z in kept))
  H=sum(1<<j for j in set(z[2] for z in kept))
  oldw,oldsw=W(O|H);neww,newsw=V(O|L)
  full=O|L|H;ow,os=W(full);nw,ns=V(full)
  for i,j,k,a,b,c,d in kept:
   A=oldsw.index(b);B=newsw.index(c)
   assert oldw[A:A+2]==(i,k) and neww[B:B+2]==(j,i)
   # Retained-donor pattern: all four endpoint labels present in full bank.
   A=os.index(a);B=ns.index(c)
   assert os[A+1]==b and ns[B+1]==d and ow[A+1]==nw[B+1]==i
   checks+=8
  OH=[sum(bool((1<<j)&X) for j in oldw) for X in (O,H)]
  OL=[sum(bool((1<<j)&X) for j in neww) for X in (O,L)]
  assert all(x>=m for x in OH+OL)
  assert OH[0]<=len(W(O)[0])+2*H.bit_count()
  assert OH[1]<=len(W(H)[0])+2*O.bit_count()
  assert OL[0]<=len(V(O)[0])+2*L.bit_count()
  assert OL[1]<=len(V(L)[0])+2*O.bit_count()
  checks+=8
 assert total==len(marks)*3**(n-3) and 27*best>=len(marks)
 return dict(labels=n,full_old_runs=len(w),selected_forward_marks=len(marks),lambda_value=str(eps),colorings=3**n,
             nonempty_colorings=covered,retained_mark_total=total,best_retained=best,exact_checks=checks)
if __name__=="__main__":
 import sys
 data=json.load(open(sys.argv[1])) if len(sys.argv)>1 else []
 for d in data:print(json.dumps(stock(d),sort_keys=True),flush=True)
