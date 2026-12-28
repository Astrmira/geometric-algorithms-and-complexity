# Factorization-free finest residue split from global algebra generator differences

2026-12-28. Short pure arithmetic strengthening of previous residue diagonal relation-preserving congruence subalgebra / prime-power idempotent lift / CRT decomposition. Previous proof identifies finest independent atom blocks via primary image classes with given factorization of Q. The algorithm below needs NO factorization, using exact gcd on global solution-generator coordinate differences. No new inventory, no stronger internal-width claim.

## Actual algorithm

Given actual atom residue shift matrix A modulo arbitrary positive integer Q (two columns per atom, or any fixed number per atom), compute basis of relation lattice Az≡0 modQ by exact HNF/Smith. Form linear congruences for multiplier λ whose coordinates constant within each atom preserve all actual basis relations under diagonal multiplication. As proved in prior note, global solution module ℰ_Q⊂(Z/Q)^m is a unital subalgebra, and binary masks 1_S lie in it iff H_S∩H_out=0. Solve the congruences by Smith to obtain a generator list λ^(b) spanning the ACTUAL global solution module over Z/Q. This is polynomial bit arithmetic without factoring (diagonal congruences solved using gcd with Q).

For each two distinct atoms i,j compute

g_ij = gcd(Q, {λ_i^(b)−λ_j^(b) for every generator b}).

Use integer representatives; gcd with Q independent of representatives. Empty generator list would be interpreted gcd Q (unit algebra always gives constant vector anyway). Connect atoms by an edge iff g_ij>1. Take ordinary graph connected components. These are exactly the canonical finest residue-direct-sum blocks. Can directly verify each returned block's binary mask with the original congruences.

Proof: conceptually factor Q=∏p^a (existence of factorization only, not algorithm). The global ACTUAL multiplier algebra surjects onto each primary algebra by CRT on the linear congruence system: any primary solution extends by choosing zero/other solutions in other components. Therefore its reduction mod p equals the actual image algebra ℰbar_p of that primary solution algebra, not the naive algebra recomputed from A mod p. Two coordinates are tied in this image iff every GLOBAL generator takes congruent values mod p (linear combinations preserve congruence and generators themselves are in image). This occurs iff p divides g_ij. Thus g_ij>1 iff i,j belong to a common equality class in at least one primary image. The connected components of graph edges precisely take the transitive join of all primary partitions, previously proved to be canonical finest exact binary mask partition via coordinate subalgebra indicator construction and idempotent lifting. Q=1 trivial (all residue groups zero, no edges).

No need identify WHICH prime causes a join, compute generators of primary modules, or execute modular power lifting: those justify existence mathematically; the actual recovered mask checked directly. Each gcd uses polynomial number of polynomial-bit integer operations, all coordinate pairs polynomial. This yields exact source-free independent residue-tree acquisition for arbitrary denominator Q even if its prime factorization unknown. Does not solve factoring; output is only partition of actual atoms. Internal cut width and energy still measured.

## Existing strict arithmetic controls rechecked

From previous fixed Q4 control, global multiplier generator choices (1,1),(2,0) give g_01=gcd(4,0,2)=2, so correct merge, while naive reducing residue matrix mod2 falsely splits. In prior Q6 CRT control with residues atom0=3 in first coordinate, atom1=3 first and2 second, atom2=2 second, global multipliers satisfy λ0≡λ1 mod2 and λ1≡λ2 mod3. Unit constant and independent even shift for atom0, independent multiple3 for atom2, and analogous CRT generator combinations show g_01=2, g_12=3, g_02=1 (differences generate full unit gcd). Graph connects all3 through middle without factoring Q. For previous actual parity gate Q2, global algebra coordinates constant within each recovered pair, g=2 inside pair and1 across, partition exact. These are same controls, no new run.

## Scope

This removes only the factorization requirement of prior exact direct-sum acquisition. It does not guarantee small irreducible blocks, small cut intersection within a block or small physical integer energy, nor any general complexity inclusion.
