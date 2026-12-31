"""Root-only, second implementation. Rebuilds untouched original native rows; no ancestor paths, wave sidecar, solver or optimizer. Exact rationals. Run one class at a time."""
from fractions import Fraction as Q
from functools import lru_cache
import sys,pathlib,base64,lzma,hashlib,json,itertools,math
if not __debug__:raise RuntimeError('do not use -O')
H=lambda b:hashlib.sha256(b).hexdigest()
def fl(x,N):return Q(x.numerator*N//x.denominator,N)
def ce(x,N):return -fl(-x,N)
def atan_positive(data):
 q=Q(1,data)
 z=sum((-1)**k*q**(2*k+1)/(2*k+1)for k in range(26))
 return z,z+q**53/53
a,b=atan_positive(5);c,d=atan_positive(239)
P0=fl(16*a-4*d,10**24);P1=ce(16*b-4*c,10**24)
assert 3<P0<P1<4 and P1-P0<=Q(2,10**24)
@lru_cache(None)
def tinylog(x):
 assert 1<=x<=2
 y=(x-1)/(x+1);s=Q(0);p=y
 for k in range(23):
  s+=2*p/(2*k+1);p*=y*y
 return s,s+2*p/(47*(1-y*y))
def ln(x):
 e=0
 while x<1:x*=2;e-=1
 while x>2:x/=2;e+=1
 l,h=tinylog(x);la,ha=tinylog(Q(2))
 return fl(l+min(e*la,e*ha),10**18),ce(h+max(e*la,e*ha),10**18)
@lru_cache(None)
def jets(t):
 assert 0<t<1
 if t==Q(1,2):return (Q(0),)*4
 if t>Q(1,2):
  l,h,u,v=jets(1-t);return l,h,-v,-u
 x=t*(P0+P1)/2;dx=t*(P1-P0)/2
 s=Q(0);v=Q(0)
 for k in range(20):
  s+=(-1)**k*x**(2*k+1)/math.factorial(2*k+1);v+=(-1)**k*x**(2*k)/math.factorial(2*k)
 sd=dx+x**40/math.factorial(40);vd=dx+x**39/math.factorial(39);N=10**23
 sl,sh=fl(s-sd,N),ce(s+sd,N);vl,vh=fl(v-vd,N),ce(v+vd,N);assert sl>0
 V=[a*b/c for a in (P0,P1)for b in (vl,vh)for c in (sl,sh)]
 return ln(sl)[0],ln(sh)[1],min(V),max(V)
def capcheck(rows,c,a,b,side,v):
 m=c['farkas'];weights=m['weights'];N=len(rows);sg=1 if side=='lo' else -1;s=[0]*88;special=0
 for j,p in weights:
  assert type(j)==int and 0<=j<=N and int(p)>0;p=int(p)
  if j==N:s[a]+=sg*p*v.denominator;s[b]-=sg*p*v.denominator;s[-1]-=sg*p*v.numerator;special+=1
  else:
   for k,t in enumerate(rows[j]):
    if t:s[k]+=p*t
 assert special>=1 and m.get('coord',87) in (86,87) and int(m['den'])>0 and min(s)>=0 and s[m.get('coord',87)]>=int(m['den'])
 assert [[j,str(q)]for j,q in enumerate(s)if q]==m['target']
def audit(core,rec):
 assert rec['status']=='exact positive target and all literal native cap witnesses' and rec['path']=='root'
 cl=rec['class'];assert cl in (2,3);ss=core.read_bytes();assert H(ss)=='be57082a1534b04b82f53125e8d2bee0caab70561beb7763d3ddc36402e962df';s=ss.decode();stop=s.index('while True:\n line=sys.stdin.readline()',s.index('def pathok(p):'));env={};exec(compile(s[:stop],'native-root','exec'),env)
 assert env['G0']==11 and len(env['AT'])==7 and all(len(q[1])==2 for q in env['AT'])
 w,rows,_,_=env['class_rows'](cl);assert (w,len(rows),env['base_digest'](rows))=={2:(562937067976513,225062,'7303767cae5ba12fff1d630472a690ef61922689b2d815debfffcd3517af2329'),3:(3588788773021710,227564,'9e09c123e7e39a682500527db77aabdf4bb328cb958c41f28038d43454600bd0')}[cl]
 caps={};cnt=0
 for c in rec['caps']:
  a,b=c['a'],c['b'];side=c['side'];v=Q(c['value']);assert type(a)==type(b)==int and 0<=a<84 and 0<=b<84 and a!=b and side in ('lo','hi') and 0<v<1
  key=(a,b,side,v);assert key not in caps;capcheck(rows,c,a,b,side,v);caps[key]=1;cnt+=len(c['farkas']['weights'])
 S=[Q(0)]*228;W=rec['native_weights'];assert len({j for j,ww in W})==len(W)
 for j,ww in W:
  q=Q(ww);assert q>0 and 0<=j<len(rows)
  for i,t in enumerate(rows[j]):
   if t:S[i if i<87 else 227]+=q*t
 E=list(itertools.combinations(range(8),2));T=list(itertools.combinations(range(8),3));used=set();rank=env['direction_rank'](w);tans=secs=0
 for tag,ww in rec['physics']:
  z,k,h,u,v,a,b=tag[:7];q=Q(ww)
  assert q>0 and k in (0,1,2) and 0<=h<56 and 0<=u<v<28 and len(set(E[u])&set(E[v]))==1 and tuple(sorted(set(E[u])|set(E[v])))==T[h]
  assert {a,b}=={28*k+u,28*k+v} and rank[b-28*k]>>(a-28*k)&1
  if z=='tangent':
   assert len(tag)==8;t=Q(str(tag[7]));lo,hi,p,P=jets(t);m=fl((p+P)/2,10**11);ic=hi-m*t+max(abs(m-p),abs(m-P));sg=1;tans+=1
  else:
   assert z=='secant' and len(tag)==9;l,r=map(Q,tag[7:]);assert 0<l<r<1
   used|={(a,b,'lo',l),(a,b,'hi',r)};L=jets(l)[0];R=jets(r)[0];m=(R-L)/(r-l);ic=L-m*l;sg=-1;secs+=1
  # h-Lu-Lv - affine <=0 for tangent; its negative for secant.
  for j,co in [(171+h,1),(87+28*k+u,-1),(87+28*k+v,-1),(a,-m),(b,m),(227,-ic)]:
   if j!=87:S[j]+=q*sg*co
 assert used==set(caps) and all(x==0 for x in S[87:227]);B=[1]*84+[2,2,1]
 gap=S[-1]+sum(min(Q(0),S[j]*b)for j,b in enumerate(B));assert gap>Q(1,2)
 print('WHOLE CLASS',cl,'chart_code',w,'strict source root; native_rows',len(rows),'selected',len(W),'tangents',tans,'secants',secs,'original secant sides',len(caps),'positive cap weights',cnt,'alternative rational margin > 1/2 VERIFIED.')
 return [cl,len(rows),len(W),tans,secs,len(caps),cnt,str(gap)]
def getpart(d,q):
 b=base64.b64decode(''.join(''.join((d/k).read_text().split())for k in q['parts']),validate=True);r=lzma.decompress(b);assert (len(b),H(b),len(r),H(r))==(q['xz_bytes'],q['xz_sha256'],q['raw_bytes'],q['raw_sha256']);return json.loads(r)
if __name__=='__main__':
 mfile,core=map(pathlib.Path,sys.argv[1:3]);cl=int(sys.argv[3]);m=json.loads(mfile.read_text());q=next(x for x in m['packets']if x['cl']==cl);o=getpart(mfile.parent,q);assert o['class']==cl;print(json.dumps(audit(core,o)))
