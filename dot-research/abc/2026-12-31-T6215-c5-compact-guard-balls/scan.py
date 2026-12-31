from fractions import Fraction as F
from pathlib import Path
import itertools,json,sys,math
from core import facets,dot,mask,row,kernel
from guard import guards,inside,sq
from glue import strict_bank
D=Path(__file__).resolve().parent
C=itertools.combinations
P=[[F(x)for x in p]for p in json.loads((D/'main7.json').read_text())];n=len(P)
def all_cap_triples(P):
 Y=[row([*p,F(1),sq(p)])for p in P]+[[0,0,0,0,1]];S=strict_bank(Y,False);N=(1<<len(P))-1;return {t for t in S|{N^x for x in S} if t.bit_count()==3}
def triple_bank(P):
 n=len(P);Y=[row([*p,F(1),sq(p)])for p in P]+[[0,0,0,0,1]];N=(1<<(n+1))-1;B={}
 for I in C(range(n+1),4):
  w=kernel([Y[i]for i in I]);
  if not any(w):continue
  z=[dot(w,p)for p in Y];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
  for a,b in ((a,b),(b,a)):
   if a>>n or a.bit_count()>3:continue
   Z=[i for i in range(n)if not((a|b)>>i&1)]
   for J in C(Z,3-a.bit_count()):
    t=a|mask(J);B[t]=B.get(t,0)|a|b
 return {t for t,q in B.items()if q==N}
def inversion(c,den):
 Q=[[den*x-c[j]for j,x in enumerate(p)]for p in P]
 if any(not sq(p)for p in Q):return None
 return [[x/sq(p)for x in p]for p in Q]
def run(mode):
 T=all_cap_triples(P);safe={mask(I)for I in C(range(n),5)if all(mask(J)not in T for J in C(I,3))};print('GLOBAL all-cap',len(T),'safe',len(safe),file=sys.stderr)
 A=[];bank=set();count=0;maxguard=0;verts=0;test=0
 for y,z in C(range(n),2):
  J=[i for i in range(n)if i not in (y,z)]
  if mode==0:Q=P
  else:
   a,b={1:(1,1),2:(1,3),3:(3,1)}[mode];Q=inversion([a*P[y][i]+b*P[z][i]for i in range(3)],a+b)
   if Q is None:continue
  HF=facets(Q,J);H=[i for i in J if any(dot(a,Q[i])==b for *a,b in HF)];I=[i for i in J if i not in H];G=[]
  for i in I:
   U,s=guards([Q[i]],[Q[j]for j in H]);assert U;verts+=len(U);test+=s['tests']
   if not inside(Q[y],U) and not inside(Q[z],U):G.append(i)
  O={'pair':[y,z],'hull':H,'inner':I,'guarded':G,'safe_fives':[]};maxguard=max(maxguard,len(G))
  if len(G)>=3:
   K=triple_bank([Q[i]for i in J]);count+=1
   for A0 in C(G,3):
    if mask(J.index(i)for i in A0)not in K:
     t=mask((*A0,y,z));assert t in safe,(mode,y,z,A0);bank.add(t);O['safe_fives'].append(t)
  A.append(O)
  if len(A)%20==0:print('mode',mode,'pairs',len(A),'guardmax',maxguard,'safe',len(bank),file=sys.stderr,flush=True)
 O={'mode':mode,'pairs':len(A),'max_guarded':maxguard,'guard_vertices':verts,'guard_vertex_tests':test,'checked_core_triple_banks':count,'all_cap_triples':len(T),'all_cap_safe_fives':sorted(safe),'found_safe_fives':sorted(bank),'records':A}
 print(json.dumps(O,indent=2,sort_keys=True));print('FINAL',mode,len(A),maxguard,count,len(bank),verts,test,file=sys.stderr)
if __name__=='__main__':run(int(sys.argv[1]))
