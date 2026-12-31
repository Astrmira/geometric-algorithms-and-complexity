# A1 — Bit-optimal dense ordered numeric keys for exact scalar eligibility

## Motivation, source and semantic boundary

The abstract scalar-range eligibility index of T7040 assumes an exactly ordered attribute domain. A concrete pinned source, TriviumDB dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5 [src/index/property.rs lines 360–400](https://github.com/Astrmira/TriviumDB/blob/dd2e8b4ddfb2d4762c13f75609f1b30cb918fee5/src/index/property.rs#L360-L400), was independently re-read: ordered_key converts numbers to binary64 and exact_range_bound guards finite endpoints with absolute value strictly below 2^53. Existing fallback guards are not claimed incorrect. A recent independent research note supplied a sound 77-bit normalized dyadic key (10 big-endian bytes) for a fresh exact sidecar. The present calculation instead uses a dense ordered integer rank, requiring only **66 bits, hence nine fixed-length bytes**, and proves that 66 bits are necessary for this precise union domain.

The model domain consists of finite binary64 values together with signed 64-bit integers and unsigned 64-bit integers. Different type representations of the same mathematical numeric value are identified FOR THE ORDER KEY ONLY, including ±0. Type-preserving equality, nulls, nonfinite numbers, and heterogeneous/non-numeric property order are separate engine contracts. This packet specifies an isolated exact mathematical ordering for a fresh scalar sidecar; it does not migrate ART bytes, assume existing matcher semantics from key bytes, alter index formats, or recover already-lost source literal precision.

## 1. Positive magnitude ranks and the dense union

Write U=2^52, T=2^53=2U. Let bits(x) denote the ordinary unsigned positive-magnitude binary64 representation for a finite x≥0 representable as binary64. Binary64 positive representation bits increase strictly with positive magnitude, and every integer bit pattern from 1 through F_max=2047U−1 represents one positive finite binary64 value. Thus bits(x) is exactly the count of positive binary64 values ≤x if x is such a number. The bit pattern of T is B=1076U.

The positive magnitude set differs on the two signed sides because the available positive unsigned integers extend to M_+=2^64−1, whereas the positive magnitudes of negative signed integers extend through M_−=2^63. For either cap M, define r_M(x) to be the number of distinct allowed positive magnitudes ≤x.

For the domain under consideration, there are exactly three pieces:
  (i) 0<x<T: every integer is already representable in binary64, so r_M(x)=bits(x). When an integer representation is provided in this range, its exact binary64 conversion is harmless.
  (ii) T≤x≤M: every binary64 value in this interval is an integer, and EVERY integer in the interval exists in the integer domain. Hence the ordered sequence here is consecutive integers and r_M(x)=B+x−T. In particular x=T gives exactly B. The value x here is an exact integer, never obtained by rounding a noninteger.
  (iii) x>M: only binary64 values remain, so r_M(x)=bits(x)+Δ_M, where Δ_M counts the additional integer magnitudes ≤M that were not already binary64 values.

Counting Δ_M exactly: positive integer binary64 values in the exponent bands E=0,…,52 total sum 2^E=2^53−1 (these are all positive integers up to T−1). Each full band E≥53 contains exactly U floating values, all integers. Up through exponent 62 there are ten such full bands; at magnitude 2^63 include its first exact float. Therefore the number of positive integers representable by binary64 ≤M_− is 12U. Up through exponent 63 there are eleven full bands, including the full last band below 2^64. Thus the corresponding count ≤M_+ is 13U−1. The extras are
 Δ_−=2^63−12U,
 Δ_+=2^64−13U.
It follows that the total allowed distinct positive magnitudes on the negative side are N_−=F_max+Δ_−=4083U−1, and on the positive side N_+=F_max+Δ_+=6130U−1.

These formulas simply count members of the exact ordered union, so there are no gaps or collisions within the magnitude rank 1…N. The pieces agree at all threshold endpoints. In particular M_+ itself is not a binary64 value, but belongs to the middle integer piece; the next value is the binary64 number 2^64. The negative magnitude cap M_− is itself exactly representable; its successor for larger negative magnitudes is the next binary64 value.

## 2. Signed key, inverse, and fixed-width optimality

Use zero-based global code
 code(x) =
   N_−−r_{M_−}(−x), x<0;
   N_−, x=0;
   N_−+r_{M_+}(x), x>0.
This is a strictly increasing bijection on DISTINCT mathematical values to all consecutive integers from 0 to N_−+N_+. Identical mathematical values encoded from different permitted numeric types have equal codes. Encode code as a nine-byte fixed-width big-endian unsigned number; ordinary byte lexicographic order is exactly the numeric order.

Inverse, if needed: compare the code to N_−, choose sign and the corresponding magnitude rank r. On each signed side let J=B+M−T. If 1≤r≤B, its allowed magnitude is the binary64 pattern r (including T at equality). If B<r≤J, its allowed magnitude is the integer T+r−B (use the appropriate signed or unsigned type). If J<r≤N, its binary64 pattern is r−Δ. Returning any canonical representation of the mathematical value is valid; original typed representation cannot be inferred from this order-only code and should not be inferred.

The exact number of distinct mathematical values is
 N_−+N_++1=10213·2^52−1 = 45,995,262,994,334,875,647.
It lies strictly between 2^65 and 2^66. Therefore any collision-free fixed-bit representation of these distinct values needs at least 66 bits by counting. Any fixed-byte representation needs at least nine bytes, and this dense key attains both bounds (the top six bits of its nine-byte container are unused). No compression distribution or approximate numeric comparator is involved.

Implementation arithmetic needs only u64 bit patterns and a u128-sized rank (66 significant bits), not arbitrarily large real values. For an f64, compare its magnitude bits to bits(T), and then to bits(2^63) inclusively for the negative side or bits(2^64) exclusively for positive. Inside the middle integer band its unbiased exponent is at most 63 and its exact significand can be shifted left by E−52 into u64. Outside that band only the original bit pattern and the fixed additive rank offset are needed. Small integers (<T) convert exactly to f64. This is constant-size arithmetic; the reference replay uses BigInt also as a stronger independent exact numerical comparator.

## 3. Eligibility contract and controls

For an exact scalar range sidecar, inclusive/exclusive endpoints compare these fixed byte keys. Along the Euler dimension use the existing stable row label or Euler coordinate for duplicates; identical mathematical attribute values may have different node IDs, and no eligible labels are collapsed. Unions of ranges take the set union. Active,tombstone,known-score,and snapshot properties remain independent of attribute order. This is not an assertion that every existing heterogeneous property comparison has these mathematical semantics; integrate only after that contract is explicitly established. For typed equality retain the actual type tag and value. Nonfinite numbers require separate policy, and no attempt is made to encode their ordering here. A JavaScript Number input rounded before arrival cannot recover an adjacent integer via this representation.

The exact replay compares numeric keys against an independent comparator representing all finite binary64 numbers and integers as signed BigInts in units 2^-1074. It includes every binary64 exponent class (normal/subnormal, sign, representative extreme mantissas), signed zeros, power-of-two neighborhoods to 64 bits, mixed integer/float duplicates, deterministic random raw finite float and integer patterns, and both endpoint discontinuities. It tests 31,184 finite key encodings/canonical inverse values, 31,183 adjacent sorted comparisons, 150,000 independently drawn pairs, 45,019 rank inverses and 45,018 adjacent dense ranks. Six nonfinite raw float patterns are rejected. Numeric-equivalent mixed types retain separate equality metadata in the fixture.

A concrete three-value test verifies codes of (u64 2^53, u64 2^53+1, f64 nextafter(2^53,+∞)=2^53+2) are consecutive and strictly ordered. The first f64 and u64 values share the same canonical numeric code. Positive/negative maximum finite f64 values and u64 max/i64 min are independently checked. The replay's 256-row filtered fixture includes these boundary values, inclusive/exclusive unions, Euler windows, activity updates and retained snapshots: 320 attribute/activity changes, 640 range queries (320 old snapshot queries), 15,738 exact eligible rank/select positions and matching minimum eligible ID. These are native in-memory mathematical controls, not an implementation or performance benchmark of TriviumDB.

Raw date strings with different time zones are not silently ordered chronologically; they require an explicitly normalized timestamp contract, independently of this numeric encoding. No ART migration, on-disk change, product modification, or claim of direct production adoption is made. The previous normalized 10-byte key is a valid alternative; the new result is the exact dense union count, a nine-byte order-isomorphism with inverse, and the fixed-bit lower bound.
