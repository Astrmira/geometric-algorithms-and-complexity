from fractions import Fraction as F
from pathlib import Path
import itertools,math,json
from core import dot,det,row,mask,sub
D=Path(__file__).resolve().parent;C=itertools.combinations;G=list(itertools.product(range(4),repeat=2));idx={a:i for i,a in enumerate(G)}
S=json.loads((D/'conflicts2.json').read_text());Tstock=[tuple(t)for t in S['T']];Tmask=[mask(t)for t in Tstock];E=[tuple(x[:2])for x in S['edges']];F5=[(tuple(I),L)for I,L in S['F']]
def affine(p,M,b):return [sum(a*x for a,x in zip(r,p))+v for r,v in zip(M,b)]
def project(p):
 q=F(37)+p[0]+2*p[1]-p[2];assert q>0
 return [x/q for x in affine(p,((1,2,0),(0,1,1),(1,0,2)),(3,-2,1))]
def grid(x,y,kind):
 if kind==0:return [[F(a),F(b)]for a in x for b in y]
 P=[[F(a),F(b),F(a*b)]for a in x for b in y]
 if kind==1:return P
 if kind==2:return [affine(p,((2,3,1),(-1,1,2),(1,-2,3)),(7,-4,1))for p in P]
 if kind==3:return [project(p)for p in P]
 raise ValueError

def kernel(R):
 n=len(R)+1;return [(-1)**j*det([[r[k]for k in range(n)if k!=j]for r in R])for j in range(n)]
def true_catalogue(P,q,physical):
 n=len(P);d=len(P[0]);e=n;Y=[row([*p,F(1),q(p)])for p in P]+[[0]*(d+1)+[1]];W=(1<<(n+1))-1;A={};rays=[];tests=0
 for I in C(range(n+1),d+1):
  w=kernel([Y[i]for i in I]);
  if not any(w):continue
  z=[dot(w,y)for y in Y];tests+=n+1;a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0);rays.append((a,b,w))
  for a,b in ((a,b),(b,a)):
   if a>>e or a.bit_count()>3:continue
   Z=[i for i in range(n)if not((a|b)>>i&1)]
   for J in C(Z,3-a.bit_count()):
    t=a|mask(J);A[t]=A.get(t,0)|a|b
 T={t for t,a in A.items()if a==W};literal=0
 for t in T:
  v=[0]*(d+2);Q=0
  for a,b,w in rays:
   for a,b,s in ((a,b,1),(b,a,-1)):
    if a&~t or b&t or (a|b|Q)==Q:continue
    v=[x+s*y for x,y in zip(v,w)];Q|=a|b
    if Q==W:break
   if Q==W:break
  assert Q==W and v[-1]<0 and all(dot(v,y)*(1 if t>>i&1 else -1)>0 for i,y in enumerate(Y[:-1]))
  if physical:
   c=[F(x,-2*v[-1])for x in v[:-2]];r2=dot(c,c)+F(v[-2],-v[-1]);assert r2>0
   assert all((r2-dot(sub(p,c),sub(p,c)))*(1 if t>>i&1 else -1)>0 for i,p in enumerate(P));literal+=n
 return T,tests,literal

def ratio(a,b):
 j=next(i for i,v in enumerate(b)if v);q=a[j]/b[j];assert all(u==q*v for u,v in zip(a,b));return q

def geometry(P,q,actual):
 order=0;H={}
 for ids in [[idx[i,j]for j in range(4)]for i in range(4)]+[[idx[i,j]for i in range(4)]for j in range(4)]:
  o=P[ids[0]];v=sub(P[ids[-1]],o);a,b=[ratio(sub(P[i],o),v)for i in ids[1:-1]];assert 0<a<b<1;order+=2
 # Check all 64 convex crossing witnesses independently at their actual physical coordinates.
 for i,j in G:
  for co in ([k for k in range(j)],list(range(j+1,4))):
   for ro in ([k for k in range(i)],list(range(i+1,4))):
    for a,b in C(sorted(co,key=lambda k:abs(k-j)),2):
     for c,d in C(sorted(ro,key=lambda k:abs(k-i)),2):
      o=P[idx[i,j]];p=P[idx[i,a]];r=P[idx[d,j]];u=P[idx[i,b]];v=P[idx[c,j]];al=ratio(sub(p,o),sub(u,o));be=ratio(sub(v,o),sub(r,o));assert 0<al<1 and 0<be<1
      l=(1-be)/(1-al*be);m=l*al;assert 0<l<1 and 0<m<1
      assert [l*x+(1-l)*y for x,y in zip(p,r)]==[m*x+(1-m)*y for x,y in zip(u,v)]
      gap=l*q(p)+(1-l)*q(r)-m*q(u)-(1-m)*q(v)
      a0=mask((idx[i,a],idx[d,j]));b0=mask((idx[i,b],idx[c,j]));
      for t in actual:
       if t&a0==a0 and not t&b0:assert gap<0
       if t&b0==b0 and not t&a0:assert gap>0
      H[(a0,b0)]=str(gap)
 assert len(H)==64
 return order,len(H)

def main():
 out=[]
 for k,x,y,height in [(0,[0,1,2,4],[-2,-1,2,5],'square'),(1,[-3,-1,1,3],[-3,-1,1,3],'square'),(1,[-4,-2,1,3],[-3,-1,2,4],'square'),(2,[-3,-1,1,4],[-2,0,1,5],'square'),(3,[-3,-1,1,3],[-2,-1,1,2],'square'),(2,[-3,-1,2,4],[-3,0,1,2],'quartic')]:
  P=grid(x,y,k);q=(lambda p:dot(p,p))if height=='square' else (lambda p:dot(p,p)**2+dot(p,p));T,test,literal=true_catalogue(P,q,height=='square');a={i for i,t in enumerate(Tmask)if t in T};assert all(not(i in a and j in a)for i,j in E);safe=sum(not any(t in a for t in L)for I,L in F5);assert safe>=88
  safeall=sum(all(mask(J)not in T for J in C(I,3))for I in C(range(16),5));order,cross=geometry(P,q,T);assert safeall>=safe
  O={'kind':k,'x':x,'y':y,'height':height,'actual_coordinates':[[str(x)for x in p]for p in P],'true_triples':len(T),'rook_triples':len(a),'safe_gap_fives':safe,'all_safe_fives':safeall,'actual_labels':sorted(T),'row_column_order_checks':order,'convex_cross_checks':cross,'score_evaluations':test,'direct_squared_distance_checks':literal};out.append(O);print('MATCH',k,height,len(T),len(a),safe,safeall,test,literal,flush=True)
 (D/'actual.json').write_text(json.dumps({'controls':out},indent=2,sort_keys=True)+'\n')
if __name__=='__main__':main()
