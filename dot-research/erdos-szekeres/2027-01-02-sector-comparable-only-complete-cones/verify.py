from itertools import combinations,product,combinations_with_replacement
import json,random
def sub(A,B):return all(a<=b for a,b in zip(A,B))
def lattice(a,b):return [tuple(reversed(x)) for x in combinations_with_replacement(range(b+1),a)]
def checkmap(L,f,up):
 # Nonidentity maps have equality on a comparable pair by monotone iteration.
 for T in L:
  X=T
  if f[X]==X:continue
  while f[X]!=f[f[X]]:X=f[X]
  assert X!=f[X] and (sub(X,f[X]) if up else sub(f[X],X))
  return True
 return False
def o(P,i,j,k):return (P[j][0]-P[i][0])*(P[k][1]-P[j][1])-(P[j][1]-P[i][1])*(P[k][0]-P[j][0])
def ranks(P,L,a):
 U={};C={};Ui={};Ci={}
 for i in reversed(L):
  for j in L:
   if i>=j or P[i][1]>=P[j][1]:continue
   U[i,j]=1+max([0]+[U[j,k] for k in L if (j,k) in U and o(P,i,j,k)>0])
   C[i,j]=1+max([0]+[C[j,k] for k in L if (j,k) in C and o(P,i,j,k)<0])
 for j in L:
  for i in L:
   if i>=j or P[i][1]>=P[j][1]:continue
   Ui[i,j]=1+max([0]+[Ui[k,i] for k in L if (k,i) in Ui and o(P,k,i,j)>0])
   Ci[i,j]=1+max([0]+[Ci[k,i] for k in L if (k,i) in Ci and o(P,k,i,j)<0])
 O={i:tuple(max([0]+[C[i,j] for j in L if (i,j) in U and U[i,j]>=u]) for u in range(1,a+1)) for i in L}
 I={j:tuple(max([0]+[Ci[i,j] for i in L if (i,j) in Ui and Ui[i,j]>=u]) for u in range(1,a+1)) for j in L}
 return O,I
def main():
 st={};st["finite_maps"]=0;st["strict_maps"]=0
 for a,b in [(1,1),(1,2),(1,3),(2,1),(2,2),(2,3),(3,2)]:
  L=lattice(a,b)
  for up in [False,True]:
   opts=[[Y for Y in L if (sub(X,Y) if up else sub(Y,X))] for X in L]
   for vals in product(*opts):
    f=dict(zip(L,vals))
    strict=checkmap(L,f,up)
    assert strict==any(f[X]!=X for X in L)
    st["finite_maps"]+=1;st["strict_maps"]+=strict
 P=[(0,-6),(1,0),(2,15),(3,10),(4,20),(5,25)]
 assert all(o(P,*z) for z in combinations(range(6),3))
 O,I=ranks(P,list(range(6)),2)
 assert set(O.values())==set(lattice(2,2))
 assert I=={i:tuple(2-x for x in reversed(O[i])) for i in range(6)}
 neg=[]
 for i,j in combinations(range(6),2):
  if P[i][1]>P[j][1]:neg.append((i,j));assert not (sub(O[i],O[j]) or sub(O[j],O[i]))
  elif sub(O[i],O[j]):raise AssertionError("reverse comparable B")
 st["actual_C_pairs"]=neg;st["actual_downsets"]=st["actual_upsets"]=0
 for bits in product([0,1],repeat=6):
  L=[i for i,v in enumerate(bits) if v]
  if not L:continue
  D=all(j in L for i in L for j in O if sub(O[j],O[i]))
  U=all(j in L for i in L for j in O if sub(O[i],O[j]))
  OO,II=ranks(P,L,2)
  if D:assert OO=={i:O[i] for i in L};st["actual_downsets"]+=1
  if U:assert II=={i:I[i] for i in L};st["actual_upsets"]+=1
 st["actual_stock"]=P;st["outgoing"]=list(O.values());st["incoming"]=list(I.values())
 print(json.dumps(st,sort_keys=True))
if __name__=="__main__":main()
