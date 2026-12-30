#!/usr/bin/env python3
import sympy as S,json,itertools,sys,hashlib
t=S.symbols('t')
def envelope(C,off):
 P=[S.Poly(sum(v*t**j for j,v in enumerate(c))+o,t,domain=S.QQ) for c,o in zip(C,off)]
 roots=[]
 for i,j in itertools.combinations(range(len(P)),2):
  q=P[i]-P[j]
  if q.is_zero or S.gcd(q,q.diff()).degree()!=0:return None
  for I,m in q.intervals(eps=S.Rational(1,10**30)):
   if m!=1:return None
   roots.append((I[0],I[1],i,j))
 roots.sort()
 if not roots or any(a[1]>=b[0] for a,b in zip(roots,roots[1:])):return None
 X=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
 winners=[];sw=[]
 for j,x in enumerate(X):
  V=sorted((p.eval(x),i) for i,p in enumerate(P))
  if V[0][0]>=V[1][0]:return None
  c=V[0][1]
  if winners and c!=winners[-1]:sw.append(roots[j-1][:2])
  if not winners or c!=winners[-1]:winners.append(c)
 return ''.join(chr(65+c) for c in winners),sw,len(roots)
def check(d):
 w=d['w'];C=d['coeff'];N=len(C);zero=[0]*N
 old=envelope(C,zero)
 if old is None or old[0]!=w:return None
 elig=[i for i in range(1,len(w)-1) if all(w.index(w[j])<j<w.rindex(w[j]) for j in [i-1,i,i+1])]
 select=[]
 for i in elig:
  if not select or i>select[-1]+1:select.append(i)
 assert select
 d0=[N-1-j for j in range(N)]
 for k in range(40):
  eps=S.Rational(1,2**k);new=envelope(C,[eps*v for v in d0])
  if new is None or new[0]!=w:continue
  pairs=[]
  ok=True
  for i in select:
   a,b=old[1][i-1],old[1][i];c,d_=new[1][i-1],new[1][i]
   if not (a[1]<c[0] and c[1]<b[0] and b[1]<d_[0]):ok=False;break
   if pairs and not pairs[-1][-1][1]<a[0]:ok=False;break
   pairs.append((a,b,c,d_))
  if not ok:continue
  diff=[]
  for a,b,c,d_ in pairs:
   W=(b[0]-a[1]-d_[1]+c[0],b[1]-a[0]-d_[0]+c[1])
   diff.append('positive' if W[0]>0 else 'negative' if W[1]<0 else 'undecided')
  return dict(word=w,N=N,old_roots=old[2],new_roots=new[2],lambda_value=str(eps),eligible=len(elig),marks=select,old_minus_new_width_sign=diff)
 raise AssertionError(w)
if __name__=='__main__':
 A=json.load(open(sys.argv[1])) if len(sys.argv)<3 else json.loads(sys.argv[2])
 H=hashlib.sha256();n=m=0
 for d in A:
  z=check(d)
  if z is None:print(json.dumps(dict(word=d['w'],skipped_non_generic=True)));continue
  s=json.dumps(z);print(s);H.update(s.encode());n+=1;m+=len(z['marks'])
 print(json.dumps(dict(banks=n,forward_pairs=m,sha256=H.hexdigest())))
