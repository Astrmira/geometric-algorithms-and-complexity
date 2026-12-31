import json,sys,numpy as np
from scipy.optimize import linprog
from fractions import Fraction as F
from itertools import combinations
B=json.loads(sys.argv[1]); P=[[int(x)*int(B['commonDenominator'])//int(p[-1]) for x in p[:3]]+[int(B['commonDenominator'])] for p in B['P']]; L=[l['e'] for l in B['L']]
def det(M):
    M=[list(map(int,r)) for r in M];n=len(M);out=1;prev=1
    for i in range(n-1):
        j=next((k for k in range(i,n) if M[k][i]),None)
        if j is None:return 0
        if i!=j:M[i],M[j]=M[j],M[i];out=-out
        p=M[i][i]
        for r in range(i+1,n):
            for c in range(i+1,n):M[r][c]=(M[r][c]*p-M[r][i]*M[i][c])//prev
        for r in range(i+1,n):M[r][i]=0
        prev=p
    return out*M[-1][-1]

import sympy as sp
from math import gcd
from functools import reduce
I=[(10,34),(10,37),(26,47),(26,58),(58,10),(58,46),(58,58)]
R=[]
for i,w in I:
    T=L[i];M=[P[v] for v in T];d=det(M);assert d;r=[0]*64;r[w]=abs(d)
    for j,v in enumerate(T):
        N=M.copy();N[j]=P[w];r[v]=-(1 if d>0 else -1)*det(N)
    g=reduce(gcd,r);R.append([x//g for x in r])
N=sp.Matrix(R).T.nullspace();assert len(N)==1
a=list(N[0]);assert all(x>0 for x in a) or all(x<0 for x in a)
s=-1 if a[0]<0 else 1;d=sp.ilcm(*[x.q for x in a]);a=[int(s*x*d) for x in a];g=reduce(gcd,a);a=[x//g for x in a]
assert all(sum(a[t]*R[t][j] for t in range(len(I)))==0 for j in range(64))
print(json.dumps([[I[i],str(a[i])] for i in range(len(I))]))
