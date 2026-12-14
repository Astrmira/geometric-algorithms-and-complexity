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
 return a,b,c
left=separator((59,84,85),(59,84,111,112),(686518130303847571,3890137096580740495,-3436376250719002199,-323030637951,-7672967784349062974225874),True)
right=separator((66,70,122),(121,70,25,122),(694297628939732659068211,795485144953495478838611,-2443634862820594183922689,-14158527408763883,-8582301163364617893197825978726),False)
print('Two exact exterior obstructions with four independent contacts each')
def val(w,k):
 l,h,q=w
 if k==2:return (l*(-7450000-3586000)+2*(h*7450000*3586000+q))>=0
 a,b,c=[left,right][k]; R=2*a*(a*q-c*h)-b*(a*l-b*h);S=(1-2*k)*(a*l-b*h)
 # q+h*z²+l*z= [2a(aq-ch)-b(al-bh) ± (al-bh) sqrt(D)] / 2a²
 if S>=0:return R>=0 or R*R<=S*S*(b*b-4*a*c)
 return R>=0 and R*R>=S*S*(b*b-4*a*c)
D=[]
for line in (p/'basis.txt').read_text().splitlines():
 v=list(map(int,line.split()))
 assert len(v)==len(set(v))==5 and min(v)>=0 and max(v)<135
 A=[V[i] for i in v]
 s=det(A)
 assert s
 W=[]
 for i in range(5):
  k=1 if v[i] in U else -1
  C=A[:i]+A[i+1:]
  W.append([(-1)**(i+j)*det([t[:j]+t[j+1:] for t in C])*k*(1 if s>0 else -1) for j in [2,3,4]])
 t=tuple(sorted(U&set(v)))
 assert len(t) in (2,3)
 D.append((t,W))
for k in range(3):
 H={t for t,W in D if all(val(w,k) for w in W)}
 n=0
 for t in combinations(sorted(U),3):
  assert t in H or any(a in H for a in combinations(t,2))
  n+=1
 print('corner',k,'certified supports',len(H),'triples covered',n)
print(len(D),'bases; fixed net',len(S),'exact interval on entire vertical pole line')
