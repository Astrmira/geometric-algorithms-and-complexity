module

public import EpsNetsAnalysis.Transversals.Dual.Runs

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {S T A B U : Finset ℝ} {f g : ℝ → V} {x y z : ℝ}

def Protect (S X : Finset ℝ) (f g : ℝ → V) :=
  ∀ x ∈ X, ∀ y ∈ S, ∀ z ∈ X, x < y → y < z → g x = g z →
    f x ≠ f y → f z ≠ f y → y ∈ X ∧ g y = g x

variable {X : Finset ℝ}

theorem Protect.isolated (h : Protect S X f g)
    (inj : Set.InjOn (fun x => (f x,g x)) ↑X) (a : x ∈ X \ Ends X g)
    (b : y ∈ S) (e : f y = f x) :
    ∃ u ∈ X, ∃ v ∈ X, u < x ∧ x < v ∧ f u ≠ f x ∧ f v ≠ f x ∧
      (u < y → y < v → y = x) := by
  obtain ⟨p,q⟩ := mem_sdiff.mp a
  obtain ⟨u,r,t,l⟩ := earlier p (fun m => q (mem_union_left _ m))
  obtain ⟨v,s,w,k⟩ := later p (fun m => q (mem_union_right _ m))
  have j : f u ≠ f x := fun d => l.ne (inj r p (Prod.ext d t))
  have i : f v ≠ f x := fun d => k.ne' (inj s p (Prod.ext d w))
  refine ⟨u,r,v,s,l,k,j,i,fun c d => ?_⟩
  obtain ⟨m,n⟩ := h u r y b v s c d (t.trans w.symm) (by rwa [e]) (by rwa [e])
  exact inj m p (Prod.ext e (n.trans t))

theorem Protect.save (h : Protect S X f g) (s : X ⊆ S)
    (inj : Set.InjOn (fun x => (f x,g x)) ↑X) :
    X.card + runs f (S \ X) ≤ runs f S + 2*(X.image g).card := by
  obtain ⟨T,p,c⟩ := optimal f (S \ X)
  let Z := X \ Ends X g
  have u : Z ⊆ X := sdiff_subset
  have t : T ⊆ S := p.1.trans sdiff_subset
  have k : Diverse f S (Z ∪ T) := by
    have l : Z ∪ T ⊆ S := union_subset (u.trans s) t
    apply Diverse.eq_or l
    intro x a y b v e
    by_cases x0 : x ∈ Z
    · obtain ⟨i0,_,j,w,o0,o,_,m,r⟩ := h.isolated inj x0 (l b) e.symm
      have i : j ≤ y := le_of_not_gt fun d => v.ne' (r (by linarith) d)
      exact ⟨j,s w,o,i.lt_of_ne (by rintro rfl;exact m e.symm),by rwa [←e]⟩
    by_cases y0 : y ∈ Z
    · obtain ⟨j,w,i0,_,o,o0,m,_,r⟩ := h.isolated inj y0 (l a) e
      have i : x ≤ j := le_of_not_gt fun d => v.ne (r d (by linarith))
      exact ⟨j,s w,i.lt_of_ne (by rintro rfl;contradiction),o,m⟩
    obtain ⟨z,r,j⟩ := p.middle ((mem_union.mp a).resolve_left x0)
      ((mem_union.mp b).resolve_left y0) v e
    exact ⟨z,(mem_sdiff.mp r).1,j⟩
  have d : Disjoint Z T := disjoint_left.mpr fun _ a b => (mem_sdiff.mp (p.1 b)).2 (u a)
  have z := k.le
  rw [card_union_of_disjoint d,c] at z
  have r := (card_union_le (first X g) (last X g)).trans (Nat.add_le_add
    (card_first X g) (card_last X g))
  change (Ends X g).card ≤ _ at r
  have y : X.card ≤ Z.card+(Ends X g).card :=
    (card_le_card (show X ⊆ Z ∪ Ends X g by unfold Z; simp)).trans (card_union_le _ _)
  omega

end
end EpsNets3D.Transversals.Dual
