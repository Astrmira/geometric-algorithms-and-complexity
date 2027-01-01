# 100 exact Pascal-equality profiles from two true insertions into the nonrigid 20-center stock

This is a discovery bank, not an exhaustive second-insertion exclusion. We began with eight selected actual 21-center equality stocks from the prior complete one-insertion weighted-rank bank. For each, choose new x coordinates at all available old x-gap midpoints (integer after common denominator scaling) and four exterior x positions. At each such x, enumerate every real y interval cut out by all old pair-line extrapolations and old horizontal label lines; all orientation signs and strict y ordering are constant there. An exact rational sample per interval gives the actual insertion. Only d≤1 is required; no fixed a,b,χ restrictions. Group eligible samples by actual rank arrays (u,v,H) and optimize all dyadic amplification table weights with the descending state recursion of the prior packet.

The search inspected 44,080 exact vertical-section cells at the chosen x values, 9,101 actual d1 eligible cells and 4,113 distinct rank tables; 564 have maximum dyadic mass exactly 1, zero exceed 1, zero abandoned (peak state count 9). These x slices are finite discovery choices, not the full 2D placement space.

The compact bank profiles.json preserves 100 distinct (E_i,F_i) equality profiles as actual 22-center coordinate constructions: group the seven parent 21-center integer stocks, then supply the new integer x and rational y, multiply parent coordinates by its positive denominator, insert and sort by x. No abstract orientation template is substituted for geometry.

For every one of these 100 profiles, the independent Python verifier computes actual general position, strict x/y order, d≤1, all u,v,H ranks, verifies E_i≥u_i,F_i≥v_i,F_i+E_j≥H_ij, and computes the complete exact Pascal polynomial equality
```
Σ z^E_i (1+z)^(N−E_i−F_i) = (1+z)^N,
N=max_i(E_i+F_i).
```
Thus these are stronger than dyadic equality alone: all coefficients match and each supports actual saturated high-positive-slope sector amplifications via the earlier geometric theorem. Degree frequencies are 6:15, 7:55, 8:27, 9:3; C-poset height frequencies 5:71, 6:26, 7:3. Each retained center stock has 22 labels. No claim is made that every amplification of them is nonrigid or projectively nonrigid, nor that these are the only equality profiles.

d1_weight_append.js is the exact discovery search; it accepts original input.json and the previously generated d1-weight.result.json from the complete one-insertion weighted-exclusion packet, followed by output path and limit 8. The compact physical bank and independent verifier need no prior search output.
