# Finite rational scale-separated Sidon stage control; no huge bin enumeration.
from fractions import Fraction as F
from collections import defaultdict
from itertools import combinations
from math import floor,ceil
m,r=6,15
w=F(1,2);n=16*m*r
gap=F(1,100*m)
Lr=4*r*r*r+r*r+1
beta=[4*r*r*i+i*i for i in range(r)]
assert len({beta[i]+beta[j] for i,j in combinations(range(r),2)})==r*(r-1)//2
all_groups=[];widths=[];fades=[];D=F(0);depth=32
for i in range(m):
    s=F(1,2**depth);widths.append(s)
    delta=s/(100*Lr);anchor=F(1,20)+i*gap
    ints=[]
    for v in beta:
        a=anchor+s*v/(2*Lr)
        ints.append((a,a+delta,w/(m*r)))
    all_groups.append(ints)
    D=max(D,w/(m*r*delta))
    fdepth=depth+4
    while n**3 *D*D/F(2**(2*fdepth))>1:fdepth+=1
    fades.append(F(1,2**fdepth))
    depth=fdepth+8
for i in range(m-1):assert widths[i]>fades[i]>widths[i+1]

# Compute saturated active count for arbitrary bin resolution exactly.
# All intervals disjoint: full interior bin mass is uniform, and only
# the at most two endpoint bins per interval can need aggregation.
def A(intervals,h):
    partial=defaultdict(F);ans=F(0)
    for lo,hi,mass in intervals:
        d=mass/(hi-lo)
        i0=floor(lo/h);i1=ceil(hi/h)-1
        if i0==i1:partial[i0]+=mass
        else:
            partial[i0]+=d*((i0+1)*h-lo)
            partial[i1]+=d*(hi-i1*h)
            count=i1-i0-1
            ans+=count*min(F(1),(n*d*h)**3)
    return ans+sum(min(F(1),(n*v)**3) for v in partial.values())
all_ints=sum(all_groups,[])
checks=0
for k in range(0,depth+20):
    h=F(1,2**k)
    C=A(all_ints,h);Old=2**k*min(F(1),(n*h)**3)
    assert C<=8*(m+r)
    if h>=widths[0]:assert C<=2*m and Old*C<=2*n*m
    else:assert Old<=1 and Old*C<=n
    checks+=1

# Use exactly three true angular observations in each microinterval.
theta=[];middles=[]
for gi,group in enumerate(all_groups):
    ids=[]
    for lo,hi,mass in group:
        theta.extend(lo+(hi-lo)*u for u in (F(1,4),F(1,2),F(3,4)))
        ids.append(lo+(hi-lo)/2)
    middles.append(ids)
theta.sort();index={x:i for i,x in enumerate(theta)}
V={}
for i,x in enumerate(theta):
    prev=theta[i-1] if i else theta[-1]-1
    nxt=theta[i+1] if i<len(theta)-1 else theta[0]+1
    V[x]=((prev+x)/2,(x+nxt)/2)
demands=[]
for group in middles:
    for a,b in combinations(group,2):
        assert index[b]-index[a]>1
        demands.append((V[a][0]+V[b][0],V[a][1]+V[b][1]))
demands.sort()
assert all(a[1]<b[0] for a,b in zip(demands,demands[1:]))
print("Exact scale-separated stage sizes:",m,"groups",r,"microintervals per group",n,"mass parameter")
print("Exact bin-resolution active and old-current bounds:",checks)
print("Actual guard-constrained disjoint doubled-axis demand intervals:",len(demands))
