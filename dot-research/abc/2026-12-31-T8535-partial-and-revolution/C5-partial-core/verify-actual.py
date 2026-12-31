"""Independent exact replay of Gale-dual repair support extrema in real rational norm-lift stocks."""
import sys,itertools,math,json,gzip,base64,hashlib,collections
from pathlib import Path
from fractions import Fraction as F
C=itertools.combinations
def mask(X):return sum(1<<i for i in X)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def rowints(A):
 d=math.lcm(*(F(x).denominator for x in A))
 return tuple(int(d*x)for x in A)
# Fraction-free elimination, independent of any floating discovery.
def det(A):
 X=[list(r)for r in A];n=len(X);sg=1;last=1
 for j in range(n-1):
  ii=next((i for i in range(j,n)if X[i][j]),-1)
  if ii<0:return 0
  if ii!=j:X[j],X[ii]=X[ii],X[j];sg=-sg
  a=X[j][j]
  for i in range(j+1,n):
   b=X[i][j]
   for k in range(j+1,n):
    z=a*X[i][k]-b*X[j][k];q,r=divmod(z,last);assert not r;X[i][k]=q
   X[i][j]=0
  last=a
 return sg*X[n-1][n-1]
def minors(Y,k):
 D={}
 for J in C(range(len(Y)),k):
  s=det([Y[i]for i in J]);assert s;D[J]=s
 return D
def sg(D,J):
 return (D[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
def facets(Y,k,D):
 return {mask(J)for J in C(range(len(Y)),k-1)if len({sg(D,J+(x,))for x in range(len(Y))if x not in J})==1}
def positive_supports(Z,q):
 R=[rowints(z)for z in Z];D=minors(R,q);S=set()
 for J in C(range(len(Z)),q+1):
  z=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(len(J))]
  if min(z)>0 or max(z)<0:S.add(mask(J))
 return S,len(D)
def sphere(p):
 s=1+dot(p,p);return [2*x/s for x in p]+[(s-2)/s]
def bounds(t,k):
 if t==1:assert k==1;return 2,2
 h=t//2
 lo=k*(t-1)+2
 hi=2*math.comb(h+k,k)if t%2 else math.comb(h+k,k)+math.comb(h+k-1,k)
 return lo,hi

def check(X,idx):
 Z=X['Z'];A=X['radial'];Y=[]
 for z,a in zip(Z,A):
  w=[a*x for x in z];s=dot(w,w);Y.append((1+s,*[2*x for x in w],s-1))
 Y.extend([(1,0,0,0,1),(1,0,0,0,-1)])
 D=minors(Y,5);n=16;U=(1<<n)-1;F4=facets(Y,5,D);Rep={};bad=set();JS=[]
 for J in C(range(n),6):
  c=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(6)];j=mask(J);a=mask(x for x,z in zip(J,c)if z>0);b=j^a;assert 2<=a.bit_count()<=4
  if a.bit_count()==4:a,b=b,a
  if a.bit_count()==2:Rep[a]=Rep.get(a,b)&b;bad.update(a|1<<x for x in range(n)if not(j>>x&1))
  else:assert a.bit_count()==3;bad.update((a,b))
  JS.append((J,j,a,b))
 ct=collections.Counter();wit=None
 for J,j,a,b in JS:
  actual=tuple(sorted((a,b)))
  base=[];new=[];same_unique=False
  fq=[j^mask(f)for f in C(J,4)if mask(f)in F4]
  R0=[(e,Rep[e]&j,j^(e|(Rep[e]&j)))for u in C(J,2)if (e:=mask(u))in Rep and Rep[e]&j]
  for k in (2,3):
   for x in C(J,k):
    w=mask(x);z=j^w
    if k==3 and w>z:continue
    if k==2 and (w not in Rep or Rep[w]&j!=Rep[w]):continue
    if k==3 and (w not in bad or z not in bad):continue
    if any(q&w==q or q&z==q for q in fq):continue
    pair=tuple(sorted((w,z)));base.append(pair)
    rs=[(e,r,S)for e,r,S in R0 if (S&w==S or S&z==S)and w!=e and z!=e]
    if rs:
     ct['pruned']+=1;ct['min_core_'+str(min(r.bit_count()for e,r,S in rs))]+=1
     if not wit:
      e,r,S=rs[0];wit=dict(bank=idx,J=j,old_candidate=list(pair),actual=list(actual),missing_pair=e,known_repairs=Rep[e],partial_core=r,residual=S,facet_complement=fq)
    else:new.append(pair)
  assert actual in base and actual in new
  if wit and wit['J']==j:wit['old_partition_count']=len(base);wit['new_partition_count']=len(new)
  ct['old_total']+=len(base);ct['new_total']+=len(new);ct['old_unique']+=len(base)==1;ct['new_unique']+=len(new)==1
  ct['changed_sixsets']+=len(new)<len(base);ct['newly_unique']+=len(new)==1 and len(base)>1
 assert ct['old_total']-ct['new_total']==ct['pruned']
 return dict(bank=idx,r=X['r'],target=X['target'],exact_det=len(D),actual_sixsets=len(JS),**dict(ct),witness=wit)
def main():
 data=gzip.decompress(base64.b64decode(Path(sys.argv[1]).read_text().strip(),validate=True));R=[]
 for i,X in enumerate(json.loads(data)):
  r=check(X,i);R.append(r)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 T=collections.Counter()
 for r in R:
  for k,v in r.items():
   if isinstance(v,int)and k not in ('r','target','bank'):T[k]+=v
 print('TOTAL',dict(T),flush=True)
 g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
 if '--emit' not in sys.argv:return
 for rr in sys.stdin:
  if rr.strip()=='END':break
  j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
if __name__=='__main__':main()
