from fractions import Fraction as F
from pathlib import Path
import itertools,json,math,sys,collections
from core import dot,mask,row,det
D=Path(__file__).resolve().parent;C=itertools.combinations

def relations(P):
 Y=[[*p,F(1),dot(p,p)]for p in P]+[[F(0),F(0),F(0),F(0),F(1)]];Z=[row(y)for y in Y];ds=[F(z[next(i for i,x in enumerate(y)if x)],y[next(i for i,x in enumerate(y)if x)])for y,z in zip(Y,Z)];R=[]
 for k in range(2,7):
  for I in C(range(len(Y)),k):
   M=[Z[i]for i in I];w=[]
   for J in C(range(5),k-1):
    w=[(-1)**r*det([[M[i][j]for j in J]for i in range(k)if i!=r])for r in range(k)]
    if any(w):break
   if not any(w)or not all(w):continue
   if any(sum(w[i]*M[i][j]for i in range(k))for j in range(5)):continue
   w=[F(a)*ds[i]for a,i in zip(w,I)];u=sum(abs(a)for a in w);w=[x/u for x in w];assert all(sum(w[i]*Y[I[i]][j]for i in range(k))==0 for j in range(5))
   a=mask(I[i]for i in range(k)if w[i]>0);b=mask(I[i]for i in range(k)if w[i]<0);R.append((a,b,I,w))
 return Y,R

def normalized(w):return [x/sum(abs(a)for a in w)for x in w]
def options(ws,mode):
 O=[normalized(w)for w in ws];W=[tuple(sum(v[j]for v in O)for j in range(5))]+[tuple(a)for a in O]
 if mode>=1:
  for a,b in C(O,2):
   W.append(tuple(x+y for x,y in zip(a,b)))
   if mode>=2:
    W.extend(tuple(k*x+(1-k)*y for x,y in zip(a,b))for k in (F(1,4),F(3,4),F(1,10),F(9,10)))
 return list(dict.fromkeys(tuple(normalized(w))for w in W))

def forms(P,Y,R,t,w):
 n=len(P);zero=mask(i for i,y in enumerate(Y)if not dot(w,y));assert all(dot(w,y)*(1 if t>>i&1 else -1)>=0 for i,y in enumerate(Y))
 S=set()
 for a,b,I,mu in R:
  if (a|b)&~zero:continue
  if (a&t)==a and not(b&t):s=1
  elif (b&t)==b and not(a&t):s=-1
  else:continue
  v=[F(0)]*(3*n)
  for i,m in zip(I,mu):
   if i==n:continue
   for j in range(3):v[3*i+j]=s*m*(w[j]+2*w[-1]*P[i][j])
  assert any(v);v=row(v);g=math.gcd(*v);S.add(tuple(x//g for x in v))
 return frozenset(S)

def main(mode):
 S=json.loads((D/'input.json').read_text());P=[[F(x)for x in p]for p in S['P']];W={int(t):[[F(x)for x in a]for a in ws]for t,ws in S['weak'].items()};Y,R=relations(P);out=[];stat=[]
 for t,ws in sorted(W.items()):
  A=[]
  for w in options(ws,mode):
   L=forms(P,Y,R,t,w)
   if any(z<=L for v,z in A):continue
   A=[(v,z)for v,z in A if not L<z];A.append((w,L))
  stat.append((len(ws),len(A),sum(len(z)for w,z in A)))
  out.append({'t':t,'options':[{'w':[str(x)for x in w],'forms':[list(x)for x in sorted(L)]}for w,L in A]})
 print('relations',len(R),'targets',len(out),'options',sum(a[1]for a in stat),'forms',sum(a[2]for a in stat),'max rays',max(a[0]for a in stat),'max options',max(a[1]for a in stat),file=sys.stderr)
 print(json.dumps({'mode':mode,'P':S['P'],'T':S['T'],'holes':S['holes'],'relation_count':len(R),'targets':out},indent=2,sort_keys=True))
if __name__=='__main__':main(int(sys.argv[1]))
