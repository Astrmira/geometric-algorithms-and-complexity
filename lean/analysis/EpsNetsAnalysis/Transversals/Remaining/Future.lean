module

public import EpsNetsAnalysis.Transversals.Shallow.Lifts

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Shallow Prob
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {m : ℕ} {B : Finset I}

-- 用相同的有限载体表示每个代表内部的均匀律，代表外质量为零。
def localLaw (B : Finset I) (p : B.Nonempty) : Law I where
  mass i := if i ∈ B then (B.card:ℝ)⁻¹ else 0
  nonneg i := by split <;> positivity
  total := by
    have l := card_pos.mpr p
    rw [← sum_filter,filter_mem_eq_inter,univ_inter,sum_const,nsmul_eq_mul,
      mul_inv_cancel₀ (by positivity)]

theorem local_avg (p : B.Nonempty) (f : I → ℝ) :
    (B.card:ℝ)*(localLaw B p).avg f = ∑ i ∈ B, f i := by
  have l := card_pos.mpr p
  simp only [localLaw,Law.avg,ite_mul,zero_mul,← sum_filter,filter_mem_eq_inter,univ_inter]
  rw [← mul_sum,← mul_assoc,mul_inv_cancel₀ (by positivity),one_mul]

theorem local_mass (p : B.Nonempty) (T : Finset I) :
    mass (localLaw B p) T = ((T ∩ B).card:ℝ) / B.card := by
  simp only [mass,localLaw,← sum_filter,filter_mem_eq_inter,sum_const,nsmul_eq_mul,div_eq_mul_inv]

def draws (x : Word I m) := univ.image x
def missed (H : Finset (Finset I)) (S : Finset I) :=
  ∃ T ∈ H, ∀ i ∈ S, i ∉ T

def penalty (H : Finset (Finset I)) (S : Finset I) : ℝ :=
  if missed H S then 1 else 0

variable (H : Finset (Finset I)) (Q : Law I)

def risk (S : Finset I) (m : ℕ) :=
  (iid m Q).avg fun x => penalty H (S ∪ draws x)

theorem first (S : Finset I) : risk H Q S 0 = penalty H S := by
  have e (x : Word I 0) : draws x = ∅ := by simp [draws]
  simp only [risk,e,union_empty,Law.avg_const]

omit [Fintype I] in
theorem mono_penalty {S T : Finset I} (h : S ⊆ T) : penalty H T ≤ penalty H S := by
  unfold penalty
  have t : missed H T → missed H S :=
    fun ⟨U,a,b⟩ => ⟨U,a,fun i m => b i (h m)⟩
  split_ifs <;> norm_num
  grind

theorem mono_risk {S T : Finset I} (h : S ⊆ T) (m : ℕ) :
    risk H Q T m ≤ risk H Q S m :=
  Law.avg_le _ (fun _ => mono_penalty H (union_subset (h.trans subset_union_left) subset_union_right))

theorem risk_bounds (S : Finset I) (m : ℕ) :
    0 ≤ risk H Q S m ∧ risk H Q S m ≤ penalty H S := by
  constructor
  · apply (Law.avg_const (iid m Q) 0).ge.trans
    apply Law.avg_le
    intro x
    unfold penalty
    split <;> norm_num
  · exact Law.avg_mono _ (fun _ => mono_penalty H subset_union_left)

omit [Fintype I] in
private theorem cons (i : I) (x : Word I m) :
    draws (Fin.cons (α:=fun _ => I) i x) = insert i (draws x) := by
  ext j
  simp only [draws,mem_image,mem_univ,true_and,mem_insert]
  constructor
  · rintro ⟨v,h⟩
    cases v using Fin.cases with
    | zero => exact Or.inl h.symm
    | succ v => exact Or.inr ⟨v,by simpa using h⟩
  · rintro (rfl|⟨v,rfl⟩)
    · exact ⟨0,rfl⟩
    · exact ⟨v.succ,by simp⟩

-- 把一次局部独立抽样拆为首点和后续抽样。
theorem risk_succ (S : Finset I) (m : ℕ) :
    risk H Q S (m+1) = Q.avg (fun i => risk H Q (insert i S) m) := by
  let e := Fin.consEquiv (fun _ : Fin (m+1) => I)
  unfold risk Law.avg
  rw [← Equiv.sum_comp e,Fintype.sum_prod_type]
  apply sum_congr rfl
  intro i _
  rw [mul_sum]
  apply sum_congr rfl
  intro x _
  change (∏ j : Fin (m+1), Q.mass (Fin.cons (α:=fun _ => I) i x j)) *
    penalty H (S ∪ draws (Fin.cons (α:=fun _ => I) i x)) =
    Q.mass i * ((∏ j, Q.mass (x j)) * penalty H (insert i S ∪ draws x))
  rw [Fin.prod_univ_succ,cons,union_insert,insert_union,mul_assoc]
  simp

end
end EpsNets3D.Transversals.Ratios
