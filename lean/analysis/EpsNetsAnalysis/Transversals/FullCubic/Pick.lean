module

public import EpsNetsAnalysis.Transversals.FullCubic.Differences

@[expose] public section

namespace EpsNets3D.Transversals.FullCubic
noncomputable section
open scoped Classical
open Finset

open TwoB
variable {p q : CubicPoly} {a b c d e : ℝ} {A : Finset CubicPoly} {Z : Finset ℝ}
  {f g : ℝ → CubicPoly} {r : CubicPoly → ℝ} {n : ℕ}


def Unique (A : Finset CubicPoly) (r : CubicPoly → ℝ) :=
  ∀ p ∈ A,∀ q ∈ A,r p=r q → p=q

structure Highest (A : Finset CubicPoly) (r : CubicPoly → ℝ) (f : ℝ → CubicPoly) : Prop where
  mem : ∀ x,f x ∈ A
  top : ∀ x,∀ p ∈ A,p.eval x ≤ (f x).eval x
  priority : ∀ x,∀ p ∈ A,p.eval x=(f x).eval x → r p ≤ r (f x)

theorem order (A : Finset CubicPoly) : ∃ r,Unique A r := by
  let e := Fintype.equivFin (↥A)
  let r (p : CubicPoly) : ℝ := if h : p ∈ A then (e ⟨p,h⟩).val else 0
  refine ⟨r,fun p a q b h => ?_⟩
  simp only [r,dite_eq_left a,dite_eq_left b] at h
  exact congrArg Subtype.val (e.injective (Fin.ext (Nat.cast_injective h)))

theorem highest (h : A.Nonempty) (r : CubicPoly → ℝ) : ∃ f,Highest A r f := by
  have g (x) : ∃ f ∈ A,(∀ p ∈ A,p.eval x ≤ f.eval x) ∧
      ∀ p ∈ A,p.eval x=f.eval x → r p ≤ r f := by
    obtain ⟨p,e,t⟩ := exists_max_image A (fun p => p.eval x) h
    let S := A.filter fun q => q.eval x=p.eval x
    obtain ⟨q,b,c⟩ := exists_max_image S r ⟨p,mem_filter.mpr ⟨e,rfl⟩⟩
    obtain ⟨a,w⟩ := mem_filter.mp b
    exact ⟨q,a,fun k l => (t k l).trans_eq w.symm,
      fun k l f => c k (mem_filter.mpr ⟨l,f.trans w⟩)⟩
  choose f a b c using g
  exact ⟨f,a,b,c⟩

theorem Highest.drop (h : Highest A r f) (d : Unique A r) (m : f a ≠ f b) :
    gap (f a) (f b) b < gap (f a) (f b) a := by
  have s := h.top a _ (h.mem b)
  have t := h.top b _ (h.mem a)
  unfold gap
  by_contra! g
  apply m
  exact d _ (h.mem a) _ (h.mem b)
    ((h.priority b _ (h.mem a) (by linarith)).antisymm
      (h.priority a _ (h.mem b) (by linarith)))

theorem Highest.three (h : Highest A r f) (d : Unique A r) (S : Finset ℝ) :
    DS.Three f S := by
  intro i _ j _ l _ s _ t _ a b c e n u v w
  have step (x y : ℝ) (p : f x=f i) (q : f y=f j) : gap (f i) (f j) y < gap (f i) (f j) x := by
    have g := h.drop d (show f x ≠ f y by rwa [p,q])
    rwa [p,q] at g
  exact no_alternation a b c e (step i j rfl rfl) (step l j u.symm rfl)
    (step l s u.symm v.symm) (step t s (u.trans w).symm v.symm)

end
end EpsNets3D.Transversals.FullCubic
