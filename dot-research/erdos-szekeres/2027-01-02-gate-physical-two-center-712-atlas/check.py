from fractions import Fraction as F
from itertools import combinations
import sys

from geometry import types,cr,cross
T={(m,b):h for m,b,h in types()}
P=list(combinations(range(6),2))
TAB={tuple(cr(h[i],h[j])for i,j in P):t for t,h in T.items()}
assert len(TAB)==26
H0=[(10000,0),(5000,8660),(-5000,8660),(-10000,0),(-5000,-8660),(5000,-8660)]
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def det(a,b,p):return cross(sub(b,a),sub(p,a))
def intersect(a,b,c,d):
 v=sub(b,a);w=sub(d,c);t=F(cross(sub(c,a),w),cross(v,w));return tuple(a[i]+t*v[i]for i in range(2))
def atlas(H,save=False):
 L=sub(H[0],H[3]);X=lambda p:cross(p,L);Y=lambda p:p[0]*L[0]+p[1]*L[1]
 H=[(F(X(p)),F(Y(p)))for p in H]
 assert all(det(H[i],H[(i+1)%6],H[j])>0 for i in range(6)for j in range(6)if j not in(i,(i+1)%6))
 V=set(H)
 for i,j,k,l in combinations(range(6),4):V.add(intersect(H[i],H[k],H[j],H[l]))
 V=sorted(V)
 M=sorted({F(b[1]-a[1],b[0]-a[0])for a,b in combinations(V,2)if a[0]!=b[0]})
 MS=[M[0]-1]+[(a+b)/2 for a,b in zip(M,M[1:])]+[M[-1]+1]
 A={};types_seen=set();checked=0
 for m in MS:
  W=sorted({y-m*x for x,y in V})
  for b0,b1 in zip(W,W[1:]):
   b=(b0+b1)/2;Q=[y-m*x-b for x,y in H]
   if Q[0]<=0 or Q[3]>=0:continue
   S=tuple(i for i,z in enumerate(Q)if z<0)
   if len(S)not in(2,3,4):continue
   assert S==tuple(range(S[0],S[-1]+1))
   Z=[]
   for i,j in P:
    if Q[i]*Q[j]<0:
     z=H[i][0]+(H[j][0]-H[i][0])*Q[i]/(Q[i]-Q[j]);Z.append(z)
   Z.sort();assert len(Z)==len(set(Z));C=[]
   for x,y in zip(Z,Z[1:]):
    p=((x+y)/2,m*(x+y)/2+b)
    assert all(det(H[i],H[(i+1)%6],p)>0 for i in range(6))
    t=TAB[tuple(1 if det(H[i],H[j],p)>0 else -1 for i,j in P)]
    # actual generic line does not pass through a cell vertex, sample not on chord
    assert all(det(H[i],H[j],p)for i,j in P)
    C.append((t,p,x,y));types_seen.add(t)
   checked+=1
   for i,(t,p,a0,b0)in enumerate(C):
    for j in range(i,len(C)):
     u,q,a1,b1=C[j]
     if i==j:
      x0=(2*a0+b0)/3;x1=(a0+2*b0)/3;p0=(x0,m*x0+b);q0=(x1,m*x1+b)
     else:p0,q0=p,q
     key=(t,u,S)
     if key not in A:A[key]=(p0,q0)if save else None
 return A,types_seen,checked,V
import json,hashlib
from pathlib import Path
from math import lcm
from geometry import orient,verify
from necessary import pair_joint_table,TM,MASKS
P0=Path(__file__).resolve().parent
def clips(H):
 # exact positive-area cell census independent of dual sweep
 def clip(V,a,b,s):
  L=[]
  for p,q in zip(V,V[1:]+V[:1]):
   x,y=s*det(a,b,p),s*det(a,b,q)
   if x>=0:L.append(p)
   if x*y<0:
    t=x/(x-y);L.append(tuple(p[i]+t*(q[i]-p[i])for i in range(2)))
  return L
 O={}
 for t,h in T.items():
  V=[tuple(F(x)for x in p)for p in H]
  for i,j in P:V=clip(V,H[i],H[j],cr(h[i],h[j]))
  area=sum(cross(p,q)for p,q in zip(V,V[1:]+V[:1]))if V else 0
  if area>0:
   z=tuple(sum(q[i]for q in V)/len(V)for i in range(2));assert all(det(H[i],H[j],z)*cr(h[i],h[j])>0 for i,j in P);O[t]=z
 return O
def actual(H,key,p,q):
 L=sub(H[0],H[3]);W=[(F(cross(x,L)),F(x[0]*L[0]+x[1]*L[1]))for x in H]+[p,q]
 den=lcm(*(v.denominator for a in W for v in a));X=[tuple(int(den*v)for v in a)for a in W]
 t,u,S=key
 assert all(det(*z) for z in combinations(X,3))
 assert all(det(X[i],X[(i+1)%6],X[j])>0 for i in range(6)for j in range(8)if j not in(i,(i+1)%6))
 for i,j in P:
  assert orient(X[i],X[j],X[6])==cr(T[t][i],T[t][j])
  assert orient(X[i],X[j],X[7])==cr(T[u][i],T[u][j])
 assert tuple(i for i in range(6)if det(X[6],X[7],X[i])<0)==S
 assert all(det(X[i],X[j],X[6])!=0 and det(X[i],X[j],X[7])!=0 for i,j in P)
 return [[hex(v)for v in x]for x in X]
def main():
 Ts=list(types());G=pair_joint_table()
 Want={(Ts[t][:2],Ts[u][:2],tuple(range(MASKS[z][0]+1,MASKS[z][1]+1)))for t,u,z in G};assert len(Want)==712
 Hs=[H0.copy(),H0.copy()]
 Hs[0][0]=(10000,200);Hs[1][0]=(10000,-200)
 H=[(0,100),(100,0),(9900,0),(9900,100),(100,9900),(0,9900)];Hs += [H,H[1:]+H[:1],H0]
 Union={};R=[];Asets=[]
 # Exact central exclusive sign pattern differences.
 a,b=T[2,12],T[3,25]
 diff=[(i,j,cr(a[i],a[j]),cr(b[i],b[j]))for i,j in P if cr(a[i],a[j])!=cr(b[i],b[j])]
 assert diff==[(0,3,1,-1),(1,4,-1,1),(2,5,1,-1)]
 for idx,H in enumerate(Hs):
  A,U,N,V=atlas(H,True);O=clips(H);assert U==set(O)
  expected=24 if idx==4 else 25
  assert len(O)==expected and set(T)-set(O)<={(2,12),(3,25)}
  assert set(A)<=Want
  for k,(p,q)in A.items():
   if k not in Union:Union[k]={'source_H':idx,'key':k,'integer_coordinates_hex':actual(H,k,p,q)}
  Asets.append(set(A));R.append({'H':H,'type_count':len(O),'missing_types':sorted(set(T)-set(O)),'pair_count':len(A),'line_samples':N,'arrangement_vertex_count':len(V),'pairs':sorted(A)})
  print('H',idx,'types',len(O),'pairs',len(A),'new union',len(Union),flush=True)
 assert [len(x)for x in Asets]==[651,651,649,649,598]
 assert len(Asets[0]|Asets[1])==704 and len(Asets[0]&Asets[1])==598
 assert len(set(Union))==712 and set(Union)==Want and len(Asets[4]-(Asets[0]&Asets[1]))==0
 O={'central_exclusive_sign_diffs':diff,'fixed_hexagons':R,'physically_verified_pair_types':len(Union),'full_necessary_table_count':len(Want),'witnesses':[Union[k]for k in sorted(Union)]}
 return O
if __name__=='__main__':
 if '--make'not in sys.argv:
  for f,v in json.loads((P0/'manifest.json').read_text())['files'].items():
   b=(P0/f).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
 R=main()
 if '--make'in sys.argv:(P0/'result.json').write_text(json.dumps(R,indent=2)+'\n')
 else:assert json.loads(json.dumps(R))==json.loads((P0/'result.json').read_text())
 print('MATCH exact 712 genuine 8-point pair-type witnesses across four real convex hexagons; exhaustive fixed-H dual sweeps and cell census',flush=True)
