module

public import EpsNetsAnalysis.Transversals.Marked.Lists
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Marked
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {S : Finset I} {X Y : I → ℝ} {q p : ℝ → ℝ}
    {l : ℕ} {B : ℝ}

def hits (S : Finset I) (X Y : I → ℝ) (q p : ℝ → ℝ) :=
  S.filter fun i => q (X i) < p (Y i)

-- 窄带内纵向得分的振幅不超过任意两个不同横坐标的得分差。
theorem rectangles (he : (hits S X Y q p).Nonempty)
    (hg : ∀ i ∈ S, ∀ j ∈ S, X i < X j → p (Y j)-p (Y i) ≤ q (X j)-q (X i)) :
    ∃ r : ℝ, hits S X Y q p = (S.filter fun i => X i < r) ∪
      (S.filter fun i => X i = r ∧ q r < p (Y i)) := by
  obtain ⟨j,hj,hu⟩ := exists_max_image _ X he
  have hj' := mem_filter.mp hj
  refine ⟨X j,?_⟩
  ext i
  rw [hits,mem_filter,mem_union,mem_filter,mem_filter]
  constructor
  · rintro ⟨hi,h⟩
    have hz := hu i (mem_filter.mpr ⟨hi,h⟩)
    rcases hz.eq_or_lt with h'|h'
    · rw [h'] at h
      exact Or.inr ⟨hi,h',h⟩
    exact Or.inl ⟨hi,h'⟩
  rintro (⟨hi,h⟩|⟨hi,he,h⟩)
  · exact ⟨hi,by linarith only [hg i hi j hj'.1 h,hj'.2]⟩
  exact ⟨hi,by rwa [he]⟩

theorem discard (hl : 0 < l)
    (hg : ∀ i ∈ S, ∀ j ∈ S, X i < X j → p (Y j)-p (Y i) ≤ q (X j)-q (X i))
    (hr : ∀ R : Finset I, R ⊆ hits S X Y q p →
      ((∃ r, R = S.filter fun i => X i < r) ∨
      (∃ r, R = S.filter fun i => X i = r ∧ q r < p (Y i))) → R.card < l) :
    (hits S X Y q p).card < 2*l := by
  rcases (hits S X Y q p).eq_empty_or_nonempty with h|h
  · rw [h,card_empty]; omega
  obtain ⟨r,he⟩ := rectangles h hg
  have h₁ := hr _ (he.symm ▸ subset_union_left) (Or.inl ⟨r,rfl⟩)
  have h₂ := hr _ (he.symm ▸ subset_union_right) (Or.inr ⟨r,rfl⟩)
  rw [he]
  exact lt_of_le_of_lt (card_union_le _ _) (by omega)

theorem central_box {L U D E W K C η : ℝ} (hW : 0 < W) (hU : L < U)
    (hC : 0 ≤ C) (hg : 2*C*η < K) (hs : D ≤ 2*η*W)
    (hp : U-p E ≤ C*(U-L)/W*D) :
    U-K*(U-L) < p E := by
  have h₁ := mul_le_mul_of_nonneg_left hs (show 0 ≤ C*(U-L)/W by
    exact div_nonneg (mul_nonneg hC (sub_nonneg.mpr hU.le)) hW.le)
  rw [show C*(U-L)/W*(2*η*W) = 2*C*η*(U-L) by field_simp] at h₁
  linarith only [hp,h₁,mul_lt_mul_of_pos_right hg (sub_pos.mpr hU)]

theorem chain {n : ℕ} (w : ℕ → ℕ) (h : ∀ i < n, 2*w (i+1) ≤ w i)
    (ht : 1 ≤ w n) : 2^n ≤ w 0 := by
  have hv (m : ℕ) (hm : m ≤ n) : 2^m*w m ≤ w 0 := by
    induction m with
    | zero => simp
    | succ i ih =>
      rw [pow_succ,mul_assoc]
      exact (Nat.mul_le_mul_left _ (h i hm)).trans (ih (by omega))
  simpa using (Nat.mul_le_mul_left _ ht).trans (hv n le_rfl)

end
end EpsNets3D.Transversals.Marked
