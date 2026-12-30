# Exact 29-cubic whole-axis extremum: 150

**Theorem.** The abstract order-three Davenport–Schinzel extremal
length and the literal whole-axis real cubic envelope extremal length
coincide at 29 labels:

```
M(29)=λ₃(29)=150.
```

The preceding `c7-extremal-29-abstract-exact-150` proof independently
establishes λ₃(29)=150, via the deletion-loss bound from the
exact λ₃(28)=144 theorem and the complete 4,456,660,680-visit
quota exclusion at 29/151. Any strict cubic winner word is DS3:
five alternating occurrences of two strict winners would force
four distinct real roots of their polynomial difference.
Thus the abstract upper applies to the literal whole-axis maximum.

Here we supply a 29-polynomial rational bank whose **entire**
upper envelope is exactly the prescribed 150-run word. Negate
the polynomials if the convention is lower envelopes. The bank,
coefficients, sample times, and two exact contact records are in
`data.json`. The witness was constructed by imposing two triple
contacts simultaneously, then splitting each into three real
simple roots strictly inside its own local interval.

## 1. Construction route

The newly classified unique abstract 27/139 parent has 462
canonical descendants of gain five at 28 labels. Applying all
gain-six insertions to that family yields the 142 checked abstract
29/150 words of the preceding packet. We do not assume those
are all abstract 29 extremizers.

After deleting the two new labels from any of these 142 words
and recanonicalizing, the parent is the same 27/139 word.
In each candidate, the two new labels have a consecutive four-run
alternation inside one old winning run. In the particular selected
candidate (index 76 in the lexically sorted 142-word inventory),
the two new canonical names are E,V; their local block is EVEV.
The older physical 27 witness has a different four-run alternation,
with old names E,U, now renamed F,W. This yields two disjoint
local four-run blocks FWFW and EVEV.

For a block ab ab, collapse the four sample times to one τ and
replace the pair difference by a triple-root polynomial

```
p_a(t) = p_b(t) − δ(t−τ)^3,     δ>0.
```

Constrain the tied pair at τ to strictly beat all outsiders,
and require all other collapsed sample winners to be strict.
The numerical discovery solves for the independent polynomial
coefficients, both contact times and both positive coefficients
δ. The key initialization is to fit the common new donor and its
triple-contact coefficient together by a five-variable linear
program at fixed contact time rather than fit the two new cubics
independently and force the triple relation afterward.
Then use the contact-parameterized linearized strict inequalities
and trust-region steps. The attached optional search replay
includes the explicit earlier 27 stock and the 142 targets.
This numerical process found candidate 76 in its first attempted
contact-parameterized mode; the exact certificate below is
independent of numerical convergence.

Rational rounding gives two exact triple contacts at

```
τ_FW = −616295959/5000000000,
τ_EV = −1834691289/10000000000.
```

The collapsed bank is independently reconstructed from the final
rational certificate by reversing each split. Its 144 sample
times are strictly increasing. At the two contact samples the
specified pairs are exactly equal; every other comparison
on the collapsed sample bank is strict, including every comparison
of either contact winner with an outside polynomial. The exact
count is 4030 strict comparisons and two designated ties. The
minimum positive rational gap at this collapsed stage is

```
43635666772847805381403654963869/10000000000000000000000000000000000000000.
```

For each contact separately, select a small rational ε>0 and
replace the difference by

```
p_b(t)−p_a(t) = δ (t−(τ−ε))(t−τ)(t−(τ+ε)).
```

The four ordered probes τ−2ε, τ−ε/2, τ+ε/2, τ+2ε have strict
pair winners a,b,a,b. The two chosen intervals are disjoint and
leave all other times strictly ordered. All outsiders retain their
strict gaps, as checked exactly on the final finite bank.
These two factor identities, including positivity of δ and ε,
are independently checked over rational arithmetic by `check.py`,
which also reverses both splits, reconstructs the entire collapsed
bank, verifies its strict inequalities and two ties, and matches
the reported collapsed minimum gap exactly.
The final bank therefore does not rely on tiny approximate
near-zero numerical inequalities.

The final word projects to the parent when deleting E,V
and compressing neighboring repetitions: direct check gives
139 old runs and gain eleven. The original old coefficients are
not required to stay fixed in this global two-contact optimization.

## 2. Exact final witness

The common denominator is

```
D = 20480000000000000000000000000000000000000000.
```

Each recorded coefficient and each sample time is represented by
an exact integer numerator divided by D. Evaluate at a sample
numerator x with positive cross-multiplier D^4:

```
P(x) = Σ_{k=0}^3 C[k] x^k D^(3−k).
```

For every one of the 150 samples, its prescribed winner strictly
beats all 28 others. Independent native JavaScript BigInt
evaluation checks all 4200 gaps, with minimum exact integer

```
255525213700661807615218660581310464000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
```

A strict sample word of length 150 would already force the literal
maximum at least 150 because the abstract upper is also 150.
Nevertheless the full exact root-cell replay independently checks
the **actual entire real-axis word**, without using that inference:

* All 406 pair polynomial differences are nonzero and their
  DS3 projection lengths have histogram 90 of length 2, 30
  of length 3, 286 of length 4.
* Exact SymPy rational Sturm isolation yields 1038 real roots,
  each simple, with globally separated disjoint rational isolating
  intervals across all pairs.
* Exact rational evaluation checks one point in each of the 1039
  open root cells, including both unbounded cells.
* All those cell winners are unique; compressing them gives
  exactly the recorded 150-run word.
* Exactly 149 adjacent-cell winner switches occur, each on the
  root of the corresponding winner pair.

Thus there is no additional hidden switch, no simultaneous-root
ambiguity, no weak tie in an open winner cell, and no reliance
on numerical tolerance for realizability. Together with the
proved abstract upper, this yields the asserted equality.

## 3. Reproduction

Run with the supplied adjacent files:

```sh
node check-int.js data.json
python check.py
```

The optional numerical discovery replay `search.py` uses
`seed.json` and NumPy/SciPy, and writes a new `witness.jsonl`
candidate if successful. Its floating-point LP output is discovery
only. The exact integer/rational verifiers use the immutable
`data.json` as their input; neither depends on reproducing the
numerical optimization.

This closes the finite n=29 equality. It does not claim a general
formula for abstract or cubic envelopes or settle the unrestricted
equal-width marked-pair conjecture.
