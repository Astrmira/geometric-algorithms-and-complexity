import sys,json,itertools,hashlib,gzip,base64,collections
from pathlib import Path
import numpy as np
C=itertools.combinations
sys.path.insert(0,sys.argv[1]);from core import det,dot,mask
P=json.load(open(Path(sys.argv[1])/'banks.json'))[0]['P'];n=len(P);A=[[1,*p,dot(p,p)]for p in P]
J5=list(C(range(n),5));J6=list(C(range(n),6));IDs={mask(J):i for i,J in enumerate(J5)}
base=np.array([det([A[i]for i in J])>0 for J in J5],dtype=bool);assert all(det([A[i]for i in J])!=0 for J in J5)
gp=[]
for B in C(range(n),3):
 z=mask(B)
 for a,b,c,d in C([i for i in range(n)if i not in B],4):
  gp.append([IDs[z|(1<<a)|(1<<b)],IDs[z|(1<<c)|(1<<d)],IDs[z|(1<<a)|(1<<c)],IDs[z|(1<<b)|(1<<d)],IDs[z|(1<<a)|(1<<d)],IDs[z|(1<<b)|(1<<c)]])
gp=np.array(gp,dtype=np.int16);circ=np.array([[IDs[mask(J)^(1<<j)]for j in J]for J in J6],dtype=np.int16)
def adj(mat):
 order=np.argsort(mat.ravel(),kind='stable');ends=np.r_[0,np.cumsum(np.bincount(mat.ravel(),minlength=len(J5)))]
 return [order[ends[i]:ends[i+1]]//6 for i in range(len(J5))]
ga=adj(gp);ca=adj(circ)
TT=sorted(mask(J)for J in C(range(n),3));TI={t:i for i,t in enumerate(TT)}
J6a=np.array(J6,dtype=np.int64);Q=1<<np.arange(6);tpat=np.array([((t>>J6a)&1)@Q for t in TT],dtype=np.uint8)
F5=[mask(J)for J in J5];Ftri=np.array([[TI[mask(T)]for T in C(J,3)]for J in J5],dtype=np.int16)
def cat(z):
 pat=(z@Q).astype(np.uint8);true=~((tpat==pat[None,:])|(tpat^63==pat[None,:])).any(1)
 safe=(true[Ftri].sum(1)==0);return true,safe
def gfail(g):
 a=g[:,0]==g[:,1];b=g[:,2]!=g[:,3];c=g[:,4]==g[:,5];return int(np.count_nonzero((a==b)&(b==c)))
def zfail(z):s=z.sum(1);return int(np.count_nonzero((s<2)|(s>4)))
z0=base[circ]^(np.arange(6)%2==1)[None,:]
truth0,old=cat(z0);assert np.count_nonzero(old)==7 and np.count_nonzero(truth0)==208
raw=Path(sys.argv[2]).read_bytes()if len(sys.argv)>2 and not sys.argv[2].startswith('H4sI')else gzip.decompress(base64.b64decode(sys.argv[2]))
assert len(raw)==104406 and hashlib.sha256(raw).hexdigest()=='105ea92e5964881e96671e99b1ee87a66f29799c9288d3aa0b6b903bf90b0cfe'
E=json.loads(raw);G=E['global_states'];assert len(G)==33 and {x['kind']for x in G}=={'prune'}
out={};tot=collections.Counter();sources=[]
def include(D,z,meta):
 true,safe=cat(z);tot['full_triple_by_circuit_comparisons']+=len(TT)*len(J6)
 if np.any(old&safe):return False
 data=[int(np.count_nonzero(true)),int(np.count_nonzero(safe)),int(np.count_nonzero(true&~truth0)),int(np.count_nonzero(~true&truth0))]
 d=tuple(sorted(D))
 if d in out:assert out[d]==data
 else:out[d]=data
 return True
for x in G:
 D=set(x['D']);b=base.copy();b[list(D)]^=True;g=b[gp];z=b[circ]^(np.arange(6)%2==1)[None,:];assert gfail(g)==0 and zfail(z)==0
 tot['literal_gp_state_checks']+=len(gp);tot['literal_convex_state_checks']+=len(circ)
 assert include(D,z,x['node'])
 if x['remaining']==0:continue
 assert x['remaining']==1;v=0;keep=1
 for i in range(len(J5)):
  if i in D:continue
  g1=g[ga[i]]^(gp[ga[i]]==i);z1=z[ca[i]]^(circ[ca[i]]==i)
  tot['candidate_single_flips']+=1;tot['incident_gp_rechecks']+=len(ga[i]);tot['incident_convex_rechecks']+=len(ca[i])
  if gfail(g1) or zfail(z1):continue
  v+=1;tot['valid_single_flips']+=1
  zz=z.copy();zz[ca[i]]=z1
  if include(D|{i},zz,x['node']):keep+=1
 sources.append([x['node'],v,keep]);print('SOURCE',x['node'],v,keep,flush=True)
assert set(out)=={tuple(x)for x in E['oldcover_endpoints']}
stats={}
for k in [29,30]:
 R=[v for D,v in out.items()if len(D)==k];stats[k]={'count':len(R),'safe_five_counts':dict(sorted(collections.Counter(x[1]for x in R).items())),'minimum':min(x[1]for x in R),'maximum':max(x[1]for x in R),'true_triples':dict(sorted(collections.Counter(x[0]for x in R).items())),'min_Ds':[[*D]for D,v in out.items()if len(D)==k and v[1]==min(x[1]for x in R)]}
r=dict(stats=stats,sources=sources,checks=dict(tot),catalogue=[{'D':list(D),'true_triples':v[0],'safe_fives':v[1],'gains':v[2],'losses':v[3]}for D,v in sorted(out.items(),key=lambda z:(len(z[0]),z[0]))])
s=json.dumps(r,sort_keys=True,separators=(',',':'))+'\n';g=base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode()
print('SUMMARY',json.dumps({k:v for k,v in r.items()if k!='catalogue'},sort_keys=True,separators=(',',':')),flush=True)
print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),'GZSIZE',len(g),flush=True)
for i in range(0,len(g),30000):print('GZCHUNK',g[i:i+30000],flush=True)
