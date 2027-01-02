import gzip,hashlib,pathlib,sys
p=pathlib.Path(__file__).resolve().parent
base=pathlib.Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(base).hexdigest()=='23fff9abb7291435559344bcbf382c186b89746f25e260e2daf7f27e53f5e440' and base[-1:]==b']'
suffix=gzip.decompress(b''.join((p/('h3-cross-deficit-cores-56-suffix.bin.gz.part-0'+str(i))).read_bytes() for i in range(4)))
assert hashlib.sha256(suffix).hexdigest()=='bfd9a90333f55b8d889407eac50413ea7d070d9bee38b2a0b1d3cc142c5a9623'
b=base[:-1]+suffix
assert len(b)==2658606 and hashlib.sha256(b).hexdigest()=='4b4f5332b88584e8c39699570128b08dd4749db9c5aa676fc4a7189872299e5c'
out=p/'h3-cross-deficit-cores-final300.json'
if out.exists(): assert out.read_bytes()==b
else: out.write_bytes(b)
print('PASS exact 300 record snapshot')
