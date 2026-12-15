module

public import EpsNetsAnalysis.Transversals.Staircase.Payment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil

variable {ι : Type} {P : Finset ι} {Q : Set (Finset ι)}
  {k C B γ L : ℝ} {r : ι → ℝ}

-- 临界矩中各层共用同一个总和，不能给每一层各计一份完整的矩。
theorem layers_at_one (J : ℕ) (hk : 0 < k) (hC : 0 ≤ C) (hB : 0 < B) (hg : γ ≤ B)
    (hr : ∀ i ∈ P, B < r i) (hm : ∀ i ∈ P, r i ≤ 2^J * B)
    (hp : AtScale P Q r γ C) :
    Pays P Q ((J+1:ℝ)*k) (2*C/k*(∑ i ∈ P, r i)) := by
  induction J generalizing P B with
  | zero =>
    simp only [pow_zero,one_mul] at hm
    have he : P = ∅ := eq_empty_iff_forall_notMem.mpr fun i hi => (hr i hi).not_ge (hm i hi)
    subst P
    refine ⟨∅, Subset.refl _, by simp, ?_⟩
    intro A _ ha
    simp at ha
    exact False.elim (hk.not_ge ha)
  | succ J ih =>
    let T := above P r (2*B)
    have ht : T ⊆ P := filter_subset ..
    have hh : ∀ i ∈ T, 2*B < r i := fun i hi => (mem_filter.mp hi).2
    have hl : ∀ i ∈ T, r i ≤ 2^J*(2*B) := by
      intro i hi
      simpa only [pow_succ,mul_assoc] using hm i (ht hi)
    have hu := ih (show 0 < 2*B by positivity) (by linarith) hh hl (restrict_scale ht hp)
    have hv := hp (P \ T) sdiff_subset (2*B) k (by linarith) hk (fun _ hi => below hi)
    refine join ht (by push_cast; linarith) hv hu ?_
    have hlb : B*(P \ T).card ≤ ∑ i ∈ P \ T, r i := by
      rw [mul_comm, ← nsmul_eq_mul, ← sum_const]
      exact sum_le_sum fun i hi => (hr i (mem_sdiff.mp hi).1).le
    have he := sum_sdiff ht (f := r)
    rw [← he, mul_add]
    exact add_le_add (by
      apply le_trans (le_of_eq (show _ = 2*C/k*(B*(P \ T).card) by ring))
      exact mul_le_mul_of_nonneg_left hlb (by positivity)) le_rfl

-- 尾部只调用一次 VC 上界。J 取使 2^J 覆盖 VC 对数因子的任一自然数。
theorem at_one (J : ℕ) (hk : 0 < k) (hC : 0 ≤ C) (hγ : 0 < γ)
    (hr : ∀ i ∈ P, 0 ≤ r i) (hp : AtScale P Q r γ (C/γ))
    (hvc : ∀ S ⊆ P, Pays S Q (k/3) (C*2^J/(k/3)*S.card)) :
    Pays P Q k (3*C/k * (P.card + (2*J+3:ℝ)*(∑ i ∈ P, r i)/γ)) := by
  let T := above P r γ
  let U := above T r (2^J*γ)
  have ht : T ⊆ P := filter_subset ..
  have hu : U ⊆ T := filter_subset ..
  have hb : ∀ i ∈ T \ U, γ < r i := fun i hi => (mem_filter.mp (mem_sdiff.mp hi).1).2
  have hl : ∀ i ∈ T \ U, r i ≤ 2^J*γ := fun i hi => below hi
  have hg := on_lower (div_nonneg hC hγ.le) hγ (by positivity : 0 < k/3) le_rfl hp
  have hx := layers_at_one J (by positivity : 0 < k/(3*(J+1:ℝ))) (div_nonneg hC hγ.le)
    hγ le_rfl hb hl (restrict_scale (sdiff_subset.trans ht) hp)
  have hy := hvc _ (hu.trans ht)
  let E := ∑ i ∈ P, r i
  have hx' : (∑ i ∈ T \ U, r i) ≤ E :=
    sum_le_sum_of_subset_of_nonneg (sdiff_subset.trans ht) (fun i hi _ => hr i hi)
  have hy' : (U.card:ℝ) * (2^J*γ) ≤ E := by
    rw [← nsmul_eq_mul, ← sum_const]
    exact (sum_le_sum (s := U) (g := r) fun _ hi => (mem_filter.mp hi).2.le).trans
      (sum_le_sum_of_subset_of_nonneg (hu.trans ht) (fun i hi _ => hr i hi))
  have htail : C*2^J/(k/3)*U.card ≤ 3*C/k * (E/γ) := by
    calc
      _ = 3*C/k * ((U.card*(2^J*γ))/γ) := by field_simp
      _ ≤ _ := mul_le_mul_of_nonneg_left (div_le_div_of_nonneg_right hy' hγ.le) (by positivity)
  have hmid : 2*(C/γ)/(k/(3*(J+1:ℝ)))*(∑ i ∈ T \ U, r i) ≤
      3*C/k * ((2*(J+1:ℝ))*E/γ) := by
    calc
      _ ≤ 2*(C/γ)/(k/(3*(J+1:ℝ)))*E := mul_le_mul_of_nonneg_left hx' (by positivity)
      _ = _ := by field_simp
  have hah : Pays T Q (2*k/3) (3*C/k*((2*J+3:ℝ)*E/γ)) := by
    refine join hu ?_ hx hy ?_
    · apply le_of_eq
      field_simp; ring
    exact (add_le_add hmid htail).trans (le_of_eq (by ring))
  refine join ht (by linarith) hg hah ?_
  unfold E
  exact le_of_eq (by field_simp)

end
end EpsNets3D.Transversals.Staircase
