module

public import EpsNetsAnalysis.Transversals.Slice.Roots

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


omit [Fintype I] [DecidableEq I] [Fintype J] in
theorem largest {S : Finset I} {V : Finset J} (p : S.Nonempty) (f : I → J)
    (h : ∀ i ∈ S,f i ∈ V) :
    ∃ j ∈ V, S.card ≤ V.card*(S.filter fun i => f i=j).card ∧
      (S.filter fun i => f i=j).Nonempty := by
  obtain ⟨i,a⟩ := p
  let G := fun j => (S.filter fun i => f i=j).card
  obtain ⟨j,u,q⟩ := exists_max_image V G ⟨_,h i a⟩
  have b : S.card ≤ V.card*G j := by
    calc
      _ = ∑ v ∈ V,G v := card_eq_sum_card_fiberwise (f:=f) h
      _ ≤ ∑ _ ∈ V,G j := sum_le_sum q
      _ = _ := by rw [sum_const,smul_eq_mul]
  refine ⟨j,u,b,card_pos.mp (Nat.pos_of_ne_zero fun v => ?_)⟩
  change G j = 0 at v
  rw [v,mul_zero] at b
  exact (card_pos.mpr (show S.Nonempty from ⟨i,a⟩)).not_ge b

omit [Fintype I] [DecidableEq I] in
theorem choose_side {S : Finset I} (p : S.Nonempty) (P : I → Prop) :
    ∃ e : Bool, S.card ≤ 2*(S.filter fun i => (P i ↔ e=true)).card ∧
      (S.filter fun i => (P i ↔ e=true)).Nonempty := by
  obtain ⟨e,_,v,q⟩ := largest (V:=univ) p (fun i => decide (P i)) (fun _ _ => mem_univ _)
  refine ⟨e,?_⟩
  have a : (S.filter fun i => decide (P i) = e) = S.filter fun i => (P i ↔ e=true) := by
    ext i; cases e <;> simp
  rw [a] at v q
  exact ⟨by simpa using v,q⟩

theorem same_trend (e : index (derivative P) l = index (derivative P) u) :
    MonotoneOn (fun x => eval x P) (Set.Icc l u) ∨
    AntitoneOn (fun x => eval x P) (Set.Icc l u) := by
  have q (x : ℝ) (hx : x ∈ interior (Set.Icc l u)) :
      0 < eval x (derivative P) ↔ 0 < eval l (derivative P) := by
    obtain ⟨a,b⟩ := Set.mem_Icc.mp (interior_subset hx)
    exact sign_same (le_antisymm ((index_mono _ b).trans_eq e.symm) (index_mono _ a))
  by_cases a : 0 < eval l (derivative P)
  · left
    apply monotoneOn_of_deriv_nonneg (convex_Icc ..) P.differentiable.continuous.continuousOn
      P.differentiable.differentiableOn
    intro x hx
    rw [P.deriv]
    exact ((q x hx).mpr a).le
  right
  apply antitoneOn_of_deriv_nonpos (convex_Icc ..) P.differentiable.continuous.continuousOn
    P.differentiable.differentiableOn
  intro x hx
  rw [P.deriv]
  exact le_of_not_gt (fun z => a ((q x hx).mp z))


end
end EpsNets3D.Transversals.Slice
