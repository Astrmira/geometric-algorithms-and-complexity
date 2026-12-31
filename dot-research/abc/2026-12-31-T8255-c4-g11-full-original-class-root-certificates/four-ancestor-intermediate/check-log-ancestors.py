"""Independent exact checker for a complete named G11 original ancestor, real log-area/length Farkas. Standard library only. Inputs: script, pinned native incremental-audit.py, class parent-00.b64, exact packet .b64."""
import math,itertools,pathlib,sys,json,lzma,base64,hashlib
from fractions import Fraction as F
from functools import lru_cache
if not __debug__:raise RuntimeError('do not use -O')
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



@lru_cache(None)
def boxdir_shapes(w):
 E=list(itertools.combinations(range(8),2));ei={s:i for i,s in enumerate(E)};tri=sorted(itertools.combinations(range(8),3),key=lambda t:(t[2],t[0]));tid={v:i for i,v in enumerate(tri)}
 def pos(a,b,c):
  t=(a,b,c);return bool(((w>>tid[tuple(sorted(t))])&1) ^ (sum(t[i]>t[j] for i,j in [(0,1),(0,2),(1,2)])%2))
 def edge(i,j):return ei[tuple(sorted((i,j)))]
 out=[]
 for p in itertools.combinations(range(8),4):
  for tail in itertools.permutations(p[1:]):
   I=(p[0],)+tail
   if not all(pos(I[i],I[(i+1)%4],I[(i+2)%4]) for i in range(4)):continue
   a,b,c,d=I;e,f=edge(a,c),edge(b,d);out.append((I,(e,f,edge(a,b),edge(c,d))));out.append((I,(e,f,edge(b,c),edge(d,a))));break
 return out

def direction_orders(w):
 # For the chart's fixed increasing horizontal site order, triple slope order is forced.
 T=sorted(itertools.combinations(range(8),3),key=lambda t:(t[2],t[0]));E=list(itertools.combinations(range(8),2));idx={e:i for i,e in enumerate(E)};known={}
 for k,(a,b,c) in enumerate(T):
  q=[idx[a,b],idx[a,c],idx[b,c]]
  if not(w>>k&1):q=q[::-1]
  for i,j in itertools.combinations(q,2):known[i,j]=1;known[j,i]=-1
 return known
def orientdiff(high,low,known):
 return (high,low) if known[low,high]==1 else (low,high)

from functools import lru_cache
@lru_cache(None)
def jobs(w):
 E=list(itertools.combinations(range(8),2));ei={t:i for i,t in enumerate(E)};conv={tuple(sorted(I)) for I,q in boxdir_shapes(w)};J=[]
 for I in itertools.combinations(range(8),5):
  Z=[set(t)for t in itertools.combinations(I,4) if t in conv]
  if len(Z)!=3:continue
  pair=set.intersection(*Z);assert len(pair)==2;triple=sorted(set(I)-pair)
  for i,j in itertools.combinations(triple,2):
   rest=sorted(set(I)-{i,j});U=[ei[tuple(sorted((i,k)))]for k in rest];V=[ei[tuple(sorted((j,k)))]for k in rest]
   J.append((I,i,j,U,V))
 return J

def area_jobs(w):
 E=list(itertools.combinations(range(8),2));ei={t:i for i,t in enumerate(E)};res=set()
 for I,i,j,U,V in jobs(w):
  conv={tuple(sorted(z))for z,qq in boxdir_shapes(w)};pair=set.intersection(*(set(t)for t in itertools.combinations(I,4) if t in conv));k,=(set(I)-pair-{i,j})
  for l in pair:
   def e(a,b):return ei[tuple(sorted((a,b)))]
   f=(e(i,k),e(j,k),e(i,l),e(j,l))
   res.add((i,j,k,l,f))
 return sorted(res)
def area_terms(f):
 a,b,c,d=f;return ((a,b),(c,d),(b,d),(a,c))

from fractions import Fraction as F
from functools import lru_cache
import math,json
def flr(x):return x.numerator//x.denominator
def iceil(x):return -flr(-x)
def floorD(x,D):return F(flr(x*D),D)
def ceilD(x,D):return F(iceil(x*D),D)
@lru_cache(None)
def log_unit(v):
 assert 1<=v<=2
 y=(v-1)/(v+1);N=14;S=2*sum(y**(2*k+1)/(2*k+1)for k in range(N));rem=2*y**(2*N+1)/((2*N+1)*(1-y*y))
 D=10**15;return floorD(S,D),ceilD(S+rem,D)
@lru_cache(None)
def log_Q(v):
 v=F(v);assert v>0;k=v.numerator.bit_length()-v.denominator.bit_length();q=v/(F(2)**k)
 if q<1:q*=2;k-=1
 assert 1<=q<2
 a,b=log_unit(q);c,d=log_unit(F(2));return (a+k*c,b+k*d)if k>=0 else(a+k*d,b+k*c)
@lru_cache(None)
def log_sine(t):
 assert 0<t<1
 l,u=cb(t);v=max(l*l,u*u);w=0 if l*u<=0 else min(l*l,u*u);D=10**13
 # Round outward in absolute rational sine-squared first to keep logarithm inputs small.
 s=1/(1+v);z=1/(1+w);err=10**18
 ls=floorD(s,err);us=ceilD(F(z),err)
 if not ls:ls=s
 a=log_Q(ls)[0]/2;b=log_Q(us)[1]/2;return floorD(a,D),ceilD(b,D)
@lru_cache(None)
def log_tangent(t):
 a,b=log_sine(t);l,u=cb(t);D=10**9;xl=F(3141592653589793238,10**18);xh=xl+F(1,10**18)
 W=[i*j for i in (xl,xh)for j in(l,u)];m=F(round((min(W)+max(W))*D/2),D);B=ceilD(b-m*t+max(abs(m-min(W)),abs(m-max(W))),D)
 return m,B
@lru_cache(None)
def log_secant(l,u):
 assert 0<l<u<1
 a=log_sine(l)[0];b=log_sine(u)[0];m=(b-a)/(u-l);return m,a-l*m
def emit(L,p,x):L[p]=L.get(p,0)+x
def true_row(tag,nf):
 # Native scalar variables 0..86, log edge lengths 87..170, common log double areas 171..226, constant 227.
 L={};t=tag[0]
 if t in ('tangent','secant'):
  k,h,u,v,a,b=tag[1:7];assert nf(k,h,u,v,a,b);off=87+28*k
  if t=='tangent':
   x=F(str(tag[7]));m,c=log_tangent(x);coef=[(171+h,1),(off+u,-1),(off+v,-1),(a,-m),(b,m),(227,-c)]
  else:
   l,z=map(F,tag[7:9]);m,c=log_secant(l,z);coef=[(171+h,-1),(off+u,1),(off+v,1),(a,m),(b,-m),(227,c)]
 elif t=='five-area':
  i,j,k,l=tag[1:];T={f:q for q,f in enumerate(itertools.combinations(range(8),3))};assert (i,j,k,l) in LEGAL_AREA
  coef=[(171+T[tuple(sorted(ids))],s)for ids,s in [((i,j,k),1),((i,j,l),1),((j,k,l),-1),((i,k,l),-1)]]+[(227,-log_Q(F(3600,121))[1])]
 elif t=='weak-length-distortion':
  k,j,s=tag[1:];assert k in (1,2)and 0<=j<28 and s in(-1,1);coef=[(87+28*k+j,s),(87+j,-s),(227,-log_Q(F(11))[1])]
 else:raise ValueError(t)
 for p,x in coef:emit(L,p,F(x))
 L.pop(87,None) # global units: base edge 0 has log length 0.
 return {p:x for p,x in L.items()if x}
def nf_factory(w):
 ref=set();T=list(itertools.combinations(range(8),3));E=list(itertools.combinations(range(8),2));ei={e:i for i,e in enumerate(E)};orders=direction_orders(w)
 for h,st in enumerate(T):
  for s in st:
   v=[i for i in st if i!=s];u,t=[ei[tuple(sorted((s,i)))]for i in v];a,b=orientdiff(u,t,orders)
   for k in range(3):ref.add((k,h,u,t,28*k+a,28*k+b))
 return lambda *x:tuple(x) in ref
def caprow(a,b,v,which):
 # Counterexample to lower bound d>=v: d<=v. Counterexample to upper: d>=v.
 sg=1 if which=='lo' else -1
 row=[0]*88;row[a]=sg*v.denominator;row[b]=-sg*v.denominator;row[87]=-sg*v.numerator
 return tuple(row)

def read_packet(path):
 return json.loads(lzma.decompress(base64.b64decode(''.join(pathlib.Path(path).read_text().split()),validate=True)))
def verify_native(path,par,pack):
 core=pathlib.Path(path).read_bytes();assert hashlib.sha256(core).hexdigest()=='be57082a1534b04b82f53125e8d2bee0caab70561beb7763d3ddc36402e962df';s=core.decode();s=s[:s.index('while True:\n line=sys.stdin.readline()',s.index('def pathok(p):'))]
 env={};exec(compile(s,'audited-native','exec'),env)
 cl=pack['class'];assert cl in (2,3)and par['cl']==cl
 # Parent commitments concern the full native delta04 holes, not merely a chosen suffix list.
 expected={2:(1534,'065c6241df95547ff6305c962e22a0cb692fbd022a6df0c81a2592a94bab75ae'),3:(2148,'f38a5630dc04d95d84577447dd65d43815dcce539deb0faca3683b3690ae5c5a')};holes=par['parent_holes'];assert (len(holes),hashlib.sha256(('\n'.join(sorted(holes))+'\n').encode()).hexdigest())==expected[cl]
 P=pack['path'];assert env['pathok'](P);names=[P];parents={}
 while names[-1]!='root':
  z=names[-1].rsplit('.',1)[0];names.append(z);parents[z]=par['parent_ancestor_branches'][z]
 w,B,ar,comp=env['class_rows'](cl);assert env['base_digest'](B)==par['base'];seen=set();env['CURRENT_HOLES']={}
 env['walk'](env['RowBank'](B),ar,comp,{'s':str(w),'cls':cl,'bank':{},'branches':parents},'root',seen,set());assert seen==set(parents) and P in env['CURRENT_HOLES']
 rows=env['RowBank'](B,env['CURRENT_HOLES'][P]);assert any(p==P or p.startswith(P+'.') for p in holes)
 return env,w,rows,[p for p in holes if p==P or p.startswith(P+'.')]
def validate(pack,env,w,rows):
 global LEGAL_AREA
 assert pack['status']=='exact positive target and all literal native cap witnesses'
 nf=nf_factory(w);LEGAL_AREA={(i,j,k,l)for i,j,k,l,z in area_jobs(w)}
 caps={};ct=lt=0
 for c in pack['caps']:
  a,b,k,v=c['a'],c['b'],c['side'],F(c['value']);assert type(a)==type(b)==int and 0<=a<84 and 0<=b<84 and a!=b and k in ('lo','hi') and 0<v<1
  key=(a,b,k,v);assert key not in caps;cap=caprow(a,b,v,k);cert=c['farkas'];assert any(j==len(rows)for j,ww in cert['weights'])
  env['checkcert'](rows+[cap],cert);caps[key]=c;ct+=len(cert['weights'])
 X={};weights=pack['native_weights'];assert len({j for j,ww in weights})==len(weights)
 for j,ww in weights:
  q=F(ww);assert 0<=j<len(rows) and type(j)==int and q>0
  for k,t in enumerate(rows[j]):
   if t:emit(X,227 if k==87 else k,q*t)
 used=set();c_types={}
 for tag,ww in pack['physics']:
  q=F(ww);assert q>0
  assert (tag[0]=='tangent' and len(tag)==8) or (tag[0]=='secant' and len(tag)==9)
  c_types[tag[0]]=c_types.get(tag[0],0)+1
  if tag[0]=='secant':
   a,b=tag[5:7];l,u=map(F,tag[7:]);used.update([(a,b,'lo',l),(a,b,'hi',u)])
  for j,v in true_row(tag,nf).items():emit(X,j,q*v)
 assert used==set(caps) and all(not X.get(k,0)for k in range(87,227));B={k:2 if k in (84,85)else 1 for k in range(87)}
 gap=X.get(227,F(0))+sum(min(0,B[k]*X.get(k,0))for k in range(87));assert gap==F(pack['exact_margin'])>0
 print('NATIVE REAL LOG-FIBER CERT',pack['class'],pack['path'],'native row count',len(rows),'original rows used',len(weights),'physics',c_types,'caps',len(caps),'original cap weights',ct,'strict positive rational margin',str(gap),'≈',float(gap))

def digest(x):return hashlib.sha256(x).hexdigest()
def holehash(P):return digest(('\n'.join(sorted(P))+'\n').encode())
def checked_read(d,s):
 z=base64.b64decode(''.join(''.join((d/n).read_text().split()) for n in s['parts']),validate=True);assert (len(z),digest(z))==(s['xz_bytes'],s['xz_sha256'])
 raw=lzma.decompress(z);assert (len(raw),digest(raw))==(s['raw_bytes'],s['raw_sha256']);return json.loads(raw)
def replay(mfile,corefile,wavefolder,full=False):
 mfile,corefile,D=map(pathlib.Path,(mfile,corefile,wavefolder));M=json.loads(mfile.read_text());D0=mfile.parent;wm=json.loads((D/'manifest-ancestor-wave2.json').read_text());Vsrc=(D/'replay-v7.py').read_bytes()
 assert digest(Vsrc)=='2c3e6f336acc652d7ed546f4923ba4cad49420d58af239dca1fc057a40c094b6';v={'__name__':'prior_wave2'};exec(compile(Vsrc,'prior-wave2-v7','exec'),v)
 assert digest(corefile.read_bytes())=='be57082a1534b04b82f53125e8d2bee0caab70561beb7763d3ddc36402e962df'
 H={2:('a039032c0ead3c43b01fc0d54bacf46c72a1debe3200362e1a0f03d9b85858e7','4c6ac70e5b263fd2b49bcf46d669954a640892dcc437478337df1dd6eea9063d'),3:('7b2099fa9a3330a6798683e34d8d17de523ba508507cc77be17673ffa8519f52','9a8af66689d2ce5adc011df588013236a2c0aa48bd263e9fe1861f342c0ab7a4')}
 combined={};seen=set()
 for C in wm['classes']:
  cl=C['class'];assert cl in H and cl not in seen;seen.add(cl);assert (C['parent_context']['raw_sha256'],C['expected_replay_packet']['raw_sha256'])==H[cl]
  par=checked_read(D,C['parent_context']);out=checked_read(D,C['expected_replay_packet'])
  if full:
   rr=[(b['id'],v['readpacket'](D,b))for b in C['new_packets']]
   assert v['check'](cl,par,rr,corefile.read_text())==out
  rem=(set(par['parent_holes'])-set(z for b in out['packets'].values() for z in b['covered_roots']))|set(out['residual']);assert (len(rem),holehash(rem))==(out['remaining'],out['remaining_sha256'])
  forbidden=set();old=set();stats=[]
  for q in M['packets']:
   if q['cl']!=cl:continue
   p=checked_read(D0,q);assert (p['path'],p['class'])==(q['path'],cl);env,w,rows,desc=verify_native(corefile,par,p);validate(p,env,w,rows)
   a=p['path'];cur={n for n in rem if n==a or n.startswith(a+'.')};stats.append([a,len(desc),len(cur),len(p['caps']),sum(len(t['farkas']['weights'])for t in p['caps'])]);old.update(desc);forbidden.update(cur)
   del env,w,rows,desc,p;__import__('gc').collect()
  remains=rem-forbidden;row={'baseline':len(rem),'distinct_delta04_descendants':len(old),'distinct_removed':len(forbidden),'after':len(remains),'after_sha256':holehash(remains),'ancestor_rows':stats}
  combined[str(cl)]=row;print('EXACT OVERLAY',cl,json.dumps(row,sort_keys=True))
 assert seen=={2,3} and combined==M['wave2_overlay'];print('UNRESOLVED',sum(r['after'] for r in combined.values()),'unknowns on wave2 overlay only; not global G11.')
if __name__=='__main__':
 if len(sys.argv)not in(4,5) or (len(sys.argv)==5 and sys.argv[4]!='--repeat-full-wave2'):raise SystemExit('usage: check-log-ancestors.py manifest.json incremental-audit.py WAVE2_DIRECTORY [--repeat-full-wave2]')
 replay(*sys.argv[1:4],len(sys.argv)==5)
