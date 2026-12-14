module

public import EpsNetsAnalysis.Transversals.Remaining.PoolRisk

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {H : Finset (Finset I)}
  {a c : ℝ} {d r : ℕ} {A : I → Test d} {P Q : Law I}

theorem tiny (ha : 1 ≤ a) : 1/(4*a^2) < 1 := by
  have ap : 0 < a := by linarith
  rw [div_lt_iff₀ (by positivity)]
  nlinarith

theorem enough_draws (ha : 1 ≤ a)
    (cap : 16 * loadAt d a ≤ (r:ℝ)*c) :
    exp ((trials d a:ℝ)-r*c/2) ≤ 1/(4*a^2) := by
  have ap : 0 < a := by linarith
  rw [← log_le_log_iff (exp_pos _) (by positivity),log_exp,log_div one_ne_zero
    (by positivity),log_one,log_mul (by norm_num) (by positivity),log_pow,Nat.cast_ofNat]
  have v : a ≤ loadAt d a := by
    have w := grain_one d
    unfold loadAt
    exact (le_mul_of_one_le_left ap.le w).trans
      (le_mul_of_one_le_right (by positivity) (by linarith [log_nonneg ha]))
  linarith [trials_cap d ha,log_le_sub_one_of_pos (by norm_num : (0:ℝ)<4),
    log_le_sub_one_of_pos ap]

theorem constant_work (d : ℕ) (ha : 1 ≤ a) :
    (trials d a:ℝ) * (1/(4*a^2)+1/(4*a^2)) ≤ grain d := by
  have ap : 0 < a := by linarith
  have h : 0 < grain d := by linarith [grain_one d]
  apply (mul_le_mul_of_nonneg_right (trials_cap d ha) (by positivity)).trans
  unfold loadAt
  field_simp
  linarith [log_le_sub_one_of_pos ap]

theorem repair_estimate (D : 0 < d) (ha : 1 ≤ a)
    (dom : Dominates P Q c) (cap : 16*loadAt d a ≤ (r:ℝ)*c)
    (ne : H.Nonempty) (shape : ∀ T ∈ H, Strict A T)
    (massive : ∀ T ∈ H, 1/a ≤ mass Q T) :
    (trials d a:ℝ)*risk H P ∅ r ≤ grain d ∧ risk H Q ∅ (trials d a) < 1 := by
  have u := local_failure D ha Q ne shape massive
  have f := compare_draws dom H r (trials d a) ∅
  exact ⟨(mul_le_mul_of_nonneg_left (f.trans (add_le_add u (enough_draws ha cap)))
    (Nat.cast_nonneg _)).trans (constant_work d ha),u.trans_lt (tiny ha)⟩

def Hits (H : Finset (Finset I)) (S : Finset I) := ∀ T ∈ H, ∃ i ∈ S, i ∈ T

theorem repair_draw {b : ℕ} (h : risk H Q ∅ b < 1) (S : Finset I) :
    ∃ U : Finset I, (U.card:ℝ) ≤ b*penalty H S ∧ Hits H (S ∪ U) := by
  by_cases a : missed H S
  · have ok : ∃ x : Word I b, ¬ missed H (∅ ∪ draws x) := by
      by_contra! no
      have eq : risk H Q ∅ b = 1 := by
        simp only [risk,penalty,no,↓reduceIte,Law.avg_const]
      exact h.ne eq
    obtain ⟨x,hx⟩ := ok
    refine ⟨draws x,?_,?_⟩
    · rw [penalty,ite_eq_left a,mul_one]
      exact Nat.cast_le.mpr (card_image_le.trans (by simp))
    · intro T m
      by_contra! nh
      exact hx ⟨T,m,fun i hi => nh i (mem_union_right _ (by simpa using hi))⟩
  · refine ⟨∅,?_,?_⟩
    · simp [penalty,a]
    · intro T m
      by_contra! nh
      exact a ⟨T,m,fun i hi => nh i (mem_union_left _ hi)⟩

end
end EpsNets3D.Transversals.GridEntropy
