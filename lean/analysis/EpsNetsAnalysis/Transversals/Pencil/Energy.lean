module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Algebra.Order.BigOperators.Group.Finset
public import Mathlib.Data.Finset.Card

@[expose] public section

namespace EpsNets3D.Transversals.Pencil
noncomputable section
open scoped Classical
open Finset

variable {ι : Type} {P : Finset ι} {f g : ι → ℝ} {s d k n L c : ℝ}

def exceptional (P : Finset ι) (f g : ι → ℝ) (d : ℝ) :=
  P.filter fun i => d < |f i| ∨ d < |g i|

theorem small_tail (hd : 0 < d)
    (he : ∑ i ∈ P, (f i^2 + g i^2) ≤ 2*s^2*P.card) :
    ((exceptional P f g d).card : ℝ) ≤ min 1 (2*s^2/d^2)*P.card := by
  let T := exceptional P f g d
  have ht : T ⊆ P := filter_subset ..
  have hu : ∑ _i ∈ T, d^2 ≤ ∑ i ∈ T, (f i^2 + g i^2) := by
    refine sum_le_sum fun i hi => ?_
    rcases (mem_filter.mp hi).2 with h|h
    · have hq := pow_le_pow_left₀ hd.le h.le 2
      rw [sq_abs] at hq
      linarith [sq_nonneg (g i)]
    have hq := pow_le_pow_left₀ hd.le h.le 2
    rw [sq_abs] at hq
    linarith [sq_nonneg (f i)]
  have hk := hu.trans ((sum_le_sum_of_subset_of_nonneg ht
    (fun i _ _ => add_nonneg (sq_nonneg (f i)) (sq_nonneg (g i)))).trans he)
  rw [sum_const,nsmul_eq_mul] at hk
  rw [min_mul_of_nonneg _ _ (Nat.cast_nonneg _),one_mul]
  apply le_min (Nat.cast_le.mpr (card_le_card ht))
  rw [div_mul_eq_mul_div]
  exact (le_div_iff₀ (by positivity)).mpr hk

-- 两个谱方向共享同一份例外预算，抽中的点始终保留原始标号。
def Pays (P : Finset ι) (Q : Set (Finset ι)) (k n : ℝ) : Prop :=
  ∃ T ⊆ P, (T.card : ℝ) ≤ n ∧
    ∀ A ∈ Q, k ≤ ((A ∩ P).card : ℝ) → (T ∩ A).Nonempty

theorem combine {Q : Set (Finset ι)} {T : Finset ι} {u v : ℝ}
    (ht : T ⊆ P) (ha : Pays (P \ T) Q (k/2) u) (hb : Pays T Q (k/2) v)
    (hc : u+v ≤ n) : Pays P Q k n := by
  obtain ⟨X,hx,hm,hu⟩ := ha
  obtain ⟨Y,hy,hp,hv⟩ := hb
  refine ⟨X ∪ Y,union_subset (hx.trans sdiff_subset) (hy.trans ht),?_,?_⟩
  · have he : ((X ∪ Y).card : ℝ) ≤ X.card + (Y.card : ℝ) := by
      exact_mod_cast card_union_le X Y
    linarith
  intro A hA he
  have hf : A ∩ P ⊆ (A ∩ (P \ T)) ∪ (A ∩ T) := by
    intro i hi
    obtain ⟨hi,hj⟩ := mem_inter.mp hi
    by_cases hj' : i ∈ T
    · exact mem_union_right _ (mem_inter.mpr ⟨hi,hj'⟩)
    exact mem_union_left _ (mem_inter.mpr ⟨hi,mem_sdiff.mpr ⟨hj,hj'⟩⟩)
  have hr : ((A ∩ P).card : ℝ) ≤ (A ∩ (P \ T)).card + ((A ∩ T).card : ℝ) := by
    exact_mod_cast (card_le_card hf).trans (card_union_le _ _)
  rw [union_inter_distrib_right]
  by_cases hz : k/2 ≤ ((A ∩ T).card : ℝ)
  · exact (hv A hA hz).mono subset_union_right
  exact (hu A hA (by linarith)).mono subset_union_left

theorem numerical_rank {Q : Set (Finset ι)} (hd : 0 < d) (hc : 0 ≤ c) (hl : 0 ≤ L)
    (he : ∑ i ∈ P, (f i^2 + g i^2) ≤ 2*s^2*P.card)
    (ha : Pays (P \ exceptional P f g d) Q (k/2) (c*P.card))
    (hb : Pays (exceptional P f g d) Q (k/2) (c*L*(exceptional P f g d).card)) :
    Pays P Q k (c*P.card*(1+min 1 (2*s^2/d^2)*L)) := by
  refine combine (filter_subset ..) ha hb ?_
  linarith only [mul_le_mul_of_nonneg_left (small_tail hd he) (mul_nonneg hc hl)]

end
end EpsNets3D.Transversals.Pencil
