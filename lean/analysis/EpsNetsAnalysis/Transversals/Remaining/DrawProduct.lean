module

public import EpsNetsAnalysis.Transversals.Remaining.HullCloud

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

def iid (p : Law I) (A : Type) [Fintype A] [DecidableEq A] : Law (A → I) := product (fun _ => p)

variable [DecidableEq A] [DecidableEq B]

theorem permute_avg (p : Law I) (e : A ≃ B) (f : (A → I) → ℝ) :
    (iid p B).avg (fun x => f (x ∘ e)) = (iid p A).avg f := by
  apply Fintype.sum_equiv (e.symm.arrowCongr (Equiv.refl I))
  intro x
  have z : e.symm.arrowCongr (Equiv.refl I) x = x ∘ e := rfl
  rw [z]
  change (∏ i, p.mass (x i))*_ = (∏ i, p.mass (x (e i)))*_
  rw [← e.prod_comp (fun i => p.mass (x i))]

theorem prod_avg (p : Law I) (f : (A ⊕ B → I) → ℝ) :
    (iid p (A ⊕ B)).avg f = (iid p A).avg (fun x =>
      (iid p B).avg (fun y => f (Sum.elim x y))) := by
  unfold Law.avg
  let e := Equiv.sumArrowEquivProdArrow A B I
  rw [← e.symm.sum_comp,Fintype.sum_prod_type]
  refine sum_congr rfl fun x _ => ?_
  rw [mul_sum]
  refine sum_congr rfl fun y _ => ?_
  change (∏ i, p.mass (Sum.elim x y i)) * f (Sum.elim x y) =
    (∏ i, p.mass (x i)) * ((∏ i, p.mass (y i)) * f (Sum.elim x y))
  rw [Fintype.prod_sum_type,mul_assoc]
  rfl

def splitMap (T : Finset A) : (↥T ⊕ ↥(Tᶜ : Finset A)) ≃ A where
  toFun := Sum.elim Subtype.val Subtype.val
  invFun a := if h : a ∈ T then .inl ⟨a,h⟩ else .inr ⟨a,mem_compl.mpr h⟩
  left_inv := by
    rintro (a|a)
    · simp [a.property]
    · simp [mem_compl.mp a.property]
  right_inv := by intro a;dsimp;split <;> rfl

theorem split_avg (p : Law I) (T : Finset A)
    (f : (T → I) → ((Tᶜ : Finset A) → I) → ℝ) :
    (iid p A).avg (fun x => f (fun i => x i.val) (fun j => x j.val)) =
      (iid p T).avg (fun x => (iid p (Tᶜ : Finset A)).avg (f x)) := by
  let F := fun x : ↥T ⊕ ↥(Tᶜ : Finset A) → I => f (x ∘ Sum.inl) (x ∘ Sum.inr)
  exact (permute_avg p (splitMap T) F).trans (prod_avg p F)

theorem iid_avg (p : Law I) (a : A) (f : I → ℝ) :
    (iid p A).avg (fun x => f (x a)) = p.avg f := by
  simpa [iid] using product_part (fun _ : A => p) {a} (fun _ i => f i)

end
end EpsNets3D.Transversals.Records
