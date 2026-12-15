module

public import EpsNetsAnalysis.Transversals.Staircase.Integrate
public import Mathlib.Tactic.Choose

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil

variable {ι : Type} {P : Finset ι} {Q : Set (Finset ι)}
  {k v C B D R : ℝ} {a : ℝ → ℝ} {r : ι → ℝ}

-- 各部分只需覆盖 P，总标号数的预算排除了重复收费。允许空部件。
theorem pay_parts {J : Finset ℕ} {S : ℕ → Finset ι}
    (hk : 0 < k) (hv : 0 < v) (hj : (J.card:ℝ) ≤ v)
    (hu : ∀ j ∈ J, S j ⊆ P) (hc : P ⊆ J.biUnion S)
    (hs : (∑ j ∈ J, ((S j).card:ℝ)) ≤ P.card) (hC : 0 ≤ C)
    (hp : ∀ j ∈ J, Pays (S j) Q (k/v) (C*((S j).card:ℝ))) :
    Pays P Q k (C*P.card) := by
  classical
  choose! W hw hc' hh using hp
  refine ⟨J.biUnion W, ?_, ?_, ?_⟩
  · exact biUnion_subset.mpr fun j hj => (hw j hj).trans (hu j hj)
  · calc
      _ ≤ ∑ j ∈ J, ((W j).card:ℝ) := by exact_mod_cast card_biUnion_le
      _ ≤ ∑ j ∈ J, C*((S j).card:ℝ) := sum_le_sum hc'
      _ ≤ _ := by rw [← mul_sum]; exact mul_le_mul_of_nonneg_left hs hC
  intro F hf hweight
  have hsum : k ≤ ∑ j ∈ J, ((F ∩ S j).card:ℝ) := by
    have hsub : F ∩ P ⊆ J.biUnion (fun j => F ∩ S j) := by
      intro i hi
      obtain ⟨hiF,hiP⟩ := mem_inter.mp hi
      obtain ⟨j,hj,hiS⟩ := mem_biUnion.mp (hc hiP)
      exact mem_biUnion.mpr ⟨j,hj,mem_inter.mpr ⟨hiF,hiS⟩⟩
    exact hweight.trans (by exact_mod_cast (card_le_card hsub).trans card_biUnion_le)
  have hn : J.Nonempty := by
    by_contra he
    rw [not_nonempty_iff_eq_empty.mp he,sum_empty] at hsum
    linarith
  have he : ∃ j ∈ J, k/v ≤ ((F ∩ S j).card:ℝ) := by
    by_contra! h
    have hh := sum_lt_sum_of_nonempty hn h
    rw [sum_const,nsmul_eq_mul] at hh
    have hx : (J.card:ℝ)*(k/v) ≤ k := by
      apply le_trans (mul_le_mul_of_nonneg_right hj (by positivity : 0 ≤ k/v))
      exact le_of_eq (by field_simp)
    linarith
  obtain ⟨j,hj,hv'⟩ := he
  obtain ⟨i,hi⟩ := hh j hj F hf hv'
  exact ⟨i,mem_inter.mpr ⟨mem_biUnion.mpr ⟨j,hj,(mem_inter.mp hi).1⟩,(mem_inter.mp hi).2⟩⟩

-- a 为不减的开销函数，例如 1+α(max(2,r))。将常数 D 和 a 的系数分开。
def Subdivide (P : Finset ι) (Q : Set (Finset ι)) (r : ι → ℝ) (D : ℝ) (a : ℝ → ℝ) : Prop :=
  ∀ T ⊆ P, ∀ L : ℝ, 1 ≤ L → (∀ i ∈ T, r i ≤ L) →
    ∃ (J : Finset ℕ) (S : ℕ → Finset ι), (J.card:ℝ) ≤ D*L ∧
      (∀ j ∈ J, S j ⊆ T) ∧ T ⊆ J.biUnion S ∧
      (∑ j ∈ J, ((S j).card:ℝ)) ≤ T.card ∧
      ∀ j ∈ J, ∀ k : ℝ, 0 < k →
        Pays (S j) Q k (a ((S j).card/k) / k * (S j).card)

theorem capped_parts (hD : 0 < D) (ha : Monotone a) (hp : 0 < a R)
    (hs : Subdivide P Q r D a) :
    Limited P Q r 1 (a R*D) (a R*R) := by
  intro T ht L k hL hk hr hcap
  obtain ⟨J,S,hj,hu,hc,htot,hpay⟩ := hs T ht L hL hr
  have hLp : 0 < L := lt_of_lt_of_le zero_lt_one hL
  refine pay_parts hk (mul_pos hD hLp) hj hu hc htot (by positivity) ?_
  intro j hj'
  have hw : ((S j).card:ℝ)/(k/(D*L)) ≤ R := by
    apply le_of_mul_le_mul_left _ hp
    apply le_trans _ hcap
    calc
      _ ≤ a R * ((T.card:ℝ)/(k/(D*L))) :=
        mul_le_mul_of_nonneg_left (div_le_div_of_nonneg_right
          (Nat.cast_le.mpr (card_le_card (hu j hj'))) (by positivity)) hp.le
      _ = _ := by field_simp
  refine enlarge (hpay j hj' _ (by positivity)) ?_
  apply mul_le_mul_of_nonneg_right _ (by positivity)
  apply le_trans (div_le_div_of_nonneg_right (ha hw) (by positivity : 0 ≤ k/(D*L)))
  exact le_of_eq (by field_simp)

theorem middle {q : ℝ} (hq : 1 < q) :
    ∃ A : ℝ, 0 < A ∧ ∀ (P : Finset ι) (Q : Set (Finset ι)) (r : ι → ℝ)
      (a : ℝ → ℝ) (B D k : ℝ), Monotone a → (∀ u, 0 < a u) → 0 < D → 1 ≤ B → 0 < k →
      (∀ i ∈ P, 0 ≤ r i) → (∑ i ∈ P, r i^q) ≤ P.card * B^q →
      Subdivide P Q r D a →
      let R := A * D * B / k * P.card
      Pays P Q k (a R * R) := by
  obtain ⟨A,hA,hu⟩ := capped_integral (ι := ι) hq
  refine ⟨A,hA,?_⟩
  intro P Q r a B D k ha hp hD hB hk hr hw hs
  let R := A*D*B/k*P.card
  have hh : A*(a R*D)*B/k*P.card = a R*R := by unfold R; ring
  have hf := capped_parts hD ha (hp R) hs
  rw [← hh] at hf
  change Pays P Q k (a R * R)
  rw [← hh]
  exact hu P Q r _ 1 B k (mul_pos (hp R) hD).le zero_lt_one hB hk hr hw hf

end
end EpsNets3D.Transversals.Staircase
