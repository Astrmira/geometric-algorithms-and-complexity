module

public import EpsNetsAnalysis.Transversals.Thin.Mean

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

theorem picked (e : E ⊆ I) (p s : ℝ) :
    avg I p (fun S => exp (s*(E ∩ S).card)) =
      (p*exp s+(1-p))^E.card := by
  let f (i : V) := if i ∈ E then exp s else 1
  have w (S : Finset V) : ∏ i ∈ S, f i = exp (s*(E ∩ S).card) := by
    unfold f
    rw [←prod_filter,prod_const,←exp_nat_mul,mul_comm]
    have t : S.filter (· ∈ E) = E ∩ S := by ext; simp [and_comm]
    rw [t]
  have t := fprod I p f (fun _ => 1)
  simp only [w,prod_const_one,mul_one] at t
  apply t.trans
  rw [←prod_const]
  symm
  apply prod_subset_one_on_sdiff e
  · intro i u; simp [f,(mem_sdiff.mp u).2]
  intro i u
  simp [f,u]

theorem exact_pick (b : B ⊆ E) (e : E ⊆ I) (p : ℝ) :
    event I p (fun S => E ∩ S = B) = p^B.card * (1-p)^(E \ B).card := by
  let f (i : V) : ℝ := if i ∈ E \ B then 0 else 1
  let g (i : V) : ℝ := if i ∈ B then 0 else 1
  have w (S : Finset V) (_u : S ⊆ I) :
      (if E ∩ S = B then (1:ℝ) else 0) = (∏ i ∈ S, f i) * ∏ i ∈ I \ S, g i := by
    split
    next r =>
      have t : ∏ i ∈ S, f i = 1 := by
        apply prod_eq_one
        intro i a
        have n : i ∉ E \ B := fun y => (mem_sdiff.mp y).2
          (r ▸ mem_inter.mpr ⟨(mem_sdiff.mp y).1,a⟩)
        exact ite_eq_right n
      rw [t,one_mul]
      symm
      apply prod_eq_one
      intro i a
      have n : i ∉ B := fun y => (mem_sdiff.mp a).2 (mem_inter.mp (r.symm ▸ y)).2
      simp [g,n]
    next r =>
      by_cases v : B ⊆ S
      · obtain ⟨i,s,t⟩ := not_subset.mp (show ¬ E ∩ S ⊆ B from
          fun k => r (Subset.antisymm k (subset_inter b v)))
        have j := mem_sdiff.mpr ⟨(mem_inter.mp s).1,t⟩
        rw [prod_eq_zero (mem_inter.mp s).2 (by exact ite_eq_left j : f i = 0),zero_mul]
      obtain ⟨i,s,t⟩ := not_subset.mp v
      rw [prod_eq_zero (mem_sdiff.mpr ⟨e (b s),t⟩) (by simp [g,s] : g i = 0),mul_zero]
  apply Eq.trans (b:=avg I p (fun S => (∏ i ∈ S, f i) * ∏ i ∈ I \ S, g i))
  · unfold event avg
    refine sum_congr rfl fun S h => ?_
    dsimp only
    rw [←w S (mem_powerset.mp h)]
    by_cases r : E ∩ S = B <;> simp only [r,ite_true,ite_false]
  rw [fprod]
  have a : (∏ i ∈ E, (p*f i+(1-p)*g i)) = ∏ i ∈ I, (p*f i+(1-p)*g i) := by
    apply prod_subset e
    intro i h t
    have r : i ∉ B := fun u => t (b u)
    simp [f,g,t,r]
  rw [←a,←prod_sdiff b,mul_comm]
  congr 1
  · rw [←prod_const]
    apply prod_congr rfl
    intro i u
    simp [f,g,u]
  rw [←prod_const]
  apply prod_congr rfl
  intro i u
  simp [f,g,(mem_sdiff.mp u).1,(mem_sdiff.mp u).2]

end
end EpsNets3D.Transversals.Thin
