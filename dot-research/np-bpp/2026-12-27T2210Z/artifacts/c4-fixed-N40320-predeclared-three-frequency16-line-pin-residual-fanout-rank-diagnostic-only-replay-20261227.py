#!/usr/bin/env python3
# Read-only fixed N40320 three predeclared high-frequency line projection, structure only.
# Usage: python replay.py RAW_JSON MANIFEST_JSON
# Manifest's named type/map fragments must be sibling files. No files written.
# Fixed raw SHA. No objective search, target word, or tuning.
import sys,json,hashlib,collections,pathlib

rawpath=pathlib.Path(sys.argv[1])
manifestpath=pathlib.Path(sys.argv[2])
raw=rawpath.read_bytes()
sha=hashlib.sha256(raw).hexdigest()
assert sha=="245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e"
stock=json.loads(raw)
N=stock["N"]; rows=stock["rows"]
assert N==40320 and len(rows)==N
assert all(len(r)==3 and len(set(r))==3 for r in rows)
assert len(set(tuple(sorted(r)) for r in rows))==N
deg=collections.Counter(v for r in rows for v in r)
assert set(deg)==set(range(N)) and all(v==3 for v in deg.values())

man=json.loads(manifestpath.read_bytes())
def parts(which):
    ans=[]
    for rec in man[which]:
        b=(manifestpath.parent/rec["name"]).read_bytes()
        assert hashlib.sha256(b).hexdigest()==rec["sha256"]
        part=json.loads(b); assert len(part)==rec["count"]
        ans.extend(part)
    return ans
types=parts("type_parts"); mp=parts("map_parts")
assert len(types)==632 and len(mp)==N and len(set(tuple(t) for t in types))==len(types)
assert all(0<=t<len(types) for t in mp)
hist=collections.Counter(tuple(sorted(mp[v] for v in r)) for r in rows)
assert sum(hist.values())==N and len(hist)==324

def bits(x):
    while x:
        a=x&-x; yield a.bit_length()-1; x^=a

def rank(vectors):
    B={}
    for x in vectors:
        while x:
            i=x.bit_length()-1
            if i not in B:B[i]=x;break
            x^=B[i]
    return len(B)

def coords(vectors):
    B={}; cc=[]; d=0
    for x in vectors:
        y=x; c=0
        while y:
            i=y.bit_length()-1
            if i not in B:break
            p,a=B[i]; y^=p; c^=a
        if y:
            v=1<<d; d+=1
            B[y.bit_length()-1]=(y,c^v); cc.append(v)
        else:cc.append(c)
    return d,cc

def rr(eqs,dim):
    B={}
    rhs=1<<dim; mask=rhs-1
    for x in eqs:
        for i in sorted(B,reverse=True):
            if (x>>i)&1:x^=B[i]
        n=x&mask
        if not n:
            if x&rhs:return None
            continue
        i=n.bit_length()-1
        for j,p in list(B.items()):
            if (p>>i)&1:B[j]=p^x
        B[i]=x
    piv=sorted(B,reverse=True)
    assert all(((B[j]>>i)&1)==(i==j) for i in piv for j in piv)
    return B

def rrtup(eqs,dim):
    B=rr(eqs,dim)
    return None if B is None else tuple(B[i] for i in sorted(B,reverse=True))

d,f=coords(int(t[0],16) for t in types)
off=[int(t[1]) for t in types]
assert d==307
rhs=1<<d; mask=rhs-1
assert all((f[a]^f[b]^f[c])==0 and (off[a]^off[b]^off[c])==1 for a,b,c in hist)
def defecteq(a,b):
    return rrtup([f[a]^(rhs if not off[a] else 0),
                  f[b]^(rhs if not off[b] else 0)],d)

# First-seen order in sorted actual signed-type row triples, to match fixed enumeration.
defs=[]; bykey={}; weights=[]; identgood=0
for (a,b,c),w in sorted(hist.items()):
    e=defecteq(a,b)
    assert e==defecteq(b,a)==defecteq(a,c)==defecteq(b,c)
    if e is None:
        identgood+=w; continue
    if e not in bykey:
        bykey[e]=len(defs); defs.append(e);weights.append(0)
    weights[bykey[e]]+=w
assert len(defs)==224 and identgood==24192
assert all(len(e)==2 for e in defs)
plane=[([z&mask for z in e],[int(bool(z&rhs)) for z in e]) for e in defs]

# Finest active plane-joined components.
pd,pc=coords(a for P,v in plane for a in P)
assert pd==259
pa=list(range(pd))
def root(i):
    while pa[i]!=i:
        pa[i]=pa[pa[i]];i=pa[i]
    return i
def join(i,j):
    i,j=root(i),root(j)
    if i!=j:pa[i]=j
for i in range(0,len(pc),2):
    a=list(bits(pc[i]|pc[i+1]))
    for j in a[1:]:join(a[0],j)
cdim=collections.Counter(root(i) for i in range(pd))
groups=collections.defaultdict(list)
for i in range(len(plane)):
    groups[root(next(bits(pc[2*i]|pc[2*i+1])))].append(i)
giant=next(v for k,v in groups.items() if cdim[k]==115)
assert len(giant)==128 and sum(weights[i] for i in giant)==9216
assert len(groups)==49

# Exact three normal-line plane relations and forbidden homogeneous values.
normals=[]; lineid={}; uses=collections.defaultdict(list); grow=[]
for idx in giant:
    (a,b),(u,v)=plane[idx]
    ls=[]
    for z,val in [(a,u),(b,v),(a^b,u^v)]:
        if z not in lineid:
            lineid[z]=len(normals);normals.append(z)
        j=lineid[z];ls.append(j);uses[j].append((idx,val))
    grow.append((idx,ls,[u,v,u^v],weights[idx]))
assert len(normals)==243 and rank(normals)==115
allrels=[sum(1<<j for j in ls) for _,ls,v,w in grow]
assert rank(allrels)==128 and len(normals)-rank(allrels)==rank(normals)
assert all(normals[ls[0]]^normals[ls[1]]^normals[ls[2]]==0 for _,ls,v,w in grow)
assert collections.Counter(map(len,uses.values()))=={1:192,3:48,16:3}

private=[]; residual=[]
for row in grow:
    idx,ls,v,w=row
    cnt=sum(len(uses[j])==1 for j in ls)
    if cnt==0:residual.append(row)
    elif cnt==2:private.append(row)
    else:raise AssertionError("unexpected private-line count")
assert len(residual)==32 and len(private)==96
shared=sorted(set(j for _,ls,v,w in residual for j in ls))
assert len(shared)==51
sid={x:i for i,x in enumerate(shared)}
R=rr([sum(1<<sid[j] for j in ls) for _,ls,v,w in residual],len(shared))
assert len(R)==32
free=[i for i in range(len(shared)) if i not in R]
assert len(free)==19
basis=[]
for k in free:
    basis.append((1<<k)|sum(1<<p for p,row in R.items() if (row>>k)&1))


# One predeclared diagnostic: pin exactly the three frequency16 giant normal lines,
# AFTER the already verified 96 two-private plane projection, without assigning
# any RHS or evaluating any objective. Homogeneous projection is branch-value independent.
hubs=sorted(j for j in uses if len(uses[j])==16)
assert hubs==[6,13,35]
B={}
for j in hubs:
    x=normals[j]
    while x:
        i=x.bit_length()-1
        if i not in B:B[i]=x;break
        x^=B[i]
assert len(B)==3
def red(x):
    for i in sorted(B,reverse=True):
        if (x>>i)&1:x^=B[i]
    return x
assert rank(normals[j] for j in shared)==19
pn={j:red(normals[j]) for j in shared}
vlist=[];vindex={};aliases=collections.defaultdict(list)
# First occurrence order within the actual residual physical plane list.
for idx,ls,forbid,w in residual:
    for j in ls:
        z=pn[j]
        if not z:continue
        if z not in vindex:vindex[z]=len(vlist);vlist.append(z)
for j in sorted(shared):
    if pn[j]:aliases[vindex[pn[j]]].append(j)
assert len(vlist)==24 and rank(vlist)==16
assert sorted(map(len,aliases.values()))==[2]*24
pcnt=collections.Counter(); plane_rows=collections.defaultdict(list)
unary_rows=[]
for idx,ls,forbid,w in residual:
    zz=[pn[j] for j in ls]
    assert zz[0]^zz[1]^zz[2]==0
    nz=sorted(set(z for z in zz if z))
    assert w==72
    if len(nz)==3:
        ss=tuple(sorted(vindex[z] for z in nz))
        plane_rows[ss].append(idx)
        pcnt[2]+=1
    elif len(nz)==1:
        unary_rows.append((idx,vindex[nz[0]]))
        pcnt[1]+=1
    else:
        assert not nz
        pcnt[0]+=1
assert pcnt=={1:24,2:8}
assert len(plane_rows)==8
fan=collections.Counter(j for p in plane_rows for j in p)
assert fan=={j:1 for j in range(24)}
assert collections.Counter(j for i,j in unary_rows)==fan
re=rank(sum(1<<j for j in p) for p in plane_rows)
extra=len(vlist)-rank(vlist)-re
assert re==8 and extra==0
print(json.dumps(dict(raw_sha256=sha,hubs=hubs,
    hub_normals=[hex(normals[j]) for j in hubs],pin_rank=len(B),
    original_shared_lines=len(shared),original_shared_rank=19,
    projected_distinct_lines=len(vlist),projected_rank=rank(vlist),
    projected_plane_hist=dict(pcnt),projected_planes=len(plane_rows),
    projected_plane_line_frequency=dict(collections.Counter(fan.values())),
    projected_plane_relation_rank=re,extra_relation_rank=extra,
    alias_pairs=[aliases[i] for i in range(len(vlist))],
    projected_normals=[hex(z) for z in vlist],
    unary_row_types=sorted(unary_rows),
    ternary_row_types=[dict(lines=p,rows=ids) for p,ids in plane_rows.items()]),
    sort_keys=True))
