import pathlib,gzip,hashlib
p=pathlib.Path(__file__).resolve().parent
for n,k,size,expected,decode in [('h3-d4m1-branches-complete.json.gz',3,661311,'a01e570edba8172bdd2b49f311ac3f6387af8d4a7cd26a3a8cc8c6ccc2045b65',True),('h3-d4m1-all-branch-proofs.tar.gz',9,661945,'1edc07af0cd97ad02590d371ff75aa512ddfd86e22415a7d15202c5e57b57d5a',False)]:
    b=b''.join((p/(n+'.part-'+str(i).zfill(2))).read_bytes() for i in range(k))
    if decode: b=gzip.decompress(b); n=n[:-3]
    assert len(b)==size and hashlib.sha256(b).hexdigest()==expected
    out=p/n
    if out.exists(): assert out.read_bytes()==b
    else: out.write_bytes(b)
    print(n,'PASS')
