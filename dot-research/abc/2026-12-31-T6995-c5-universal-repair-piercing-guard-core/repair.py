"""Exact deletion repair masks and complete supertrace witnesses for absent triples."""
import itertools as I,math,json,collections
from fractions import Fraction as F
from pathlib import Path
from core import det,dot,mask,kernel,catalogue,sub
from circuits import circuits
D=Path(__file__).parent
C=I.combinations
def run():
 O=[];tot=collections.Counter()
 for x in json.load(open(D/'banks.json')):
  P=x['P'];n=len(P);N=(1<<(n+1))-1;B=(1<<n);Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];R=[];B3={};B4={}
  for I0 in C(range(n+1),4):
   w=kernel([Y[i]for i in I0]);assert any(w);z=[dot(w,y)for y in Y];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
   assert (a|b).bit_count()==n-3
   for u,v,sg in ((a,b,1),(b,a,-1)):
    if u&B:continue
    R.append((u,v,[sg*t for t in w]))
    Z=[i for i in range(n)if not(u|v)>>i&1]
    for k,M in ((3,B3),(4,B4)):
     if u.bit_count()>k:continue
     for J in C(Z,k-u.bit_count()):
      t=u|mask(J);M[t]=M.get(t,0)|u|v
  T3={t for t,v in B3.items()if v==N};T4={t for t,v in B4.items()if v==N}
  U,_,_=catalogue([[F(q)for q in p]for p in P]);assert U==T3
  CR=circuits(Y);assert all((a|b).bit_count()==6 for a,b in CR)
  T2=set()
  for I0 in C(range(n),2):
   t=mask(I0)
   if not any(((a&t)==a and not(b&t))or((b&t)==b and not(a&t))for a,b in CR):T2.add(t)
  repairs={};hist=collections.Counter();pr=collections.Counter();stats=collections.Counter()
  for J in C(range(n),3):
   t=mask(J);H=[a|b for a,b in CR if ((a&t)==a and not(b&t))or((b&t)==b and not(a&t))]
   if not H:assert t in T3;continue
   assert t not in T3;r=(B-1)&~t
   for h in H:r&=h
   r2=mask(i for i in range(n)if not t>>i&1 and t|(1<<i)in T4);assert r==r2
   q=r.bit_count();hist[q]+=1;min_sel=min((h&t).bit_count()for h in H);assert min_sel>=2;assert q<=6-min_sel and q<=3
   if all(mask(p)in T2 for p in C(J,2)):assert min_sel>=3 and q<=3
   pr[min_sel,q]+=1;repairs[t]=r;stats['bad_triples']+=1
  H=[mask(J)for J in C(range(n),5)if all(mask(K)not in T3 for K in C(J,3))]
  debt=0;union=0;HF=[];target=set()
  for h in H:
   J=[i for i in range(n)if h>>i&1];T=[mask(K)for K in C(J,3)];r=0
   for t in T:r|=repairs[t];target.add(t)
   miss=(B-1)&~(h|r);debt+=miss.bit_count();union|=miss;HF.append(dict(five=h,repair_outside=r&~h,unrepaired_outside=miss))
  Dcrit=n-union.bit_count()
  # Independent exact restriction of complete true three/four catalogue to each deletion.
  for i in range(n):
   T=T3-{t for t in T3 if t>>i&1};T|={t^(1<<i)for t in T4 if t>>i&1};F5=[mask(J)for J in C([j for j in range(n)if j!=i],5)if all(mask(K)not in T for K in C(J,3))]
   assert set(F5)=={h['five']for h in HF if h['unrepaired_outside']>>i&1}
  # Every nonempty subset of independent repair rows has a literal ordinary supertrace.
  witnesses=[]
  for t in sorted(target):
   Z=[i for i in range(n)if repairs[t]>>i&1]
   for k in range(1,len(Z)+1):
    for S in C(Z,k):
     m=t|mask(S);w=[0]*5;v=0
     for a,b,q in R:
      if a&~m or b&m or (a|b|v)==v:continue
      w=[x+y for x,y in zip(w,q)];v|=a|b
      if v==N:break
     assert v==N and w[-1]<0
     c=[F(p,-2*w[-1])for p in w[:3]];r2=dot(c,c)+F(w[3],-w[-1]);assert r2>0
     assert all((r2-dot(sub(p,c),sub(p,c)))*(1 if m>>i&1 else -1)>0 for i,p in enumerate(P))
     witnesses.append(dict(triple=t,added=mask(S),center=list(map(str,c)),radius2=str(r2)));stats['supertrace_witnesses']+=1;stats['strict_labels']+=n
  print(x['name'],'true3/4',len(T3),len(T4),'holes',len(H),'debt',debt,'critical',Dcrit,'repair hist',sorted(hist.items()),'witnesses',len(witnesses),flush=True)
  O.append(dict(name=x['name'],traces3=sorted(T3),traces4=sorted(T4),pairs=sorted(T2),repair_hist=sorted(hist.items()),circuit_profiles=[[list(k),v]for k,v in sorted(pr.items())],repair_masks={str(t):r for t,r in sorted(repairs.items())},holes=HF,deletion_debt=debt,critical_deletions=Dcrit,stats=dict(stats),witnesses=witnesses));tot.update(stats)
 print('TOTAL',dict(tot),flush=True)
 (D/'replay.json').write_text(json.dumps(dict(controls=O,total=dict(tot)),indent=2,sort_keys=True))
if __name__=='__main__':run()
