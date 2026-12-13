from fractions import Fraction as F
from itertools import combinations
P=[(-6,27),(-35,-27),(-12,34),(-57,-4),(0,-21),(7,-6),(11,-44),(-56,11)]
V=range(8); norm=lambda q:sum(x*x for x in q)
D=[[F(norm(tuple(x-y for x,y in zip(P[i],P[j]))),(3600-norm(P[i]))*(3600-norm(P[j]))) for j in V] for i in V]
e=lambda i,j:tuple(sorted((i,j)))
U=set(combinations(V,2)); M={e(i,j) for i in V for j in V if j!=i and D[i][j]==min(D[i][h] for h in V if h!=i)}
assert M=={(0,2),(1,3),(1,4),(3,7),(4,5),(4,6)}
def ok(i,A): return all(t==i or any(D[u][t]<D[i][t] for u in A) for t in V)
base={i:{j for j in V if j!=i and e(i,j) in M} for i in V}
C={}
for i in V:
 L=sorted(set(V)-{i}-base[i]); C[i]=[A for k in range(len(L)+1) for A in combinations(L,k) if ok(i,base[i]|set(A))]
r=[len(C[i][0]) for i in V]; Q=[{j for A in C[i] if len(A)==r[i] for j in A} for i in V]
assert r==[2,0,0,0,0,1,0,1] and Q[0]=={3,4,5,7} and Q[5]=={0,2} and Q[7]=={0,1,2,4,5,6}
assert all(not(r[i]==r[j]==1 and j in Q[i] and i in Q[j]) for i,j in U)
assert len(M|{e(i,j) for i in V for j in C[i][0]})==10
A=min(C[0],key=lambda a:(2*len(a)-sum(j%2 and 0 in Q[j] for j in a),a)); assert A==(5,7)
def nav(G): return all(ok(i,{j for j in V if j!=i and e(i,j) in G}) for i in V)
assert nav(M|{(0,5),(0,7)}) and not nav(M) and all(not nav(M|{a}) for a in U-M)
assert F(6)/(3+F(9,16))==F(32,19)
assert F(6)/(F(7,2)+F(5,64))==F(384,229)
print('H2 8 points: min-residual 2/1/1, H1 empty, lex completion 10, rewarded oracle 8, exact OPT 8; ratio checks pass')
