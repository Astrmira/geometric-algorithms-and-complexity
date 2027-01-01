"""Exact five-label dominance template controls."""
from itertools import combinations
import json
P=[[0,0,0],[20,20,-20],[0,80,0],[80,0,0],[5,10,-6]]
singles=[[0,[-2,-2,9,2]],[1,[0,0,-26,2]],[2,[0,2,-120,2]],[3,[2,0,-120,2]],[4,[-2,0,-1,2]]]
pairs=[[[0,1],[-2,-2,3,4]],[[0,2],[-4,0,4,2]],[[0,3],[0,-4,14,2]],[[0,4],[-2,-2,29,2]],[[1,2],[0,2,-56,2]],[[1,3],[2,0,-51,2]],[[1,4],[0,0,-6,2]],[[2,3],[2,2,-140,2]],[[2,4],[-4,2,-6,2]]]
checks=0
def ck(x):
    global checks
    assert x
    checks+=1
def area(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cap(t):
    a,b,c,d=t; s=[a*x+b*y+c-d*z for x,y,z in P]; ck(d>0 and all(s)); return [i for i,x in enumerate(s) if x>0]
ck(all(area(*(P[i] for i in I))!=0 for I in combinations(range(5),3)))
faces=[]; trace_family=set()
for I in combinations(range(5),3):
    i,j,k=I; p,q,r=(P[h] for h in I); A=area(p,q,r); B=0
    for h in range(5):
        if h in I: continue
        D=(p[2]*area(P[h],q,r)+q[2]*area(p,P[h],r)+r[2]*area(p,q,P[h])-P[h][2]*A)*A
        ck(D!=0)
        if D>0: B|=1<<h
    if not B: faces.append(list(I))
    for mask in range(8): trace_family.add(B|sum(1<<h for j,h in enumerate(I) if mask>>j&1))
ck(faces==[[0,1,3],[0,1,4],[0,2,4],[1,2,3],[1,2,4]])
for i,t in singles: ck(cap(t)==[i])
for pair,t in pairs: ck(cap(t)==pair)
ck(cap((0,-4,34,2))==[0,3,4])
ck(sum(m.bit_count()==2 for m in trace_family)==9)
ck((1<<3|1<<4) not in trace_family)
# Every generic projected crossing between uv and remaining triangle labels.
C=[]
for i,j in combinations(range(3),2):
    if area(P[3],P[4],P[i])*area(P[3],P[4],P[j])<0 and area(P[i],P[j],P[3])*area(P[i],P[j],P[4])<0: C.append([i,j])
ck(C==[[0,1]])
print(json.dumps(dict(assertions=checks,faces=faces,exact_two_traces=9,uv_crossings=C,singleton_witnesses=len(singles),pair_witnesses=len(pairs)),sort_keys=True))
