from itertools import combinations
from math import gcd
from functools import reduce
import json

P=[(7,2),(-3,-9),(4,0),(8,-1),(-10,0)]
Z=[32,54,86,28,12]
checks=0

def ck(x):
    global checks
    assert x
    checks += 1

def area(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def circ(p,I,positive):
    r=[0]*len(p)
    for j,i in enumerate(I):
        r[i]=(-1)**j*area(*(p[h] for h in I if h!=i))
    g=reduce(gcd,map(abs,r)); r=[x//g for x in r]
    if r[positive]<0: r=[-x for x in r]
    return r
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def verify(p,z):
    ck(all(area(*(p[i] for i in I))!=0 for I in combinations(range(5),3)))
    ck(all(dot(circ(p,I,I[0]),z)!=0 for I in combinations(range(5),4)))
    R=[circ(p,(0,1,2,3),2),circ(p,(0,1,2,4),0),circ(p,(0,1,3,4),0)]
    a,b,c=R
    ck([x>0 for x in a]==[False,False,True,True,False])
    ck([x<0 for x in a]==[True,True,False,False,False])
    ck([x>0 for x in b]==[True,True,False,False,True])
    ck([x<0 for x in b]==[False,False,True,False,False])
    ck([x>0 for x in c]==[True,True,False,False,False])
    ck([x<0 for x in c]==[False,False,False,True,True])
    val=[dot(r,z) for r in R]
    ck(val[0]>0 and val[1]<0 and val[2]>0)
    co=[b[2]*c[3],-a[2]*c[3],-a[3]*b[2]]
    ck(min(co)>0)
    ck(all(sum(co[j]*R[j][i] for j in range(3))==0 for i in range(5)))
    g=reduce(gcd,co); co=[x//g for x in co]
    return R,val,co
R,V,C=verify(P,Z)
ck(R==[[-43,-11,41,13,0],[126,28,-167,0,13],[155,53,0,-167,-41]])
ck(V==[1920,-8662,2654])
ck(C==[167,41,13])
# Independent exact rational perturbations, scaled by 1000. All 30 coordinate
# perturbations and 128 deterministic simultaneous perturbations.
bank=0
for j in range(15):
    for s in (-1,1):
        p=[[1000*x,1000*y] for x,y in P]; z=[1000*x for x in Z]
        if j<10: p[j//2][j%2]+=s
        else: z[j-10]+=s
        verify(p,z); bank+=1
for k in range(128):
    u=[((k+13)*(i+5)*(i+7)+k*k+3*i*i)%13-6 for i in range(15)]
    p=[[1000*x+u[2*i],1000*y+u[2*i+1]] for i,(x,y) in enumerate(P)]
    z=[1000*x+u[10+i] for i,x in enumerate(Z)]
    verify(p,z); bank+=1
print(json.dumps({'assertions':checks,'rows':R,'height_evaluations':V,'positive_dependence':C,'perturbations':bank},sort_keys=True))
