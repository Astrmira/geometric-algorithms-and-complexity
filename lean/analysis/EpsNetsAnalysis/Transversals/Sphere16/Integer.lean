module

public import EpsNetsAnalysis.Transversals.Precision16.Core

@[expose] public section

namespace EpsNets3D.Transversals.Sphere16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16 Fusion16
variable {V Y I J G B A : Type} {d l n g : ℕ} {H : ℝ}

variable [Fintype V] [Fintype Y] {R : V → V → Prop}

/-- 有限多个严格比较可同时放大为至少一的绝对余量。 -/
theorem stretch (P : V → Y → ℝ)
    (a : ∀ i j,R i j → 0 < margin (P i) (P j))
    (b : ∀ i j,¬R i j → margin (P i) (P j) < 0) :
    ∃ Q : V → Y → ℝ, Realizes R R Q := by
  let f := fun q : V × V => 1/|margin (P q.1) (P q.2)|
  obtain ⟨C,r⟩ := (Set.finite_range f).bddAbove
  let k := max 1 C
  have p : 1 ≤ k := le_max_left ..
  have h (i j : V) : 1/|margin (P i) (P j)| ≤ k^2 :=
    le_trans (r (Set.mem_range_self (f:=f) (i,j))) ((le_max_right ..).trans (by nlinarith))
  have t (i j : V) : margin (k • P i) (k • P j) = k^2 * margin (P i) (P j) := by
    simp only [margin,dot_scale_left,dot_scale_right]
    ring
  refine ⟨fun i => k • P i,?_,?_⟩
  · intro i j e
    have z := h i j
    rw [abs_of_pos (a i j e)] at z
    rw [t]
    exact (div_le_iff₀ (a i j e)).mp z
  intro i j e
  have z := h i j
  rw [abs_of_neg (b i j e)] at z
  rw [t]
  linarith only [(div_le_iff₀ (neg_pos.mpr (b i j e))).mp z]

theorem strict_integral (P : V → Y → ℝ) (p : 0 < d) (s : Fintype.card Y ≤ d)
    (a : ∀ i j,R i j → 0 < margin (P i) (P j))
    (b : ∀ i j,¬R i j → margin (P i) (P j) < 0) :
    ∃ Q : V → Space d,Function.Injective Q ∧ (∀ i j,∃ z : ℤ,Q i j=z) ∧ Eucl Q = R := by
  obtain ⟨T,r⟩ := stretch P a b
  let f := fun q : V × Y => |T q.1 q.2|
  obtain ⟨C,w⟩ := (Set.finite_range f).bddAbove
  obtain ⟨m,t⟩ := exists_nat_gt C
  let n := 2+d+Fintype.card V+m
  have u : 2 ≤ (n:ℝ) := by exact_mod_cast (show 2 ≤ n by unfold n;omega)
  have e : ∀ i,small n 132 (T i) := by
    intro i j
    have b : |T i j| ≤ n :=
      (w (Set.mem_range_self (f:=f) (i,j))).trans (t.le.trans (Nat.cast_le.mpr (by unfold n;omega)))
    exact (one_budget b).mono (by linarith) (by decide)
  have q : Fintype.card V ≤ n^d := (show Fintype.card V ≤ n by unfold n;omega).trans
    (Nat.le_self_pow p.ne' _)
  obtain ⟨G⟩ := Precision16.pack r s u (by unfold n;omega) e q
  let E := Function.Embedding.refl (Fin d)
  refine ⟨place E ∘ G.position,(place_injective _).comp G.injective,?_,?_⟩
  · intro i j
    obtain ⟨z,l⟩ := G.integral i j
    exact ⟨z,(at_place E (G.position i) j).trans l⟩
  funext i j
  apply propext
  simp only [Eucl,edge,Function.comp_apply,place_inner,place_sq,gt_iff_lt]
  rw [←sub_pos]
  change 0 < margin (G.position i) (G.position j) ↔ _
  constructor
  · intro h
    by_contra l
    linarith only [h,G.proof.rejected i j l]
  exact fun l => zero_lt_one.trans_le (G.proof.accepted i j l)

end
end EpsNets3D.Transversals.Sphere16
