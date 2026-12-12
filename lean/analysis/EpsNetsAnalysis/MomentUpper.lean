/-
  The upper certificate in note 54. The point tables are generated from
  integers and checked using the project's real-ball Radon theorem.
-/
module

public import EpsNetsAnalysis.MomentClusterData

@[expose] public section

namespace EpsNets3D.MomentClusters
open Finset EpsNets3D.FiniteBallTables

def endpoints : List IntPt3 := (List.range 10).flatMap fun i => [site i 0, site i 5]

theorem endpoints_ok :
    endpoints.Nodup ∧ endpoints.length = 20 ∧ ∀ x ∈ endpoints, x ∈ full := by
  decide +kernel

private def delta (p q : IntPt3) : IntPt3 :=
  (p.1-q.1, p.2.1-q.2.1, p.2.2-q.2.2)

private def dot3 (p q : IntPt3) : ℤ :=
  p.1*q.1+p.2.1*q.2.1+p.2.2*q.2.2

private def cross3 (p q : IntPt3) : IntPt3 :=
  (p.2.1*q.2.2-p.2.2*q.2.1, p.2.2*q.1-p.1*q.2.2, p.1*q.2.1-p.2.1*q.1)

/-- Propose masses from Cramer's rule. The checker verifies all their signs
    and moments independently of how they were obtained. -/
private def weights (isLast : Bool) (p q o u v w : IntPt3) : RadonCoreCert :=
  let X := delta p o
  let Y := delta q o
  let U := delta u o
  let V := delta v o
  let W := delta w o
  let N := cross3 U V
  let a : ℤ := if isLast then dot3 N Y else 1
  let b : ℤ := if isLast then -dot3 N X else 1
  let z : IntPt3 := (a*X.1+b*Y.1, a*X.2.1+b*Y.2.1, a*X.2.2+b*Y.2.2)
  let d := if isLast then dot3 N N else dot3 N W
  let f := if isLast then dot3 (cross3 z V) N else dot3 (cross3 V W) z
  let g := if isLast then dot3 (cross3 U z) N else dot3 (cross3 W U) z
  let h := if isLast then 0 else dot3 N z
  ([(0,(a*d).natAbs),(1,(b*d).natAbs)],
   [(2,((a+b)*d-f-g-h).natAbs),(3,f.natAbs),(4,g.natAbs)] ++
    if isLast then [] else [(5,h.natAbs)])

private def support (i j : ℕ) : IntPt3 × IntPt3 × IntPt3 × IntPt3 :=
  let k := if i = 0 then 1 else 0
  let t := if j = 10 then k else j
  (site i 0, site i 5, site t 0, site t 5)

private def twoSites (i j : ℕ) (p q : IntPt3) : Bool :=
  let (o,u,v,w) := support i j
  endpoints.contains p || endpoints.contains q ||
    ([o,u,v,w].all endpoints.contains &&
     checkSingleRadonCore [p,q,o,u,v,w] [2,3,4,5] (weights (decide (j = 10)) p q o u v w))

private def upperRow (i : ℕ) : Bool :=
  rows.all fun j => decide (j ≤ i) ||
    (block i).all fun p => (block j).all (twoSites i j p)

private theorem all_pairs : rows.all upperRow = true := by
  decide +kernel

noncomputable section
open scoped Classical

theorem cross_block_exclusion {i j : ℕ} {p q : IntPt3} (hi : i ∈ rows) (hj : j ∈ rows)
    (hij : i < j) (hp : p ∈ block i) (hq : q ∈ block j)
    (B : ContinuousBall3 ℝ) (hmiss : ∀ r ∈ endpoints, ¬B.contains (embed r))
    (hb : B.contains (embed p)) (hb' : B.contains (embed q)) : False := by
  have h := List.all_eq_true.mp (List.all_eq_true.mp all_pairs i hi) j hj
  simp only [decide_eq_false (Nat.not_le_of_lt hij), Bool.false_or] at h
  have test := List.all_eq_true.mp (List.all_eq_true.mp h p hp) q hq
  have n1 : p ∉ endpoints := fun hm => hmiss p hm hb
  have n2 : q ∉ endpoints := fun hm => hmiss q hm hb'
  unfold twoSites at test
  obtain ⟨o,u,v,w,hs⟩ : ∃ o u v w, support i j = (o,u,v,w) :=
    ⟨_, _, _, _, rfl⟩
  rw [hs] at test
  simp only [Bool.or_eq_true, Bool.and_eq_true, List.contains_iff_mem, n1, n2,
    false_or] at test
  let z := weights (decide (j = 10)) p q o u v w
  have hit : ∀ l ∈ z.1, B.containsInt (getPt3D [p,q,o,u,v,w] l.1) := by
    intro l hl
    simp only [z, weights, List.mem_cons, List.not_mem_nil, or_false] at hl
    rcases hl with rfl | rfl
    · exact hb
    · exact hb'
  obtain ⟨t,ht,ht'⟩ := radonCore_blocks_any_continuous_ballF
    [p,q,o,u,v,w] [2,3,4,5] z B test.2 hit
  have hm : getPt3D [p,q,o,u,v,w] t ∈ [o,u,v,w] := by
    simp only [List.mem_cons, List.not_mem_nil, or_false] at ht
    rcases ht with rfl | rfl | rfl | rfl <;> simp [getPt3D]
  exact hmiss _ (List.contains_iff_mem.mp (List.all_eq_true.mp test.1 _ hm)) ht'

end
end EpsNets3D.MomentClusters
