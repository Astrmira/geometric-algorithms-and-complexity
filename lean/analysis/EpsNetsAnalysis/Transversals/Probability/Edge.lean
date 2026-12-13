module

public import EpsNetsAnalysis.Transversals.Probability.Cross

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


namespace Bias

variable {I : Type} (a : Bias)

def signal (S : Finset I) (x : I → Bool) := ∏ i ∈ S, a.eta (x i)
def density (S : Finset I) (x : I → Bool) := 1 + a.signal S x

theorem density_eq {S : Finset I} (h : S.card = 3) (x : I → Bool) :
    a.density S x = 1 + a.beta * ∏ i ∈ S, a.t (x i) := by
  unfold density signal beta
  simp_rw [eta_eq]
  rw [prod_mul_distrib,prod_const,h]

theorem bounds (S : Finset I) (x : I → Bool) :
    0 ≤ a.density S x ∧ a.density S x ≤ 2 := by
  have h : |a.signal S x| ≤ 1 := by
    rw [signal,Finset.abs_prod]
    exact prod_le_one₀ (fun _ _ => abs_nonneg _) (fun _ _ => a.eta_bound _)
  obtain ⟨l,r⟩ := abs_le.mp h
  unfold density
  constructor <;> linarith

variable [Fintype I] [DecidableEq I]

def prior (a : Bias) (I : Type) [Fintype I] [DecidableEq I] :=
  product fun _ : I => a.law

theorem signal_zero {S : Finset I} (h : S.Nonempty) : (a.prior I).avg (a.signal S) = 0 := by
  obtain ⟨i,hi⟩ := h
  unfold prior signal
  rw [product_part (fun _ : I => a.law) S (fun _ => a.eta)]
  exact prod_eq_zero hi a.eta_zero

def edge (S : Finset I) (h : S.card = 3) : Law (I → Bool) where
  mass x := (a.prior I).mass x * a.density S x
  nonneg x := mul_nonneg ((a.prior I).nonneg x) (a.bounds S x).1
  total := by
    change (a.prior I).avg (fun x => 1 + a.signal S x) = 1
    rw [Law.avg_add,Law.avg_const,a.signal_zero (card_pos.mp (show 0 < S.card by omega)),add_zero]

theorem edge_avg {S : Finset I} (h : S.card = 3) (f : (I → Bool) → ℝ) :
    (a.edge S h).avg f =
      (a.prior I).avg f + (a.prior I).avg (fun x => a.signal S x * f x) := by
  simp only [edge,density,Law.avg,add_mul,one_mul,mul_add,sum_add_distrib,mul_assoc]

/-- 任意一元、二元柱事件，对应的期望与乘积律完全相同。 -/
theorem edge_parts {S : Finset I} (h : S.card = 3)
    {T : Finset I} (c : T.card ≤ 2) (f : I → Bool → ℝ) :
    (a.edge S h).avg (fun x => ∏ i ∈ T, f i (x i)) =
      (a.prior I).avg (fun x => ∏ i ∈ T, f i (x i)) := by
  have n : ¬S ⊆ T := fun v => by have := card_le_card v;omega
  obtain ⟨i,hi,ni⟩ := not_subset.mp n
  rw [edge_avg]
  exact add_eq_left.mpr (cross_zero (fun _ => a.law) S T (fun _ => a.eta) f ⟨i,hi,ni,a.eta_zero⟩)

theorem edge_third {S : Finset I} (h : S.card = 3) :
    (a.edge S h).avg (fun x => ∏ i ∈ S, (sign (x i)-a.theta)) = 8*(1-a.p)^3 := by
  let f := fun _ : I => fun y => sign y - a.theta
  have cross := cross_same (fun _ => a.law) S (fun _ => a.eta) f
  have one := product_part (fun _ => a.law) S f
  unfold f at *
  simp only [a.joint_sign,a.sign_zero,prod_const,h,zero_pow (by decide : 3 ≠ 0)] at cross one
  rw [edge_avg]
  unfold prior signal
  rw [one,cross]
  ring

end Bias

end
end EpsNets3D.Transversals.Prob
