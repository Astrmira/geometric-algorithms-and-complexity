from itertools import combinations
from pathlib import Path
import sys
p=Path(__file__).resolve().parent
r=Path(sys.argv[1]) if len(sys.argv)>1 else p.parent
X=[list(map(int,s.split())) for s in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(X)==135 and all(x[0] or x[1] for x in X)
V=[x+[sum(t*t for t in x),1] for x in X]
U={1,3,6,10,11,15,16,17,18,27,31,36,39,40,41,46,47,48,49,50,51,59,63,65,66,67,69,70,71,73,77,78,79,84,85,87,88,89,90,92,93,96,97,102,103,104,105,106,107,108,110,113,118,122,125,126,127,128}
S=set(range(135))-U
assert len(U)==58 and len(S)==77
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
def separator(t,v,H,left_side):
 assert set(t)<=U and len(t)==3 and len(v)==4
 def dot(i):return sum(x*y for x,y in zip(V[i],H))
 assert all(dot(i)>=0 for i in t) and all(dot(i)<=0 for i in S)
 assert {i for i in S|set(t) if not dot(i)}==set(v)
 assert det([V[i][:4] for i in v])!=0
 a,b,c=H[3],H[2],H[4]
 assert a<0
 lo,hi=(-7450000,-7449000) if left_side else (-3587000,-3586000)
 Q=lambda x:a*x*x+b*x+c
 assert Q(lo)<0<Q(hi) if left_side else Q(lo)>0>Q(hi)
 return H
left=separator((59,84,85),(59,84,111,112),(686518130303847571,3890137096580740495,-3436376250719002199,-323030637951,-7672967784349062974225874),True)
right=separator((66,70,122),(121,70,25,122),(694297628939732659068211,795485144953495478838611,-2443634862820594183922689,-14158527408763883,-8582301163364617893197825978726),False)
print('Two exact exterior obstructions with four independent contacts each')
import math
from fractions import Fraction as F
W=2_000_000
assert all(max(abs(x),abs(y))>W for x,y,z in X)
def dot(u,v):return sum(x*y for x,y in zip(u,v))
lines=[left,right,(1,0,0,0,W),(-1,0,0,0,W),(0,1,0,0,W),(0,-1,0,0,W)]
for t in [-3586000,-7450000]:lines.append((0,0,-2*t,1,t*t))
assert 2*(-7450000)*(-left[3])<left[2]<2*(-3586000)*(-left[3])
corners=set()
for A in combinations(lines,4):
 f=[(-1)**j*det([t[:j]+t[j+1:] for t in A]) for j in range(5)]
 if f[-1]==0:continue
 f=tuple(x//math.gcd(*f)*(1 if f[-1]>0 else -1) for x in f)
 if all(dot(f,h)>=0 for h in lines):corners.add(f)
assert len(corners)==12
D=[]
for path in (r/'c7-vertical-window-77/basis.txt',p/'extra.txt'):
 for line in path.read_text().splitlines():
  v=list(map(int,line.split()))
  assert len(v)==len(set(v))==5 and min(v)>=0 and max(v)<135
  A=[V[i] for i in v]
  s=det(A)
  assert s
  rows=[]
  for i in range(5):
   k=1 if v[i] in U else -1
   C=A[:i]+A[i+1:]
   rows.append([(-1)**(i+j)*det([t[:j]+t[j+1:] for t in C])*k*(1 if s>0 else -1) for j in range(5)])
  T=tuple(sorted(U&set(v)))
  assert len(T) in (2,3)
  D.append((T,rows))
n=0
for f in corners:
 good={t for t,rows in D if all(dot(row,f)>=0 for row in rows)}
 for t in combinations(sorted(U),3):
  assert t in good or any(a in good for a in combinations(t,2))
  n+=1
print(len(corners),'lift vertices;',len(D),'bases;',n,'triple-vertex certificates')
def sphere(H):
 v=tuple(F(x,-2*H[3]) for x in H[:3])
 return v,dot(v,v)-F(H[4],H[3])
O,R2=sphere(left)
P,Q2=sphere(right)
def dist2(u,v):return sum((x-y)**2 for x,y in zip(u,v))
def fits(r,d2,r2):
 s=r2-r*r-d2
 return s>=0 and s*s>=4*r*r*d2
assert R2>W**2 and Q2>W**2
def ok(r):
 y=W-r
 return fits(r,dist2(O,(y,y,O[2])),R2)
lo=1220000;hi=1230000
assert min(*O[:2],*P[:2])>W-lo and ok(lo) and not ok(hi)
while lo+1<hi:
 m=(lo+hi)//2
 if ok(m):lo=m
 else:hi=m
assert fits(hi,dist2(P,(W-hi,W-hi,O[2])),Q2)
assert O[2]<-W
print('Sharp Euclidean pole inradius in prism lies in',lo,hi)
