import itertools as it,collections as co
C=[]
for I in it.combinations(range(4),2):
 for s in it.product((-1,1),repeat=2):C.append(tuple(s[I.index(i)] if i in I else 0 for i in range(4)))
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
T=[I for I in it.combinations(range(24),3) if all(dot(C[i],C[j])==1 for i,j in it.combinations(I,2))]
print('triangles',len(T))
bad=[];M=[]
for I in T:
 p=tuple(sum(C[i][j] for i in I) for j in range(4))
 b=[j for j in range(24) if dot(C[j],p)>=4 and j not in I]
 if b:bad.append((I,b))
 M.append(p)
print('extra',len(bad),bad[:3],'site distinct',len(set(M)))
# center adjacency color by coordinate support pairing, three perfect matching classes (pairs ab and complement cd).
P=[{(0,1),(2,3)},{(0,2),(1,3)},{(0,3),(1,2)}]
color=[next(k for k,s in enumerate(P) if tuple(i for i,x in enumerate(c) if x) in s) for c in C]
print('colors',co.Counter(color),all(len(set(color[i] for i in I))==3 for I in T))
# 24 octahedral facets: ± coordinate max1 hyperplanes (eight), plus sign dot=2 (sixteen)
F=[]
for d in range(4):
 for q in (-1,1):F.append(tuple(i for i,c in enumerate(C) if c[d]==q))
for s in it.product((-1,1),repeat=4):F.append(tuple(i for i,c in enumerate(C) if dot(s,c)==2))
print('facets',len(F),co.Counter(map(len,F)),co.Counter(sum(set(I)<=set(f) for f in F) for I in T))

import sys,json
d=json.loads(sys.stdin.read());TR=d['direction']['site_triangles'];DY=d['direction']['site_derivative_integer_rows'];pts=[M[t] for t in TR]
FF=d['hull']['all_facets'];Css=list(map(set,d['hull']['chosen']));C1={tuple(f) for f in d['hull']['chosen']}
S5=set()
for f in FF:
 if tuple(f) in C1:continue
 finite=[i for i in f if i<60]
 for I in it.combinations(finite,5):
  if not any(set(I)<=f for f in Css):S5.add(I)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(A):
 if not A:return 1
 return sum((-1)**j*A[0][j]*det([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)))
un=[];wit=[]
for I in sorted(S5):
 v=[sub(pts[j],pts[I[0]]) for j in I[1:]];dv=[sub(DY[j],DY[I[0]]) for j in I[1:]]
 assert det(v)==0
 z=sum(det(v[:i]+[dv[i]]+v[i+1:]) for i in range(4))
 if z:wit.append((I,z))
 else:un.append(I)
print(json.dumps({"unselected_support_five_count":len(S5),"common_direction_breakable":len(wit),"unbroken":un,"min_abs_deriv":min(abs(v) for I,v in wit),"witness":wit},sort_keys=True))
