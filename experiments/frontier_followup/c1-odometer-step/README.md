# A simultaneous growing menu of odd strides

Modify only the near-bank child order and the choice of near tables in [the three-dimensional odometer](../c1-compact-odometer/README.md). All its conclusions still hold. Strengthen the deterministic conclusion to **every** progression of N terms with arbitrary nonnegative starting index and positive odd step h satisfying either condition, where Z=log₂ N and c=1/1000:

* h≤max{1,cZ};
* h≤2^{c√Z} and every prime factor of h is at most c√Z.

In particular all fixed odd steps are included for sufficiently large N. The constants are uniform over admissible strides, even those growing with N. We do not claim all odd strides at a given N for the small thresholds. For k≥(log₂ N)^4 the original far bank already permits **every** odd step regardless of size. The near bank is still needed for the full simultaneous range k=1,…,N.

## 1. How to schedule the interleaved groups

Use the notation and proof of the odometer packet. At near generation D define

    H* = lcm(1,…,floor(D/100)) · Π_{p prime, p≤√D} p^{floor(√D/(100 log₂p))}.

We use sufficiently large D. Then H*≤2^{D/20}. In fact lcm(1,…,n)≤2^{4n}: the lcm through 2m divides the lcm through m times binomial(2m,m), because each new maximal prime power in (m,2m] contributes a factor of its prime to the binomial by the factorial valuation formula. Iterate for powers of two and round n up. The displayed prime product costs at most √D·√D/100 bits of logarithm. For the near generation chosen at z=Z in (2) of that packet, Z≤1.8D. Thus every admissible h divides H*: in the second case each exponent at prime p is ≤floor(√D/(100 log₂p)).

Instead of the larger table containing high-input subtables, directly take one q₀-round table of §1 there with q₀=floor(D/(4b)), b=8log₂(D⁶), and m₀ retained inputs. Its actual size is ≤2^{D/4} and its net bound for 1≤k≤D⁵ is Ω(m₀ min{1,D/k}). Put W=H* m₀≤2^{0.30D}. At every parent split the child slots 0,…,2^D−1 into consecutive whole chunks of width W and one possible shorter remainder. In each whole chunk starting at w use **H* isolated copies** of that table. The slots

    w+j+H* i,     0≤i<m₀

hold all inputs of copy j, for j=0,…,H*−1. Different chunks use separate copies as well. Fill remainder slots with isolated placeholders. The finite disjoint-union and private tangency procedure of the odometer packet applies; every witness here takes exactly its named inputs' descendants, never other copies.

## 2. A progression buys a constant mass of full tables

Every root-parent address is a residue class modulo 16P with P=2^p. An odd stride is invertible modulo 16P, so visits to a fixed parent number v=floor(N/(16P)) or ceil(N/(16P)), and occur every 16P progression terms. The successive child slots advance by **h** modulo 2^D. By (2) there, v=Θ(2^{Z−p}) with 0.4D≤Z−p≤0.8D, so vh<2^D for large D. There is at most one cyclic wrap and no repeated slot.

Split at a wrap. In the interval from first to last visited slot of each increasing run, ignore chunks not wholly enclosed and the possible remainder. At most six chunks of width ≤W are lost overall, costing ≤6W=o(v) visits. In each whole enclosed chunk, the progression visits exactly the slots of one residue class modulo h. As h divides H*, these slots consist of **all inputs** in H*/h isolated copies. Different enclosed chunks, even across the wrap, are disjoint. Thus ≥v/2 visits are in complete tables, each contributing m₀ distinct actual positions. Projecting onto the inputs of those tables and summing proves the same Ω(N min{1,(log₂ N)/k}) bound as before for k≤(log₂ N)^4.

For the far bank each position contains a residue class modulo a power of two, so every odd stride retains the identical lower count by modular invertibility. The covering ball handles bounded N or bounded R. The iid and mass conclusions use only that far bank. The residue arguments work without change for arbitrary 2-adic starting addresses of the stationary version.

Run python3 -B check.py for finite controls on the divisibility budget, disjoint cyclic chunks, table completeness and low-bit hits.
