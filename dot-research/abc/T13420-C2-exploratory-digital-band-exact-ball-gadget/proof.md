# 255. Exploratory exact 16-label ordinary-ball realization of the finite digital annular-band table, with critical-layer recursion

This is a small **actual ordinary-ball** finite witness, not an asymptotic construction. It answers whether the small non-product reverse-bit digital stock's annular-product sign table is already impossible as a free 3D ball incidence: at binary depth n=4 it is realizable, with small rational physical coordinates. The coordinates were discovered numerically, then rounded and independently checked using exact integer sphere powers. The numerical search itself is not evidence at growing n, and larger-depth searches have not yielded comparable witnesses. This finite bank is retained as a potential base gadget for the combinatorial critical-layer recursion below.

## Exact finite sign specification

There are N=16 abstract data labels s=0,...,15. In the reverse-bit digital model the two source coordinate words are s and rev_4(s). For any L=2,3,4, query prefixes x,y of length L are extended by zero lower bits to 4-bit words x',y'. The desired trace consists of those s for which:

 * both coordinate words differ from the query words;
 * their first-difference positions i,j from the high end sum to L;
 * the two mismatches have the same sign (s>x' iff rev_4(s)>y').

By packet254 this is the positive product annular-band incidence in saddle coordinates of this (non-product) digital stock. At depth four there are 55 distinct nonempty traces over all these query prefix pairs and scales. Empty traces can be implemented by a small ordinary ball far from the physical data.

The new 3D physical data points are the following integer triples divided by D=512, in label order s=0,...,15. For each distinct nonempty trace (in canonical enumeration order below) give integer coefficients a,b,c,d,e of sphere power
      a+b X+c Y+d Z-e(X²+Y²+Z²).
The center is (b,c,d)/(2e) and squared radius is a/e+(b²+c²+d²)/(4e²). An exact included sign is strictly positive. Each e>0 and squared radius>0 are checked, so these are ordinary Euclidean balls, not general quadratic ranges or spherical shells. For integer data triples (X,Y,Z) representing actual coordinates divided by D, the exact sign numerator is
      a D² + D(b X+c Y+d Z) - e(X²+Y²+Z²).
All coefficients are fixed integers; no floating evaluation is used in the replay.

The canonical trace enumeration loops L=2,3,4, then x=0,...,2^L-1 and y=0,...,2^L-1. Within a trace list matching data labels in increasing order. Ignore empty traces and keep only the first occurrence of each distinct list. The exact integer coefficient rows in that order are part of check.js.

The finite witnessed family has exact strong hitting numbers at thresholds 1,2,3,4 equal to 14,9,4,3 respectively (computed by exhaustive subset enumeration); this is a claim about the specified finite witnessed ball bank, not about the full ordinary-ball family on these points. The latter may require larger nets.

## An exact critical-layer recursion to be exploited geometrically

Separately, there is a simple combinatorial doubling formula for the critical digital-band traces. It holds at all binary depths, independent of the finite physical witness. For binary words of length n write
      T_n(x,y)={s : firstdiff(s,x)+firstdiff(rev_n(s),y)=n,
                       both differ and both signs agree}.
At length n+1 write x=(b,x') with first bit b and remaining n-bit word x', and y=(y',d) with first n-bit word y' and last bit d. Then

 T_(n+1)((b,x'),(y',d)) =
   {(b,v): v in T_n(x',y')}
   union
   { (1-b, rev_n(y' xor 1))  if b equals the last bit of y' }.      (R)

In particular the extra last query bit d is immaterial. To verify (R), split the allowable first-mismatch position i in x. If i>=2, the first data bit equals b; remove it. The corresponding last bit of the reversed data is also removed and cannot affect its earlier first mismatch j=n+1-i<=n-1. The new first-difference positions are i-1 and j, and their same-sign condition is unchanged, giving exactly the copied n-depth trace. If i=1, the data first bit is 1-b and the reverse-data first mismatch is at position n. Thus its first n-1 reversed bits match y', the nth is opposite to the last bit of y', and its final reversed bit is unconstrained by this first mismatch. There is exactly the specified port label in the other copy. Both mismatch signs agree iff b equals the last bit of y'. These are every possible hit, proving (R).

Formula (R) reduces the critical higher-depth construction to two copies of the previous critical band table plus an optional singleton from the other copy determined by y'. This is **only a combinatorial recursion**. To turn it into a constructive asymptotic 3D ball result one must implement this singleton port simultaneously with every internal critical trace and preserve an inductive geometric invariant at controlled precision. Arbitrarily placing two separated copies and copying their old local query balls realizes the first summand but not the bridge. A common tangent/port invariant has not been established. The finite sign witness below does not prove such a gluing step.

## Native control
The script contains the fixed rounded coordinate bank, reconstructs the sign table independently, checks all true rational sphere power signs and radius positivity, verifies the digital critical recursion for all query pairs up to depth 7 (and the smaller edge depths), and exhaustively verifies the finite hitting numbers. The search history is not necessary to replay any asserted result.
