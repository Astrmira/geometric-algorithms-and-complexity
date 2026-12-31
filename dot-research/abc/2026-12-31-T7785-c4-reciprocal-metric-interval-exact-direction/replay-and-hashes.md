# Exact replay, Python stdlib only (no SciPy)

Run from this directory, without -O, using normal LF stdout:
1. python3 -B exact-control.py inner-outer-certificates.json (requires sibling exact-direction-oracle.py)
2. python3 -B verify.py pilot-c2.json pilot-c3.json
3. python3 -B separation-control.py

## SHA-256 of stdout (UTF-8 LF including final newline)
exact 80f69b22766ab685ef2cb79380c29b7d0608e8342842433d603533bed3fbb27a
cap 45898a4f876b36be67899890c5f3f68c5a40935611e04a8a909e89d9ecd03921
sep 9347365504e30433760910b03a4a627747b27d33342659f95dd86016cb3baf25

## SHA-256 of proof source files and inputs
proof.md 9d6aa201e839ab2e70763a8c95fec17e4484f870e08396ecd65c613cc597c763
exact-decision.md a1feccf22e96e1290ebd0916fd6ebb53fc071b302dcf19a2ac7281a517099611
exact-direction-oracle.py 69b2adb1330cf8aa1207daf84291bd21a28595c658992ace549e6c78ab7e1a24
exact-control.py fcb0393cdd25ee5bdcada968e48274e8282f22e1c9301cc915dc141e1f4ba717
inner-outer-certificates.json e488586324a4f0cd33a1be0c355d9a9783039c70d78dade9b022a19e88f6c7b9
separation-control.py 7a33a975dd47db6c5547a16cd42bf9ae6dce699376bd29aa4c1edf0ba89fc3df
separation-results.txt 9347365504e30433760910b03a4a627747b27d33342659f95dd86016cb3baf25
verify.py aa3acde6a2100b2998cbcef3784c97d15956ef0cb40733a5de05e889bb351cd5
pilot-c2.json 036dae615fd6a4b81b40e53b2734266b95da13091ab7878986a89837e2c945ac
pilot-c3.json 01daf80688d7cf38ff5b81bfed663aed9b743a5d432faca01a781ed62115044c
pilot-results.txt 45898a4f876b36be67899890c5f3f68c5a40935611e04a8a909e89d9ecd03921

## Exact control stdout
true full trace -1/500 [(69, 14), (4, 2)]
true full trace 1/100 [(1, 0), (9, 7)]
32 positive rational and pole direction instances; isolated nonsquare angular equality returned ('quadratic', '0', '128/5967', '11868363/16384')

## Lifted interval pilot stdout
(2, 9, 55, 28, 3933046, 7729687)
(3, 9, 54, 27, 3205546, 6263320)

## Separation control stdout
61 actual eight-site triples, 1647 reported corresponding nonvertical chords; common trace, affine gauges, common gaps and both individual in-band ellipse metrics pass.
Combined physical determinant 63081/65000 <1; strict rational lifted-support violation 12345643717/617470365850 >1/100.
