import base64,gzip,hashlib,pathlib
p=pathlib.Path(__file__).resolve().parent
raw=base64.b64decode(''.join(x.read_text().strip() for x in sorted(p.glob('reversal-evidence-*.b64'))),validate=True)
assert hashlib.sha256(raw).hexdigest()=='e8306f12ece27895901ce731633ae85014817ffa6d7979f5e3c2e643130a91bb'
data=gzip.decompress(raw)
assert len(data)==726652 and hashlib.sha256(data).hexdigest()=='3187dc9d9bb8658b5ecb69597df27eda28193b2780898d2eaf0d59229720d10e'
(p/'reversal-replay.json').write_bytes(data)
print('MATCH')
