
"""Lossless arithmetic evidence transport. Standard library only.
Each class is one canonical sorted binary stream, then XZ. Decoder reconstructs
every path, branch, positive integral weight and stored exact target.
No proof is accepted by this transport alone; the exact checker replays decoded records.
"""
import json,base64,lzma,hashlib
MAGIC=b'C4GX1'
def putv(out,v):
    assert type(v)==int and v>=0
    while v>=128:out.append((v&127)|128);v>>=7
    out.append(v)
def getv(data,pos):
    u=0;sh=0
    while True:
       assert pos<len(data)
       a=data[pos];pos+=1;u|=(a&127)<<sh
       if a<128:return u,pos
       sh+=7
def pathkey(z):
    p=z["path"].split(".");assert p[0]=="root"
    q=tuple(map(int,p[1:]));assert all(x>=0 for x in q)
    assert z["path"]=="root"+"".join("."+str(x) for x in q)
    return q
def canon(z):
    if z["kind"]=="branch":
       assert set(z)=={"path","kind","branch"};return z
    assert z["kind"]=="leaf" and set(z)=={"path","kind","cert"}
    c=z["cert"];assert set(c)<=set(("den","weights","target","coord"))
    co=c.get("coord",87)
    assert type(co)==int and co in (86,87)
    # Preserve every integral coefficient and row index. Normal sorted records are canonical.
    ww=sorted((int(i),str(int(v))) for i,v in c["weights"])
    tt=sorted((int(i),str(int(v))) for i,v in c["target"])
    assert all(v>0 for i,v in [(i,int(v)) for i,v in ww+tt])
    assert len(set(i for i,v in ww))==len(ww)
    assert len(set(i for i,v in tt))==len(tt)
    return {"path":z["path"],"kind":"leaf","cert":{"coord":co,"den":str(int(c["den"])),"weights":[list(a) for a in ww],"target":[list(a) for a in tt]}}
def encode(cl,records):
    zz=sorted((canon(z) for z in records),key=pathkey)
    assert len(set(map(pathkey,zz)))==len(zz)
    out=bytearray(MAGIC);putv(out,cl);putv(out,len(zz));prev=()
    for z in zz:
       Q=pathkey(z);i=0
       while i<min(len(Q),len(prev)) and prev[i]==Q[i]:i+=1
       putv(out,i);putv(out,len(Q)-i)
       for x in Q[i:]:putv(out,x)
       prev=Q
       if z["kind"]=="branch":
          out.append(1);b=json.dumps(z["branch"],separators=(",",":")).encode()
          putv(out,len(b));out.extend(b)
       else:
          out.append(0);c=z["cert"];out.append(c["coord"]);putv(out,int(c["den"]))
          for key in ("weights","target"):
             R=c[key];putv(out,len(R));j0=0
             for j,a in R:
                assert j>=j0
                putv(out,j-j0);putv(out,int(a));j0=j+1
    raw=bytes(out)
    assert decode(raw)==(cl,zz)
    return raw
def decode(raw):
    assert raw.startswith(MAGIC)
    pos=len(MAGIC);cl,pos=getv(raw,pos);n,pos=getv(raw,pos);prev=();out=[]
    for _ in range(n):
       i,pos=getv(raw,pos);k,pos=getv(raw,pos);assert i<=len(prev)
       Q=list(prev[:i])
       for j in range(k):
          t,pos=getv(raw,pos);Q.append(t)
       prev=tuple(Q);path="root"+"".join("."+str(j) for j in Q)
       assert pos<len(raw);kind=raw[pos];pos+=1
       if kind==1:
          k,pos=getv(raw,pos);assert pos+k<=len(raw)
          b=json.loads(raw[pos:pos+k]);pos+=k
          out.append({"path":path,"kind":"branch","branch":b})
       else:
          assert kind==0 and pos<len(raw);co=raw[pos];pos+=1
          den,pos=getv(raw,pos);assert den>0 and co in (86,87)
          c={"coord":co,"den":str(den)}
          for key in ("weights","target"):
             m,pos=getv(raw,pos);R=[];j=0
             for _ in range(m):
                d,pos=getv(raw,pos);a,pos=getv(raw,pos);assert a>0
                j+=d;R.append([j,str(a)]);j+=1
             c[key]=R
          out.append({"path":path,"kind":"leaf","cert":c})
    assert pos==len(raw) and len(set(map(pathkey,out)))==len(out)
    return cl,out
