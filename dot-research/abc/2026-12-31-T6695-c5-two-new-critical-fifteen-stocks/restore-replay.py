import base64, gzip, hashlib, pathlib
p = pathlib.Path(__file__).resolve().parent
raw = base64.b64decode(''.join((p / ('replay-gzip-%03d.b64' % i)).read_text() for i in range(3)), validate=True)
assert hashlib.sha256(raw).hexdigest() == 'c45fadfc5d4d454e3b0ce8973cedc8b72d2cf996e5b8e965aeec42b5515a1447'
data = gzip.decompress(raw)
assert len(data) == 1526253 and hashlib.sha256(data).hexdigest() == '4c5fe301dd496d4b9722ecb280771d77ec2ad5814b4eef80f79abcc9e294c268'
(p / 'replay.json').write_bytes(data)
print('Exact replay restored and SHA256 verified.')
