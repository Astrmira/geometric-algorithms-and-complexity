module

public import EpsNetsAnalysis.Transversals.Rank.Nodes

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {A : Finset ℕ} {s : ℕ → ℕ} {r : ℕ → ℝ} {L : ℝ}

theorem Nodes.estimate (h : Nodes (Fintype.card I) k l A s r)
    (v : V.card=k-1) (u : Low d f) (b : d < A.card) :
    normSq (V.powersetCard l) l f ≤
      ∑ j ∈ A,payment k l A s r j * (((s j:ℝ)-k)*mean (slice I (s j)) (f^2)) := by
  let c := coeff A s l
  let Y (j : ℕ) := fun S => mean (fiber S (s j)) f
  let L := scale A s l r
  let W (j : ℕ) := L*(|c j| / r j)
  have q (j) (t : j ∈ A) : l ≤ s j := (h.base.trans (h.high _ t)).le
  have e (S : Finset I) (t : S ∈ V.powersetCard l) :
      (f S)^2 ≤ ∑ j ∈ A,W j * (Y j S)^2 := by
    have a := (mem_powersetCard.mp t).2
    have m := u.reconstruct (S:=S) h.distinct b (fun j g => a.le.trans (q j g)) h.cap
    rw [a] at m
    rw [m]
    have w := signed_sq A c (fun j => Y j S) h.pos
    refine w.trans_eq ?_
    rw [mul_sum]
    exact sum_congr rfl fun _ _ => (mul_assoc ..).symm
  have z := div_le_div_of_nonneg_right (sum_le_sum e) (ways_nonneg (Fintype.card I) l)
  rw [sum_comm (s:=V.powersetCard l) (t:=A)] at z
  conv_rhs at z => rw [sum_div]
  refine z.trans (sum_le_sum fun j t => ?_)
  have p := h.pos j t
  have o := h.nonneg
  have y := h.fee j t
  have w : 0 ≤ W j := mul_nonneg o (div_nonneg (abs_nonneg _) p.le)
  rw [←mul_sum,mul_div_assoc]
  have g : ways V.card l/ways (s j) l ≤ r j^2 := by rw [v];exact h.ratio j t
  apply (mul_le_mul_of_nonneg_left (conditional V f (q j t) (h.cap j t) g) w).trans
  unfold W L c payment
  exact le_of_eq (by field_simp)

end
end EpsNets3D.Transversals.Rank
