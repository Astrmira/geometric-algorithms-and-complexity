from pathlib import Path
import base64,gzip,hashlib
p=Path(__file__).resolve().parent
z=base64.b64decode(''.join(f.read_text().strip() for f in sorted(p.glob('replay-*.b64'))),validate=True)
assert hashlib.sha256(z).hexdigest()=='8df818b5daa6a5c87b4e8bcd5979c62827108c39e0f3266ce0704443c7d755e1'
b=gzip.decompress(z)
assert len(b)==3014802 and hashlib.sha256(b).hexdigest()=='1979a4024d14f53a3747be3b9f8664d1e7df594efc7a8c29a765d53e09d982f8'
(p/'replay.json').write_bytes(b)
print('MATCH')
