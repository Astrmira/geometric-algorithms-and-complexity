from fractions import Fraction as F
from itertools import combinations
import json,sys
R=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in R['P']];assert len(P)==135
W=json.load(open('SECTORS.json'))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def det(x):
 (a,b,c),(d,e,f),(g,h,i)=x;return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
anchors=(0,26,108,134);E=[sub(P[i],P[anchors[0]])for i in anchors[1:]];V=det(E);assert V
O4=tuple(sum(P[i][j]for i in anchors)for j in range(3));X=[tuple(4*x-o for x,o in zip(p,O4))for p in P]
A=[]
for p in P:
 x=sub(p,P[anchors[0]]);q=[F(det(E[:j]+[x]+E[j+1:]),V)for j in range(3)];c=[1-sum(q)]+q
 assert all(sum(a*P[i][j]for a,i in zip(c,anchors))==p[j]for j in range(3))
 A.append(tuple(c[j]-c[3]for j in range(3)))
chosen=(0,26,53,55,56,57,58,59,62,64,71,73,79,80,82,83,105,107,108,109,134)
def vertex(U):
 M=[A[i]for i in U];d=det(M)
 if not d:return None
 return tuple(det([tuple(-1 if j==k else a for j,a in enumerate(r))for r in M])/d for k in range(3))
vs=sorted({b for T in combinations(chosen,3)if (b:=vertex(T))is not None and all(1+dot(A[i],b)>=0 for i in chosen)})
assert len(vs)==36 and all(1+dot(a,b)>=0 for a in A for b in vs)
for w in W:
 p=w['pole'];T=set(w['target']);c=list(map(F,w['reference_center']))
 S=[d2(q,c)for q in P];assert max(S[j]for j in T)<min(S[j]for j in range(len(P))if j not in T)
 i,j,k=w['exterior_convex'];assert i in T and j not in T and k not in T
 x=sub(P[i],P[j]);y=sub(P[k],P[j]);h=next(h for h,v in enumerate(y)if v)
 t=F(x[h],y[h]);assert 0<t<1 and all(a==t*b for a,b in zip(x,y))
 U=w['interior_circuit'];v=[P[i]for i in U];c=[]
 for j in range(5):
  q=v[:j]+v[j+1:]
  c.append((-1)**j*det([sub(b,q[0])for b in q[1:]]))
 if (c[0]>0)!=(U[0]in T):c=[-z for z in c]
 assert all(q and (q>0)==(i in T)for i,q in zip(U,c))and sum(c)==0
 assert all(sum(z*P[i][h]for z,i in zip(c,U))==0 for h in range(3))
 assert p in U and p in T
 Dp=c[U.index(p)]*dot(X[p],X[p]);assert Dp>0
 other=[i for i,z in zip(U,c)if z<0];lim=F(sum(-z*dot(X[i],X[i])for i,z in zip(U,c)if z<0),Dp)
 assert lim<2
 Z=[b for b in vs if 1+dot(A[p],b)==0]
 assert len(Z)>=3
 bary=[sum(x)/len(Z)for x in zip(*Z)]
 d=[1+dot(a,bary)for a in A];assert [i for i,z in enumerate(d)if not z]==[p]
 cap=min(d[i]/(1+d[i])for i in other)
 m=next(k for k in range(1,200)if F(1,2**k)<cap)
 print('pole',p,'old strict trace',tuple(sorted(T)),'negative denominators',other,'threshold strictly <2; radial 0<d_p<=2^-'+str(m))
