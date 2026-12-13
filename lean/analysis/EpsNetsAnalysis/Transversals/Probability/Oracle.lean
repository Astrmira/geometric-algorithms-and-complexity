module

public import EpsNetsAnalysis.Transversals.Probability.Flip

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

def oracleError (i : I) (g : (I → Bool) → (Triple I → Bool) → Bool) :=
  (M.a.prior I).avg fun x => (M.given x).pr (fun y => g x y ≠ x i)

def risk (g : (Triple I → Bool) → (I → Bool)) :=
  (M.a.prior I).avg fun x => (M.given x).pr (fun y => g y ≠ x)

theorem oracle_lower (u : M.q ≤ 1/2) (i : I)
    (g : (I → Bool) → (Triple I → Bool) → Bool)
    (blind : ∀ x v, (∀ j, j ≠ i → x j = v j) → g x = g v) :
    (1-2*M.q)^(star i).card * (1-M.a.p) ≤ M.oracleError i g := by
  let f x := (M.absent i x).pr fun y => g x y ≠ x i
  have comp (x) : f x + f (flipOne i x) = 1 := by
    unfold f
    rw [M.absent_same i (flip_other i x),blind _ _ (flip_other i x),flip_self]
    unfold Law.pr
    rw [←Law.avg_add]
    refine Eq.trans ?_ (Law.avg_const (M.absent i x) 1)
    apply congrArg (M.absent i x).avg
    funext y
    cases a : g x y <;> cases x i <;> simp [a]
  have p : 0 ≤ (1-2*M.q)^(star i).card := pow_nonneg (by linarith) _
  apply le_trans (mul_le_mul_of_nonneg_left
    (M.a.pair_lower i f (fun _ => Law.pr_nonneg _ _) comp) p)
  rw [← Law.avg_mul]
  apply Law.avg_le
  intro x
  unfold f Law.pr Law.avg
  rw [mul_sum]
  apply sum_le_sum
  intro y _
  rw [← mul_assoc]
  exact mul_le_mul_of_nonneg_right (M.absent_mass u i x y)
    (by by_cases b : g x y ≠ x i <;> simp [b])

theorem risk_lower (u : M.q ≤ 1/2) (i : I) (g : (Triple I → Bool) → (I → Bool)) :
    (1-2*M.q)^((Fintype.card I-1).choose 2) * (1-M.a.p) ≤ M.risk g := by
  rw [← star_card i]
  apply le_trans (M.oracle_lower u i (fun _ y => g y i) (fun _ _ _ => rfl))
  apply Law.avg_le
  intro x
  apply Law.avg_le
  intro y
  by_cases a : g y = x
  · simp [a]
  by_cases c : g y i = x i <;> simp [a,c]

end Experiment

end
end EpsNets3D.Transversals.Prob
