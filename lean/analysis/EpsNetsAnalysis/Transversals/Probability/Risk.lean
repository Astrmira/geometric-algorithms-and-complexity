module

public import EpsNetsAnalysis.Transversals.Probability.Variance

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


def scaledTerm (n : ℕ) (q : ℝ) (j : ℕ) :=
  factor j / ((n:ℝ)^overlap j * q^j)

theorem scaled_eq {n j : ℕ} (np : 0 < n) {q : ℝ} (p : 0 < q) (h : j ∈ range 5) :
    summand n q j = (n:ℝ)^6 * q^8 * scaledTerm n q j := by
  have a := overlap_le j
  have b : j ≤ 8 := by have := mem_range.mp h;omega
  have nn : (0:ℝ) < n := by exact_mod_cast np
  rw [summand,scaledTerm,← mul_div_assoc,eq_div_iff (by positivity : (n:ℝ)^overlap j * q^j ≠ 0)]
  have hn : (n:ℝ)^(6-overlap j) * (n:ℝ)^overlap j = (n:ℝ)^6 := by rw [← pow_add,Nat.sub_add_cancel a]
  have hq : q^(8-j) * q^j = q^8 := by rw [← pow_add,Nat.sub_add_cancel b]
  rw [← hn,← hq];ring

theorem divide_cost {n N q z u : ℝ} (h : 0 < N) (hq : 0 < q) (hu : 0 < u) (a : 0 ≤ z)
    (lim : n^6 ≤ 46080 * N) :
    N * (n^6*q^8*z) / (N*(q*u)^4/2)^2 ≤ 184320/u^8*z := by
  have eq : N * (n^6*q^8*z) / (N*(q*u)^4/2)^2 = n^6*(4*z/(N*u^8)) := by
    field_simp;ring
  exact eq.le.trans ((mul_le_mul_of_nonneg_right lim
    (show 0 ≤ 4*z/(N*u^8) by positivity)).trans_eq (by field_simp;ring))
namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

theorem risk_bounds (n : 12 ≤ Fintype.card I) (h : 0 < M.q) :
    M.null.pr M.rejects ≤ 184320/M.a.beta^8 * (1/(scale (Fintype.card I)*M.q)^4) ∧
    M.planted.pr (fun y => ¬M.rejects y) ≤
      184320/M.a.beta^8 * ∑ j ∈ range 5, scaledTerm (Fintype.card I) M.q j := by
  have nn : 0 < Fintype.card I := by omega
  have ns := scale_pos nn
  have cost := fun z (a : 0 ≤ z) => divide_cost (copies_pos n) h M.a.beta_pos a (copies_lower n)
  constructor
  · apply le_trans (M.first_error n h)
    have eq : (Fintype.card I:ℝ)^6 * M.q^8 * (1/(scale (Fintype.card I)*M.q)^4) = M.q^4 := by
      rw [mul_pow,show scale (Fintype.card I)^4 = (Fintype.card I:ℝ)^6 by
        rw [show 4 = 2*2 by rfl,pow_mul,scale_sq,← pow_mul]]
      field_simp
    have c := cost (1/(scale (Fintype.card I)*M.q)^4) (by positivity)
    rwa [eq] at c
  apply le_trans (M.second_error n h)
  have eq : (∑ j ∈ range 5, summand (Fintype.card I) M.q j) =
      (Fintype.card I:ℝ)^6 * M.q^8 * ∑ j ∈ range 5, scaledTerm (Fintype.card I) M.q j := by
    rw [mul_sum]
    exact sum_congr rfl fun _ e => scaled_eq nn h e
  rw [eq]
  apply cost
  refine sum_nonneg fun j _ => ?_
  exact div_nonneg (factor_pos j).le (by positivity)

end Experiment

end
end EpsNets3D.Transversals.Prob
