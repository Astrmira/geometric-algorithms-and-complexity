module

public import EpsNetsAnalysis.Transversals.Proof19.CurveRoots

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Curve
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Polynomial
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {k t : ℕ}

theorem step {p : Polynomial ℤ} {a : ℤ} (h : ∀ n, |p.coeff n| ≤ a) (i : I) (n : ℕ) :
    |(p * (Polynomial.X-Polynomial.C (label i))).coeff n| ≤ a*(Fintype.card I + (1:ℤ)) := by
  have b (r : ℕ) : |p.coeff r * label i| ≤ a*Fintype.card I := by
    rw [abs_mul,abs_of_pos (label_pos _)]
    exact mul_le_mul (h r) (label_le _) (label_pos _).le ((abs_nonneg _).trans (h r))
  cases n with
  | zero =>
    rw [mul_sub,coeff_sub,coeff_mul_X_zero,coeff_mul_C,zero_sub,abs_neg,mul_add,mul_one]
    exact (b 0).trans (le_add_of_nonneg_right ((abs_nonneg _).trans (h 0)))
  | succ n =>
    rw [coeff_mul_X_sub_C,mul_add,mul_one,add_comm (_ * _) a]
    exact (abs_sub _ _).trans (add_le_add (h n) (b _))

theorem coeff_bound (S : Finset I) (n : ℕ) :
    |(roots S).coeff n| ≤ (Fintype.card I+(1:ℤ))^(2*S.card) := by
  induction S using Finset.induction_on generalizing n with
  | empty =>
    simp [roots,Polynomial.coeff_one];split <;> norm_num
  | @insert i S b ih =>
    rw [show roots (insert i S) = roots S * (Polynomial.X - Polynomial.C (label i))^2 by
      rw [roots,prod_insert b,mul_comm,roots],sq,← mul_assoc,card_insert_of_notMem b,
      mul_add,mul_one,pow_add,sq,← mul_assoc]
    exact step (step ih i) i n

theorem eval_split {S : Finset I} (h : S.card ≤ k) (a : ℤ) :
    (roots S).eval a = (roots S).coeff 0 +
      ∑ r : Fin (2*k), (roots S).coeff (r.val+1) * a^(r.val+1) := by
  rw [eval_eq_sum_range' (n:=2*k+1) ((degree S).trans_lt (by omega)),sum_range_succ']
  rw [Fin.sum_univ_eq_sum_range (fun r => (roots S).coeff (r+1) * a^(r+1))]
  simp only [pow_zero,mul_one,add_comm]

end
end EpsNets3D.Transversals.Hard.Curve
