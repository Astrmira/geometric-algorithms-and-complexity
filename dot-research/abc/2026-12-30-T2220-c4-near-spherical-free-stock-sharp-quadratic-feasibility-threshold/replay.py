from fractions import Fraction as F
from itertools import combinations
from math import lcm
from sympy import ZZ
from sympy.polys.matrices import DomainMatrix
import json
D=4; E=101; delta=F(1,10**20); N=22
pairs=[(i,j) for i in range(D) for j in range(i,D) if (i,j)!=(D-1,D-1)]
def rows(t):
    ex=[1,5,25]; y=[t**e for e in ex]; dy=[e*t**(e-1) for e in ex]
    H=1+sum(x*x for x in y); dH=2*sum(a*b for a,b in zip(y,dy)); num=[2*a for a in y]+[H-2]; dnum=[2*a for a in dy]+[dH]
    u=[x/H for x in num]; du=[(a*H-b*dH)/(H*H) for a,b in zip(dnum,num)]
    r=1+delta*t**E; dr=delta*E*t**(E-1)
    p=[r*x for x in u]; dp=[dr*x+r*z for x,z in zip(u,du)]
    assert sum(x*x for x in p)==r*r
    assert sum(2*a*b for a,b in zip(p,dp))==2*r*dr
    a=[F(1)]+p+[p[i]*p[j] for i,j in pairs]
    b=[F(0)]+dp+[dp[i]*p[j]+p[i]*dp[j] for i,j in pairs]
    return a,b,r*r-1,2*r*dr
stocks=[rows(F(i,64)) for i in range(1,N+1)]
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def solve(selected):
    A=[]; B=[]
    for i in selected:
        a,b,g,dg=stocks[i]
        for row, rhs in ((a,-g),(b,-dg)):
            den=lcm(*(x.denominator for x in row+[rhs])); A.append([int(x*den) for x in row]); B.append([int(rhs*den)])
    M=DomainMatrix.from_list(A,ZZ); bb=DomainMatrix.from_list(B,ZZ); zz,dd=M.solve_den(bb); coeff=[F(int(x[0]),int(dd)) for x in zz.to_Matrix().tolist()]
    assert all(dot(a,coeff)==b[0] for a,b in zip(A,B))
    residual=[dot(a,coeff)+g for a,_,g,_ in stocks]; assert all(residual[i]==0 and dot(stocks[i][1],coeff)+stocks[i][3]==0 for i in selected)
    outsiders=[i for i in range(N) if i not in selected]; assert all(residual[i]>0 for i in outsiders)
    shift=min(residual[i] for i in outsiders)/2; final=[v-shift for v in residual]; assert all((v<0)==(i in selected) and v!=0 for i,v in enumerate(final))
    Q=[[F(0) for _ in range(D)] for _ in range(D)]
    for val,(i,j) in zip(coeff[1+D:],pairs):
        if i==j:Q[i][j]=val
        else:Q[i][j]=Q[j][i]=val/2
    norm=max(sum(abs(x) for x in row) for row in Q); assert norm<F(1,100)
    return {'target':selected,'strict_signs':N,'double_zero_checks':2*len(selected),'max_Q_delta_rowsum_less_than_1_over_100':True,'max_coeff_bits':max(max(abs(x.numerator).bit_length(), x.denominator.bit_length()) for x in coeff)}
sets=[list(range(7)),list(range(15,22)),[0,3,6,9,12,15,21],[1,4,7,10,13,16,19],list(range(6,13)),[0,2,4,6,8,10,12],[9,10,11,12,19,20,21],[0,1,9,10,11,20,21]]
for target in sets: print(json.dumps(solve(target)),flush=True)
