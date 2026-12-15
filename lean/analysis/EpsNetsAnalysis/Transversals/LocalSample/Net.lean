module

public import EpsNetsAnalysis.Transversals.LocalSample.Few

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


variable {l k : ℕ} [Nonempty I]

def cost (d : ℕ) (K W : ℝ) := budget d K W + |upper d K|

omit [Fintype J] [DecidableEq J] in
theorem net (D : 4 ≤ d) (a : 0 < l) (b : 0 < k) (w : 1 ≤ t)
    (hi : ∀ S ∈ H,Strict A S) (B : Finset J) (T : J → Finset I) (v : ∀ i,(T i).card=k*l)
    (cap : (B.card:ℝ)*l ≤ t*Fintype.card I)
    (cov : ∀ S ∈ H, ∃ i ∈ B,l ≤ (S ∩ T i).card) :
    ∃ V : Finset I, (V.card:ℝ) ≤ cost d k t * (Fintype.card I:ℝ)/l + 1 ∧
      ∀ S ∈ H,∃ i ∈ V,i ∈ S := by
  let y := budget d k t * (Fintype.card I:ℝ)/l
  have y0 : 0 ≤ y := by
    have u := budget_one d (show (1:ℝ) ≤ k by exact_mod_cast b) w
    unfold y
    have g : 0 ≤ budget d k t := by linarith
    positivity
  obtain ⟨x,Z,z,h⟩ := few D a b w hi B T v cap (Nat.le_ceil y)
  choose V c r using fun i => repair D A a b (v i)
  let X := univ.image x
  let Y := Z.biUnion V
  refine ⟨X ∪ Y,?_,?_⟩
  · have e : (X.card:ℝ) ≤ y+1 := by
      apply le_trans _ (Nat.ceil_lt_add_one y0).le
      exact_mod_cast (card_image_le (f:=x) (s:=univ)).trans_eq (by simp)
    have f : (Y.card:ℝ) ≤ (Fintype.card I:ℝ)/l * |upper d k| := by
      apply le_trans _ (mul_le_mul_of_nonneg_right z (abs_nonneg _))
      apply le_trans (Nat.cast_le.mpr (card_biUnion_le (s:=Z) (t:=V)))
      rw [Nat.cast_sum]
      apply (sum_le_sum (s:=Z) (fun i _ => (c i).trans (le_abs_self _))).trans
      rw [sum_const,nsmul_eq_mul]
    have u := add_le_add e f
    apply le_trans (Nat.cast_le.mpr (card_union_le X Y))
    rw [Nat.cast_add]
    apply u.trans_eq
    unfold y cost
    ring
  intro S p
  obtain ⟨i,u,m⟩ := cov S p
  by_cases t : i ∈ Z
  · obtain ⟨j,g,b⟩ := r i S (hi S p) m
    exact ⟨j,mem_union_right _ (mem_biUnion.mpr ⟨i,t,g⟩),b⟩
  obtain ⟨j,g⟩ := h i u t S p m
  exact ⟨x j,mem_union_left _ (mem_image_of_mem _ (mem_univ j)),g⟩


end
end EpsNets3D.Transversals.LocalSample
