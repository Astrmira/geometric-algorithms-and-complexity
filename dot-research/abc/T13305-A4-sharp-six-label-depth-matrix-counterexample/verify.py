"""Exact physical six-label obstruction. No OM oracle needed."""
from itertools import combinations
import json
P=[[131,139,84],[-3,-4,-1],[-4,-5,-3],[-32,0,0],[0,-32,0],[0,0,0]]
w=[2,1,1,2,2,1]
W={"5":[11,0,-2,16],"6":[0,0,-1,2],"9":[-139,1507,-2224,2224],"12":[-1,1,-1,1],"14":[-1,0,-3,3],"17":[7,-5,-1,1],"18":[163,-151,-115,3],"20":[12,-1,-16,32],"24":[-5,-5,-137,23],"33":[1,44,16,64],"35":[2,16,63,8],"36":[4,61,64,128],"38":[4,1,16,16],"40":[-8,22,3,24],"52":[2,0,1,4]}
W={int(k):v for k,v in W.items()}
checks=0
def ck(x):
    global checks
    assert x
    checks+=1
def area(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
T=set()
for I in combinations(range(6),3):
    a,b,c=(P[i] for i in I); D=area(a,b,c); ck(D!=0); B=0
    for j in range(6):
        if j in I: continue
        p=P[j]
        v=a[2]*area(p,b,c)+b[2]*area(a,p,c)+c[2]*area(a,b,p)-p[2]*D
        ck(v!=0)
        if v*D>0: B|=1<<j
    for z in range(8):
        T.add(B|sum(1<<j for i,j in enumerate(I) if z>>i&1))
expected=[0,1,4,5,6,8,9,12,14,16,17,18,19,20,21,22,23,24,28,30,32,33,35,36,37,38,39,40,41,43,44,45,46,47,49,51,52,53,54,55,62,63]
ck(sorted(T)==expected)
for m,(a,b,c,d) in W.items():
    val=[a*x+b*y+c-d*z for x,y,z in P]
    ck(d>0 and all(val))
    ck(sum(1<<i for i,v in enumerate(val) if v>0)==m)
D=[]; G=[]
def cost(m):
    return sum(x for i,x in enumerate(w) if m>>i&1)
for i,j in combinations(range(6),2):
    e=(1<<i)|(1<<j)
    D.append(min(cost(m) for m in T if m&e==e))
    if e in T: G.append([i,j])
ck(len(G)==11)
ck(D==[4,3,4,4,3,2,4,3,3,3,3,2,4,3,4])
visible=[i for i in range(6) if (1<<i) in T]
ck(visible==[0,2,3,4,5])
print(json.dumps(dict(assertions=checks,traces=sorted(T),visible=visible,D2=G,depths=D,witnesses=len(W)),sort_keys=True))
