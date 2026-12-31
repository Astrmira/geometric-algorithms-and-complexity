"""Complete check, no SciPy or SymPy: original chart, every rational LP witness, strict physical realization and a violated relational row. Input: python3 -B check-true-projection.py CORE.py parent3-00.b64 true-projection-stock-0.b64 [stock-1.b64]. Each stock bundle holds inner box, realizable physical counterexample, and LP witnesses."""
import lzma,base64,json,pathlib,sys,itertools,math,hashlib
from fractions import Fraction as F
if not __debug__:raise RuntimeError('Do not use -O')
from functools import cmp_to_key
if not __debug__: raise RuntimeError("use without -O")
from fractions import Fraction as F
from functools import lru_cache
def at_lohi(x):
 s=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(22));return s,s+x**45/45
a,b=at_lohi(F(1,5));c,d=at_lohi(F(1,239));ten=10**18
pl=F(3141592653589793238,ten);ph=pl+F(1,ten)
assert pl<16*a-4*d<16*b-4*c<ph
def floorF(x):return x.numerator//x.denominator
def roundbounds(x,r):
 scale=10**24
 return F(floorF((x-r)*scale),scale),F(-floorF(-(x+r)*scale),scale)
@lru_cache(None)
def cb(t):
 assert 0<t<1
 if t==F(1,2):return F(0),F(0)
 if t>F(1,2):
  l,h=cb(1-t);return -h,-l
 x=(pl+ph)*t/2;dr=(ph-pl)*t/2
 # Taylor's inequality on the exact rational midpoint, and the Lipschitz
 # error dr for replacing the unknown true angle by that midpoint.
 sin0=sum((-1)**j*x**(2*j+1)/math.factorial(2*j+1) for j in range(15))
 cos0=sum((-1)**j*x**(2*j)/math.factorial(2*j) for j in range(15))
 sl,sh=roundbounds(sin0,dr+x**30/math.factorial(30))
 cl,ch=roundbounds(cos0,dr+x**29/math.factorial(29))
 assert sl>0
 values=[v/h for v in (cl,ch) for h in (sl,sh)]
 return min(values),max(values)


def phasecmp(z,w):
 def half(z):return int(z[1]<0 or (z[1]==0 and z[0]<0))
 assert z!=(0,0) and w!=(0,0)
 h=half(z)-half(w)
 if h:return (h>0)-(h<0)
 d=z[0]*w[1]-z[1]*w[0]
 return (d<0)-(d>0)
def add(x,y):
 a,z=x;b,w=y
 v=(z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0])
 return a+b+int(phasecmp(v,z)<0),v
def power(x,q):
 assert q>=0;v=(0,(1,0))
 while q:
  if q&1:v=add(v,x)
  x=add(x,x);q//=2
 return v
def strict_phase_sum(row,S):
 pos=neg=(0,(1,0))
 for j,v in enumerate(row):
  if not v:continue
  if j==87:z=(-1,0)
  else:
   assert j in S;f=S[j];z=(-f.numerator,f.denominator)
  if v>0:pos=add(pos,power((0,z),v))
  else:neg=add(neg,power((0,z),-v))
 return pos[0]>neg[0] or (pos[0]==neg[0] and phasecmp(pos[1],neg[1])>0)

def defenv(core):
 assert hashlib.sha256(core).hexdigest()=='be57082a1534b04b82f53125e8d2bee0caab70561beb7763d3ddc36402e962df'
 c=core.decode();mark="while True:"+chr(10)+" line=sys.stdin.readline()";u=c[:c.index(mark,c.index('def pathok(p):'))]
 # Deterministically prune irrelevant subtrees, after hashing the unmodified core.
 # At the target ancestor record the entire ordered local row bank.
 sig='def walk(rows,arcs,comps,c,path,seenb,seenl):'
 assert u.count(sig)==1
 u=u.replace(sig,sig+"\n if path==TARGET:\n  CAPTURE.append(rows);return\n if not TARGET.startswith(path+'.'):return")
 en={};exec(compile(u,'pinned-path-pruned-native-prefix','exec'),en);return en
def run(core,pb,records):
 er=defenv(core);wv,base,ars,cmp=er['class_rows'](3);assert len(base)==227564 and er['AT'][3][1][0]==(3588788773021710,22,1)
 packed=base64.b64decode(b''.join(pb.split()),validate=True)
 assert hashlib.sha256(packed).hexdigest()=='352789f72ca956247d5852c2064d743ac28fbccdbe9b9d79c235f8a0cdaf02f9'
 parraw=lzma.decompress(packed);assert hashlib.sha256(parraw).hexdigest()=='7b2099fa9a3330a6798683e34d8d17de523ba508507cc77be17673ffa8519f52'
 par=json.loads(parraw);assert par['cl']==3 and par['base']==er['base_digest'](base)
 def sparse(r):return tuple((i,w) for i,w in enumerate(r) if w)
 b_sparse=[sparse(row) for row in base]
 for bundle in records:
  d=bundle['stock'];path=d['path'];assert d['class']==3 and path in par['parent_ancestor_branches'] and any(h.startswith(path+'.') for h in par['parent_holes'])
  er['TARGET']=path;er['CAPTURE']=[];anc={};v=path
  while '.' in v:v=v.rsplit('.',1)[0];anc[v]=par['parent_ancestor_branches'][v]
  er['walk'](er['RowBank'](base),ars,cmp,{'s':str(wv),'cls':3,'bank':{},'branches':anc},'root',set(),set())
  assert len(er['CAPTURE'])==1;bank=er['CAPTURE'][0];fr=b_sparse+[sparse(row) for row in bank.extra]
  assert len(fr)==bundle['row_count']
  pts=[];checks=0
  for vv in bundle['strict_lp_points']:
   zz=list(map(F,vv));assert len(zz)==87 and min(zz)>=0 and zz[86]>0
   den=math.lcm(*(z.denominator for z in zz));nums=[int(z*den) for z in zz]+[den]
   assert all(sum(v*nums[j] for j,v in rr)<=0 for rr in fr)
   pts.append(zz);checks+=len(fr)
  assert pts
  caps=d['caps'];assert len(caps)==162
  for f,e,k,arg in caps:
   j=28*f+e;t=F(arg)
   assert max(z[j] for z in pts)>t if k else min(z[j] for z in pts)<t
  print('NATIVE LP AND INNER BOX',path,len(pts),'strict original feasible LP witnesses;',checks,'integer row tests;',len(caps),'strict bracketing sides',flush=True)
  physical(wv,base,d)
def physical(w,base,d):
 E=list(itertools.combinations(range(8),2));et=22;v0,v1=E[et];J=[j for j in range(7) if j!=v0]
 assert d['class']==3 and d['gaps']==J and d['order_signs']==56
 r,t,rev=d['metric'];r,t=F(r),F(t)
 assert type(rev)==bool and F(32403,10000)<r<F(33167,10000) and -1<t<1
 D=r*(1+t*t);a=(r*r+t*t)/D;c=(1+r*r*t*t)/D;b=(r*r-1)*t/D
 if rev:a,c=c,a
 assert a*c-b*b==1 and a>0 and c>0 and a+c==r+1/r
 h=list(map(F,d['h']));Y=list(map(F,d['Y']));assert min(h)>0 and sum(h)==1 and len(Y)==8 and Y[0]==0 and Y[v1]>Y[v0]
 X=[sum((z for g,z in zip(J,h) if g<j),F(0)) for j in range(8)]
 T=sorted(itertools.combinations(range(8),3),key=lambda v:(v[2],v[0]))
 for i,(j,k,l) in enumerate(T):
  ar=(X[k]-X[j])*(Y[l]-Y[j])-(X[l]-X[j])*(Y[k]-Y[j]);assert ar*(1 if w&(1<<i) else -1)>0
 S={}
 for e,(j,k) in enumerate(E):
  if e==et:assert X[j]==X[k];continue
  assert X[j]<X[k];m=(Y[k]-Y[j])/(X[k]-X[j])
  for f,z in enumerate((m,c*m+b,a*m-b)):S[28*f+e]=z
 capset=set();marg=[]
 for f,e,k,p in d['caps']:
  i=28*f+e;assert i in S and k in (0,1) and (i,k) not in capset;capset.add((i,k));L,U=cb(F(p))
  gap=-U-S[i] if k else S[i]+L
  assert gap>0;marg.append(gap)
 assert len(capset)==162
 n=d['row'];idx=n['index'];assert n['scope']=='base' and idx<len(base)
 row=base[idx];assert [[i,v] for i,v in enumerate(row) if v]==n['terms'] and not any(row[84:87])
 assert all((str(i) in n['angles'])==bool(v) for i,v in enumerate(row[:84]))
 low=F(row[87]); 
 for j,v in enumerate(row[:84]):
  if not v:continue
  l,u=map(F,n['angles'][str(j)]);assert 0<=l<u<=1 and (l==0 or -cb(l)[0]<S[j]) and (u==1 or S[j]<-cb(u)[1]);low+=v*(l if v>0 else u)
 assert low==F(n['positive_lower']) and low>0
 assert strict_phase_sum(row,S)
 print('PASS',d['path'],len(capset),'strict angular caps, 56 strict triples, native row',idx,'violated >',low,'pi; independent wrapped-complex exact sign passed')

if __name__=='__main__':
 core=pathlib.Path(sys.argv[1]).read_bytes();pb=pathlib.Path(sys.argv[2]).read_bytes();rr=[json.loads(lzma.decompress(base64.b64decode(b''.join(pathlib.Path(p).read_bytes().split()),validate=True))) for p in sys.argv[3:]];assert rr
 run(core,pb,rr)
