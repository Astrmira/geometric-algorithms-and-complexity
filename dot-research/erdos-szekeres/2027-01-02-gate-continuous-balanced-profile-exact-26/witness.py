from pathlib import Path
from geometry import root,child,inc,add,side,physical,verify,types
import json,sys
P=Path(__file__).resolve().parent

def parse(s):
 j=0
 def rec():
  nonlocal j
  a=s[j];j+=1
  if a=='.':return None
  p=ord(a)-ord('A');assert p>=0;return(p,rec(),rec())
 T=rec();assert j==len(s);return T

def treeprofile(T,h,balanced=True):
 U=root(h);H=tuple(range(6));s=h[0]%2;p0=h[0]//2;nodes=0;depth=0
 def walk(T,U,H,p0,d):
  nonlocal nodes,depth
  nodes+=1;depth=max(depth,d);n=d+6
  if T is None:return 1,{C:1 for C,k in U}
  p,L,R=T
  assert (p<=H[0]or H[1]<p<=H[2]or H[3]<p<=H[4])if balanced else(p<=p0 if not s else p0<p<=n-1)
  Z=child(U,p,n);assert Z is not None
  H1=tuple(i+(i>=p)for i in H);p1=p0+(p0>=p)
  a,X=walk(L,Z[0],H1,p1,d+1);b,Y=walk(R,Z[1],H1,p1,d+1)
  M={};f=2*p
  for C,k in U:
   Q=inc(C,p);z=max(X[Q],Y[Q])
   if side(Q,f):z=max(z,X[add(Q,f,n+1)]+Y[add(Q,f+1,n+1)])
   assert z<=6-k,(d,p,C,k,z);M[C]=z
  return a+b,M
 n,M=walk(T,U,H,p0,0);return {'leaves':n,'nodes':nodes,'depth':depth,'root_contexts':len(M),'root_profile':[[list(C),v]for C,v in sorted(M.items())]}

def check_tree(T,h,balanced=True):
 D=treeprofile(T,h,balanced);X,R=physical(T,h);G=verify(X,balanced);assert G['convexity']==6 and G['points']==D['leaves']+6
 return D,G,[[hex(x),hex(y)]for x,y in X]
if __name__=='__main__':
 R=(P/'results.txt').read_text().splitlines()[0].split();s=R[7];n=int(R[3]);assert R[6]=='stock';h=(8,1,5,11,2,6);T=parse(s);D,G,X=check_tree(T,h,True);assert D['leaves']==n==26
 J={'tree':s,'profile':D,'physical':G,'actual_integer_coordinates_hex':X}
 if '--make'in sys.argv:(P/'actual-stock.json').write_text(json.dumps(J,indent=2)+'\n')
 else:assert J==json.loads((P/'actual-stock.json').read_text())
 print('MATCH exact normal profile and actual integer stock',n,D['depth'],G,flush=True)
