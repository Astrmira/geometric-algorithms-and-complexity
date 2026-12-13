module

public import EpsNetsAnalysis.Transversals.Probability.Oracle

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


open Filter Topology

theorem power_floor {q C : ℝ} (h : 0 ≤ q) (p : q ≤ 1/4) {m : ℕ} (cap : m*q ≤ C) :
    Real.exp (-4*C) ≤ (1-2*q)^m := by
  have e : Real.exp (-4*q) ≤ 1-2*q := by
    rw [neg_mul,Real.exp_neg,inv_le_iff_one_le_mul₀ (Real.exp_pos _)]
    have a := mul_le_mul_of_nonneg_right (Real.add_one_le_exp (4*q))
      (show 0 ≤ 1-2*q by linarith)
    nlinarith
  have a : -4*C ≤ m*(-4*q) := by linarith
  exact (Real.exp_le_exp.mpr a).trans ((Real.exp_nat_mul _ _).le.trans
    (pow_le_pow_left₀ (Real.exp_pos _).le e _))

namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

def isolated (i : I) (y : Triple I → Bool) : ℝ :=
  ∏ e ∈ star i, (1-obs (y e))

theorem isolated_iff (i : I) (y : Triple I → Bool) :
    isolated i y = if ∀ e ∈ star i, y e = false then 1 else 0 := by
  by_cases a : ∀ e ∈ star i, y e = false
  · rw [ite_eq_left a]
    exact prod_eq_one fun e h => by rw [a _ h];simp [obs]
  rw [ite_eq_right a]
  push Not at a
  obtain ⟨e,h,ne⟩ := a
  exact prod_eq_zero h (by simp [obs,Bool.eq_true_of_not_eq_false ne])

theorem isolated_mean :
    M.null.avg (fun y => ∑ i, isolated i y) =
      Fintype.card I * (1-M.q)^((Fintype.card I - 1).choose 2) := by
  have v (i : I) : M.null.avg (isolated i) = (1-M.q)^((Fintype.card I - 1).choose 2) := by
    unfold null isolated
    rw [product_part _ _ (fun _ b => 1-obs b)]
    have e : (bern M.q ⟨M.pos,M.upper⟩).avg (fun b => 1-obs b) = 1-M.q := by
      rw [bern_avg];simp [obs]
    simp only [e,prod_const,star_card]
  rw [Law.avg_sum _ _ (fun i => isolated i)]
  simp_rw [v]
  rw [sum_const,card_univ,nsmul_eq_mul]

omit [DecidableEq I] in
theorem sparse_rate {C : ℝ} (m : M.mbar ≤ C * Fintype.card I)
    (n : 6 ≤ Fintype.card I) (t : 192*C ≤ Fintype.card I) :
    M.q ≤ 1/4 ∧ ((Fintype.card I-1).choose 2:ℝ)*M.q ≤ 48*C := by
  have h : (6:ℝ) ≤ Fintype.card I := by exact_mod_cast n
  have np : 0 < (Fintype.card I:ℝ) := by linarith
  have l := binom_lower (k := 3) n
  norm_num [Nat.factorial] at l
  have bound : (Fintype.card I:ℝ)^2 * M.q ≤ 48*C := by
    apply le_of_mul_le_mul_left _ np
    unfold mbar at m
    linarith only [m,mul_le_mul_of_nonneg_right l M.pos]
  have top : ((Fintype.card I-1).choose 2 : ℝ) ≤ (Fintype.card I:ℝ)^2 := by
    exact_mod_cast (Nat.choose_le_pow (Fintype.card I-1) 2).trans
      (Nat.pow_le_pow_left (Nat.sub_le _ _) _)
  refine ⟨?_,(mul_le_mul_of_nonneg_right top M.pos).trans bound⟩
  apply le_of_mul_le_mul_left _ np
  have sq : (Fintype.card I:ℝ) ≤ (Fintype.card I:ℝ)^2 := by nlinarith
  exact (mul_le_mul_of_nonneg_right sq M.pos).trans (bound.trans (by linarith))

theorem linear_risk {C : ℝ} (m : M.mbar ≤ C * Fintype.card I)
    (n : 6 ≤ Fintype.card I) (t : 192*C ≤ Fintype.card I) (g : (Triple I → Bool) → I → Bool) :
    Real.exp (-4*(48*C)) * (1-M.a.p) ≤ M.risk g := by
  obtain ⟨p,cap⟩ := M.sparse_rate m n t
  obtain ⟨i⟩ := Fintype.card_pos_iff.mp (show 0 < Fintype.card I by omega)
  exact (mul_le_mul_of_nonneg_right (power_floor M.pos p cap) M.a.room.le).trans
    (M.risk_lower (by linarith) i g)

theorem no_recovery (M : ∀ n, Experiment (Fin n)) (a : Bias) (bias : ∀ n, (M n).a = a)
    (C : ℝ) (m : ∀ᶠ n in atTop, (M n).mbar ≤ C*n) :
    ∃ δ : ℝ, 0 < δ ∧ ∀ᶠ n in atTop, ∀ g : (Triple (Fin n) → Bool) → Fin n → Bool,
      δ ≤ (M n).risk g := by
  refine ⟨Real.exp (-4*(48*C)) * (1-a.p),mul_pos (Real.exp_pos _) a.room,?_⟩
  filter_upwards [m,eventually_ge_atTop 6,
    (tendsto_natCast_atTop_atTop (R := ℝ)).eventually (eventually_ge_atTop (192*C))]
    with n hn h t
  intro g
  simpa only [bias] using (M n).linear_risk (C := C) (by simpa using hn)
    (by simpa using h) (by simpa using t) g

theorem isolated_many {C : ℝ} (m : M.mbar ≤ C * Fintype.card I)
    (n : 6 ≤ Fintype.card I) (t : 192*C ≤ Fintype.card I) :
    Fintype.card I * Real.exp (-4*(48*C)) ≤
      M.null.avg (fun y => ∑ i, isolated i y) := by
  obtain ⟨p,cap⟩ := M.sparse_rate m n t
  rw [M.isolated_mean]
  apply mul_le_mul_of_nonneg_left _ (Nat.cast_nonneg _)
  apply (power_floor M.pos p cap).trans
  exact pow_le_pow_left₀ (by linarith) (by linarith [M.pos]) _

theorem linear_oracle {C : ℝ} (m : M.mbar ≤ C * Fintype.card I)
    (n : 6 ≤ Fintype.card I) (t : 192*C ≤ Fintype.card I) (i : I)
    (g : (I → Bool) → (Triple I → Bool) → Bool)
    (blind : ∀ x v, (∀ j, j ≠ i → x j = v j) → g x = g v) :
    Real.exp (-4*(48*C)) * (1-M.a.p) ≤ M.oracleError i g := by
  obtain ⟨p,cap⟩ := M.sparse_rate m n t
  rw [← star_card i] at cap
  exact (mul_le_mul_of_nonneg_right (power_floor M.pos p cap) M.a.room.le).trans
    (M.oracle_lower (by linarith) i g blind)

end Experiment

end
end EpsNets3D.Transversals.Prob
