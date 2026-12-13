module

public import EpsNetsAnalysis.Transversals.Parity.Rounds

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

/-- 用下界表述对偶距离，可覆盖根本没有非空依赖的情形。 -/
def Distance (H : Hyper I E) (L : ℕ) :=
  ∀ F, boundary H F = ∅ → F.Nonempty → L ≤ F.card

theorem Distance.size {L} {b : E → Bit} (d : Distance H L) (h : OddCut H b F) : L ≤ F.card := by
  apply d F h.1
  by_contra ne
  have v := h.2
  rw [not_nonempty_iff_eq_empty.mp ne,sum_empty] at v
  exact zero_ne_one v

theorem uniform_feasible [Fintype I] [Fintype E] (b : E → Bit) {L} (p : 0 < L)
    (d : Distance H L) :
    ((fun _ => (1:ℝ)/2),(fun _ => (1:ℝ)/L)) ∈ base H b true ∧
    (∑ _ : E, (1:ℝ)/L) = Fintype.card E / (L:ℝ) := by
  have pos : 1 ≤ (L:ℝ) := by exact_mod_cast p
  have box : Box (fun _ : E => (1:ℝ)/L) := fun _ =>
    ⟨by positivity,div_le_self zero_le_one pos⟩
  have e : paint ∅ (0 : I → Bit) = fun _ => (1:ℝ)/2 := by funext; simp [paint]
  rw [←e]
  refine ⟨⟨paint_box ∅ (0 : I → Bit),box,?_,?_⟩,?_⟩
  · intro j
    apply local_free (J := ∅) (x := 0) _ box
    simp [H.three]
  · intro _ F h
    change 1 ≤ ∑ _ ∈ F, (1:ℝ)/L
    rw [sum_const,nsmul_eq_mul,← mul_div_assoc,mul_one,one_le_div (by positivity : (0:ℝ) < L)]
    exact_mod_cast d.size h
  rw [sum_const,card_univ,nsmul_eq_mul,← mul_div_assoc,mul_one]

theorem packing_upper [Fintype E] {L} (p : 0 < L) (d : Distance H L)
    (b : E → Bit) (Y : Finset (Finset E)) (odd : ∀ C ∈ Y, OddCut H b C)
    (a : Finset E → ℝ) (pos : ∀ C ∈ Y, 0 ≤ a C)
    (cap : ∀ e, (∑ C ∈ Y, if e ∈ C then a C else 0) ≤ 1) :
    (∑ C ∈ Y, a C) ≤ (Fintype.card E:ℝ)/L := by
  rw [le_div_iff₀ (by positivity : (0:ℝ) < L),sum_mul]
  have lim (C) (h : C ∈ Y) : a C*L ≤ ∑ e : E, if e ∈ C then a C else 0 := by
    rw [sum_ite_mem,univ_inter,sum_const,nsmul_eq_mul,mul_comm]
    exact mul_le_mul_of_nonneg_right (Nat.cast_le.mpr (d.size (odd C h))) (pos _ h)
  apply le_trans (sum_le_sum lim)
  rw [sum_comm]
  apply le_trans (sum_le_sum fun e _ => cap e)
  rw [sum_const,card_univ,nsmul_eq_mul,mul_one]

/-- 真实覆盖的任意有符号仿射组合的总变差。
只使用覆盖的大小上下界，故也适用于其他有限优化问题。 -/
theorem signed_bound {X : Type} (U : Finset X) (cost c : X → ℝ) {τ n b : ℝ}
    (low : ∀ i ∈ U, τ ≤ cost i) (up : ∀ i ∈ U, cost i ≤ n) (gap : τ < n)
    (norm : (∑ i ∈ U, c i) = 1) (small : (∑ i ∈ U, c i * cost i) ≤ b) :
    1 + 2*(τ-b)/(n-τ) ≤ ∑ i ∈ U, |c i| := by
  have item (i) (h : i ∈ U) : (τ+n)*c i - 2*(c i * cost i) ≤ (n-τ)*|c i| := by
    rcases le_total 0 (c i) with a|a
    · rw [abs_of_nonneg a];nlinarith [mul_le_mul_of_nonneg_left (low i h) a]
    rw [abs_of_nonpos a];nlinarith [mul_le_mul_of_nonpos_left (up i h) a]
  have t := sum_le_sum item
  rw [sum_sub_distrib,← mul_sum,← mul_sum,← mul_sum,norm] at t
  rw [← le_sub_iff_add_le',div_le_iff₀ (sub_pos.mpr gap)]
  linarith

end
end EpsNets3D.Transversals.Parity
