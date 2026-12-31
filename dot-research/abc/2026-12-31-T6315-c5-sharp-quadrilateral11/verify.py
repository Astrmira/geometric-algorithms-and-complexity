# Certificate-only checker for the sharp ordered quadrilateral cycle threshold.
from pathlib import Path
from fractions import Fraction as F
import itertools,json
from core import catalogue,row,dot,mask
from circuits import verify as circuit_verify
D=Path(__file__).resolve().parent;C=itertools.combinations

def canonical(ms):
 q=list(ms);return min(tuple(z[i:]+z[:i])for z in (q,q[::-1])for i in range(4))
def edges(ms):
 n=4+sum(ms);q=0;E=[]
 for m in ms:E.append(tuple((q+i)%n for i in range(m+2)));q+=m+1
 return E

def contiguous(T,E):
 for A in E:
  I=[i for i,x in enumerate(A)if x in T]
  if I and max(I)-min(I)+1!=len(I):return False
 return True

def crossing(T,U,E):
 # Direct check: one strict opposite pair on each of two rays of one corner.
 for k in range(4):
  O=E[k][0];A=list(E[k-1][-2::-1]);B=list(E[k][1:]);
  for i,j in C(range(len(A)),2):
   for r,s in C(range(len(B)),2):
    R={A[i],B[s]};L={A[j],B[r]}
    if (R<=set(T) and not L&set(T) and L<=set(U) and not R&set(U))or(L<=set(T)and not R&set(T)and R<=set(U)and not L&set(U)):
     return {'vertex':O,'crossing_pairs':[sorted(R),sorted(L)]}
 return None

def verify_certificates():
 S=json.loads((D/'certificates.json').read_text());E0=set()
 for i in range(8):
  for j in range(8-i):
   for k in range(8-i-j):E0.add(canonical((i,j,k,7-i-j-k)))
 assert len(E0)==20 and set(tuple(x['ms'])for x in S)==E0
 records=[];test=0;cross=0
 for x in S:
  ms=x['ms'];E=edges(ms);z=x['certificate'];assert len(set(sum(E,())))==11
  if z['mode']=='no_candidates':
   I=tuple(z['five']);assert len(set(I))==5
   T=[J for J in C(I,3)if contiguous(J,E)];assert not T;test+=10;out={'mode':'no_candidates','five':I}
  else:
   A,B=[tuple(y)for y in z['fives']];L=[J for J in C(A,3)if contiguous(J,E)];R=[J for J in C(B,3)if contiguous(J,E)];test+=20;assert L and R and [list(J)for J in L]==z['triple_lists'][0]and [list(J)for J in R]==z['triple_lists'][1]
   W=[]
   for J,K in itertools.product(L,R):
    r=crossing(J,K,E);assert r;W.append({'triple1':J,'triple2':K,**r});cross+=1
   out={'mode':'incompatible_fives','fives':[A,B],'eligible':[L,R],'cross_certificates':W}
  records.append({'ms':ms,'edges':E,'certificate':out})
 assert test==210 and cross==1
 return {'patterns':len(records),'interval_triple_checks':test,'crossing_conflicts_checked':cross,'records':records}

def counter():
 V=[[F(x)for x in p]for p in [(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)]];ms=(1,2,1,2);P=[]
 for i,m in enumerate(ms):
  for j in range(m+1):
   t=F(j,m+1);P.append([(1-t)*x+t*y for x,y in zip(V[i],V[(i+1)%4])])
 assert len(P)==len(set(map(tuple,P)))==10;T,raychecks,W=catalogue(P);Q=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]];U,circs=circuit_verify(Q,lastplus=False);assert T==set(U)and len(T)==48
 five=[];dist=0
 for J in C(range(10),5):
  L=[I for I in C(J,3)if mask(I)in T];assert L;five.append({'five':list(J),'strict_triple':list(L[0])})
 assert len(five)==252
 # Explicit physical coverage is not dependent on the absence oracle.
 for z in W:
  p=[F(x)for x in z['center']];r2=F(z['radius2']);t=z['triple'];assert r2>0
  for i,q in enumerate(P):assert (r2-dot([a-b for a,b in zip(p,q)],[a-b for a,b in zip(p,q)]))*(1 if t>>i&1 else -1)>0;dist+=1
 return {'ms':ms,'vertices':[[str(x)for x in p]for p in V],'P':[[str(x)for x in p]for p in P],'strict_triples':len(T),'triple_labels':sorted(T),'raw_ray_checks':raychecks,'signed_circuits':circs,'actual_physical_distance_checks':dist,'witnesses':W,'five_cover':five,'safe_fives':0}
if __name__=='__main__':print(json.dumps({'theorem':verify_certificates(),'sharp_counterexample':counter()},indent=2,sort_keys=True))
