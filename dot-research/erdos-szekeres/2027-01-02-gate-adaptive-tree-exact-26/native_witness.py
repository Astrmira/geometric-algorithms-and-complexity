from itertools import combinations
from pathlib import Path
from math import lcm
import sys,re,json,hashlib
from check import physical,direct,evaluate
from dp import ALL,B,HullC,node,features,bits,H,ray
P=Path(__file__).resolve().parent
# Independent generator of exact rays and feature list; match native literal input.
def source_check():
 s=(P/'arc.cpp').read_text()
 z=s[s.index('const array<array<long long,2>,26> ray'):s.index('const vector<C> features')]
 A=[tuple(map(int,t))for t in re.findall(r'\{(-?\d+),(-?\d+)\}',z)]
 R=[]
 for x,y in ray:
  den=lcm(x.denominator,y.denominator);R.append((int(x*den),int(y*den)))
 assert A==R
 z=s[s.index('const vector<C> features'):s.index('array<U,F>B')]
 assert [tuple(map(int,p))for p in re.findall(r'\{(\d+),(\d+)\}',z)]==features
 assert set(bits)=={sum(1<<i for i in range(10)if b>>i&1)for b in bits} and len(bits)==54
 return len(R)
def parse(fn):
 A=Path(fn).read_text().splitlines();H0=A[0].split();assert H0[0]=='MAX';n=int(H0[1]);size=int(H0[3]);m=int(H0[5]);clusters=int(H0[7]);assert H0[8]=='labels';labs=list(map(int,H0[9:]));assert len(labs)==n and sum(1<<i for i in labs)==m
 j=1
 def visit(S):
  nonlocal j
  s=A[j].strip().split();j+=1
  if s[0]=='LEAF':
   i,k=map(int,s[1].split(':'));assert S==1<<i and k in(0,1) and (m>>i&1)==k;return(S,None,None,None)
  assert s[0]=='NODE'and int(s[1])==S and s[3]=='selected'and int(s[4])==(S&m)
  f=int(s[2]);assert S&B[f]and S&~B[f];return(S,f,visit(S&~B[f]),visit(S&B[f]))
 T=visit(ALL);assert A[j].startswith('MATCH elapsed ')and j+1==len(A)
 return n,size,m,clusters,labs,T
def orient(P,a,b,c):
 x,y=P[a];u,v=P[b];r,s=P[c];d=(u-x)*(s-y)-(v-y)*(r-x);assert d;return(d>0)-(d<0)
def verify(T,m,points=None):
 pts=physical(T,m)if points is None else points;labs=[i for i in range(54)if m>>i&1];D={l:6+k for k,l in enumerate(labs)}
 # Exact true hull CCW and all real leaves interior.
 for a in range(6):
  b=(a+1)%6
  for c in range(len(pts)):
   if c not in(a,b):assert orient(pts,a,b,c)>0,(a,b,c)
 def ctrl(T,a,b):
  s,f,L,R=T;assert f is not None
  u=int(bool(L[0]>>a&1));v=int(bool(L[0]>>b&1))
  if u==v:return ctrl(L if u else R,a,b)
  return f,1 if u else -1
 # Verify exact pair direction, all 6 true pair/hull signs and gate mask.
 from geometry import gate
 def sg(i,j,k):return orient(pts,i,j,k)
 for a,b in combinations(labs,2):
  f,sgn=ctrl(T,a,b);i,j=D[a],D[b];assert (pts[j][0]>pts[i][0])==(sgn>0)
  lo,hi=gate(f)
  for h in range(6):assert sg(i,j,h)==sgn*(-1 if lo<h<=hi else 1)
 # Every selected all-inner triple sign equals its adaptive LCA model.
 order=sorted(labs,key=lambda l:pts[D[l]][0]);n=0
 for a,b,c in combinations(order,3):
  f,x=ctrl(T,a,b);g,y=ctrl(T,b,c);assert x==y==1 and f!=g and sg(D[a],D[b],D[c])==((g>f)-(g<f));n+=1
 # Every actual mixed triple is nonzero (also checked by independent DP).
 for a,b,c in combinations(range(len(pts)),3):orient(pts,a,b,c)
 p=evaluate(T,m);Q=node(ALL);assert not any(p[i]>=Q.cap[i]for i in Q.prune)
 assert direct(pts)==6
 return {'actual_points':len(pts),'all_triples':len(list(combinations(pts,3))),'inner_triples':n,'inner_pairs':len(list(combinations(labs,2))),'chi':6}
if __name__=='__main__':
 rays=source_check();n,k,m,c,L,T=parse(sys.argv[1]);J=verify(T,m)
 print(json.dumps({'rays_checked':rays,'maximum':n,'root_profiles':k,'clusters':c,'mask':m,'labels':L,'physical':J},sort_keys=True))
 print('MATCH independent exact integer adaptive maximizing stock')
