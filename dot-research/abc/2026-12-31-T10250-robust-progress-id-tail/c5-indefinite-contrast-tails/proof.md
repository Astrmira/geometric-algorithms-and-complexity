# Exact sufficient contrast tails for one-indefinite/one-PD and opposite-indefinite ball branches

**Theorem.** Each of the following pairs of fixed planar forms admits a ten-point no-safe-five obstruction:
1. Q_A=(-a,1) diagonal indefinite and Q_B=(b,1) diagonal positive definite, a,b>0, b/a≥2.
2. Q_A=(-a,1) and Q_B=(b,-1) both indefinite with opposite negative axes, a,b>0, b/a≥4.
Here each notation lists diagonal coefficients, and either form may have its own arbitrary affine term. The results are sufficient ratio tails, not sharp necessity. In fact the exact first lower limits of the certified chains are slightly below 2 and4, approximately 1.739832158 and3.903182795. The proof below certifies the complete open tail from each first lower limit to infinity.

## Finite geometry proof

Use the single evaluated rational stock from the T10225 all-positive-definite-pairs packet, obtained from the near-proportional polynomial family at epsilon=1/1000 in rational basis w,w_perp. Its 210 sample four-minor coefficient roots -D_y/D_x are all distinct and nonzero. Here retain all positive and negative roots in decreasing order, indexing the 211 open signed chambers by k=0,..,210, with endpoints ±infinity as appropriate. A signed orientation j=0 means q_z=z x²+y² and j=1 means q_z=−z x²−y². The rows (1,x,y,q_z) and e=(0,0,0,1) have all four-minors nonzero and constant sign within any such chamber. The checker independently computes all roots and, on each used chamber orientation, chooses a rational representative. For each selected triple, an explicit sum of signed 3-row cofactor vectors gives strictly positive dot products with all eleven signed rows. The same cofactor supports remain admissible and jointly strict for every parameter inside that open chamber because evaluated row signs are either identically zero for the defining 3 rows or constant four-minor signs for other rows. This proves actual strict affine sign witnesses throughout each chamber; no abstract sign patterns alone used.

In the one-ID/one-PD case, for the ID form use orientation0 with z<0 and a=−z, while for PD use orientation0 with z>0 and b=z. In the opposite-ID case, for first form use same orientation0 z<0 and for second orientation1 z<0 with b=−z. Intersect each chamber with appropriate open sign ray and convert to positive coefficient intervals (A_l,A_h),(B_l,B_h). Every r=b/a in (B_l/A_h,B_h/A_l) occurs, including unbounded endpoints in the usual sense. If the chamber pair has strict triple cover, this whole contrast interval has the obstruction.

The exact interval chain certificates use 19 chamber-orientation pairs:
- ID-PD (11 links, each strict overlap by integer cross multiplication):
(90,15), (88,17), (87,17), (84,19), (83,19), (82,19), (72,19), (71,19), (70,19), (69,19), (83,0), all orientation0.
Approx. successive contrast intervals: (1.739832,2.404830), (2.404725,2.442014), (2.441467,2.520325), (2.514073,2.667269), (2.660538,2.776036), (2.769031,2.801924), (2.797870,3.673859), (3.664588,4.276093), (4.265302,4.853358), (4.841111,5.583737), (5.517369,infinity).
- Opposite-ID (4 links, first chamber orientation0, second orientation1):
(84,189),(71,189),(60,184),(59,169).
Approx. contrast intervals: (3.903183,5.733761), (5.689397,9.192210), (8.959471,14.917277), (13.122666,infinity).
All endpoints and witness lists exact in the six chain JSON files enumerated by certificate.json; verify.py recomputes them and compares overlaps exactly. Each first target (2 or4) belongs to the first interval, all intermediate upper endpoints belong to later open intervals, and terminal ray unbounded. Exact positive witness counts 318 and129 over the two chains, with 2772 and1008 exhaustive five-subset coverage checks. Thus each tail is proved without reliance on exhaustiveness of the exploratory search.

## Physical fixed-radius implications with positive-sum constraint

Normalize curvatures α_i=R k_i, and take normal orientation with α1>α2. The actual limiting branch forms are Qplus=diag(1−α1,1−α2), Qminus=diag(1+α1,1+α2), whose sum is 2I. Positive independent scaling of the branches does not change strict trace families. Applying principal tangent coordinate scales s_i, then normalizing each branch's positive or negative y coefficient to ±1, gives:

1. α1>1 and −1<α2<1: Qplus=(-a,1), Qminus=(b,1), with
 r=b/a = ((α1+1)(1−α2))/((α1−1)(1+α2))>0.
For any target r≥2, choose the common scale ratio (s1/s2)²=a(1−α2)/(α1−1) from a successful pair. This realizes both forms simultaneously under the actual positive-sum constraint; the second form's positive normalization yields exactly b. Thus the subcase r≥2 (indeed r above certified first lower) has local no-safe-five stocks.

2. α1>1 and α2<−1: Qplus=(-a,1), Qminus=(b,-1), with
 r=b/a = ((α1+1)(1−α2))/((α1−1)(−1−α2))>1.
The strict positive-sum requirement on these sign-normalized forms is that the relative positive rescaling factor t satisfy a/b<t<1, which is possible iff r>1, automatically true physically. The same tangent scale ratio (s1/s2)²=a(1−α2)/(α1−1) maps a target r≥4 to a successful pair. Thus the corresponding local same-R obstruction follows.

At any C² surface graph with these curvatures and fixed R, take sufficiently small physical samples and actual ordinary ball centers via the signed normal formula described in the all-PD packet. Normalized powers approach these strict affine cuts, giving genuine exactly-R balls. No claim that every stock is obstructed, or for ratios below these sufficient bounds.

**Scope:** all-PD and largest-principal focal theorem packets are independent. These new tails do not classify one-ID/PD ratios below the first exact lower limit, opposite-ID r near 1, or negative-definite+positive-definite pairs. No global H(16,3) closure.
