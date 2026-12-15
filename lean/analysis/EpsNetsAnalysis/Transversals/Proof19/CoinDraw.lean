module

public import EpsNetsAnalysis.Transversals.Proof19.CapLimit

@[expose] public section
namespace EpsNets3D.Transversals.Hard.ProductLaw
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] {S T : Finset I}
  {R : I → J → Prop} {k : ℕ} {p : ℝ} {f g : Act I}

def coin (p : ℝ) : Exp I :=
  evals univ (fun T => p^T.card * (1-p)^Tᶜ.card)

theorem on_monomial (p : ℝ) (S : Finset I) : coin p (X S) = p^S.card := by
  let w : I → ℝ := fun i => if i ∈ S then 0 else 1-p
  have a : (∏ i, (p + w i)) = p^S.card := by
    rw [← prod_sdiff (subset_univ S)]
    have b : (∏ i ∈ univ \ S, (p + w i)) = 1 := prod_eq_one fun i u => by
      simp [w,(mem_sdiff.mp u).2]
    rw [b,one_mul,←prod_const]
    exact prod_congr rfl fun i u => by simp [w,u]
  rw [coin,evals_apply,←a,Fintype.prod_add (fun _ => p) w]
  apply sum_congr rfl
  intro T _
  rw [prod_const]
  by_cases v : S ⊆ T
  · have b : (∏ i ∈ Tᶜ, w i) = (1-p)^Tᶜ.card := by
      rw [←prod_const]
      exact prod_congr rfl (fun i u => by simp [w,show i ∉ S from fun z => mem_compl.mp u (v z)])
    rw [b,X,ite_eq_left v,mul_one]
  obtain ⟨i,b,c⟩ := not_subset.mp v
  rw [prod_eq_zero (mem_compl.mpr c) (by simp [w,b]),X,ite_eq_right v,mul_zero,mul_zero]

theorem as_state (a : 0 ≤ p) (b : p ≤ 1) (t : ℕ) : State (coin p (I:=I)) t := by
  constructor
  · rw [←X_empty,on_monomial,card_empty,pow_zero]
  intro f _
  rw [coin,evals_apply]
  apply sum_nonneg
  intro T _
  rw [Pi.pow_apply]
  have : 0 ≤ 1-p := sub_nonneg.mpr b
  positivity

theorem price (I : Type) [Fintype I] (p : ℝ) :
    (coin p : Exp I) cost = Fintype.card I * p := by
  rw [cost_sum,map_sum]
  simp [bit,on_monomial]

end
end EpsNets3D.Transversals.Hard.ProductLaw
