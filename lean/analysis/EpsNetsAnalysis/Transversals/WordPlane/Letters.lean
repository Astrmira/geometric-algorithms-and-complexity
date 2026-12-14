module

public import EpsNetsAnalysis.Transversals.WordPlane.Choose
public import EpsNetsAnalysis.Transversals.WordPlane.Rigid

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


theorem letters (A : Type) [Fintype A] : ∃ u : A → ℝ,Rigid u := by
  obtain ⟨u,h⟩ := faithful (fun e : A × A × A × A × A × A =>
    chord e.1 e.2.1 e.2.2.1 e.2.2.2.1 e.2.2.2.2.1 e.2.2.2.2.2)
      (fun _ => smooth_chord _ _ _ _ _ _)
  refine ⟨u,?_,fun a b c p q r s t e => match_order s t (h (a,b,c,p,q,r) e)⟩
  intro a b t
  by_contra v
  have z := h (a,b,a,a,b,b) (by simp [chord,t]) (fun i => if i=a then 1 else 0)
  simp [chord,Ne.symm v] at z

def pattern (p q : I → A) (i : I) : Option A := if p i=q i then some (p i) else none

theorem active_pattern {p q : I → A} (e : p ≠ q) : Active (pattern p q) := by
  obtain ⟨i,t⟩ := Function.ne_iff.mp e
  exact ⟨i,by simp [pattern,t]⟩

theorem direct {x y z u v w : ℝ} (d : x ≠ y) (f : x ≠ z) (a : y ≠ z)
    (h : (x-y)*(u-w)=(x-z)*(u-v)) :
    (u=v ∧ u=w) ∨ Apart u v w := by
  by_cases b : u=v
  · rw [←b,sub_self,mul_zero] at h
    exact .inl ⟨b,sub_eq_zero.mp ((mul_eq_zero.mp h).resolve_left (sub_ne_zero.mpr d))⟩
  right
  have l := mul_ne_zero (sub_ne_zero.mpr f) (sub_ne_zero.mpr b)
  refine ⟨b,fun e => l ?_,fun e => ?_⟩
  · rw [←h,e,sub_self,mul_zero]
  apply sub_ne_zero.mpr a
  apply (mul_eq_zero.mp (show (y-z)*(u-v)=0 by rw [←e] at h;linarith)).resolve_right
  exact sub_ne_zero.mpr b

variable {u : A → ℝ} {X : (I → A) → ℝ} {p q r : I → A}

theorem sync (b : Rigid u) (h : Function.Injective X) (t : Apart p q r)
    (g : ∀ i,turn X (fun w => u (w i)) p q r=0) (i : I) :
    (p i=q i ∧ p i=r i) ∨ Apart (p i) (q i) (r i) := by
  have l := direct (h.ne t.1) (h.ne t.2.1) (h.ne t.2.2) (sub_eq_zero.mp (g i))
  rcases l with ⟨x,y⟩|⟨x,y,z⟩
  · exact .inl ⟨b.inj x,b.inj y⟩
  exact .inr ⟨fun e => x (congrArg _ e),fun e => y (congrArg _ e),fun e => z (congrArg _ e)⟩

theorem together (b : Rigid u) (h : Function.Injective X) (t : Apart p q r)
    (g : ∀ i,turn X (fun w => u (w i)) p q r=0)
    {i : I} (m : p i ≠ q i) :
    fill (p i) (pattern p q)=p ∧ fill (q i) (pattern p q)=q ∧ fill (r i) (pattern p q)=r := by
  have v := (sync b h t g i).resolve_left (fun a => m a.1)
  have s (j : I) : fill (p i) (pattern p q) j=p j ∧
      fill (q i) (pattern p q) j=q j ∧ fill (r i) (pattern p q) j=r j := by
    rcases sync b h t g j with ⟨a,c⟩|w
    · simp only [fill,pattern,ite_eq_left a,Option.getD_some];exact ⟨trivial,a,c⟩
    have d : chord (p i) (q i) (r i) (p j) (q j) (r j) u=0 := by
      apply (mul_eq_zero.mp (show (X p-X q)*chord (p i) (q i) (r i) (p j) (q j) (r j) u=0
        from ?_)).resolve_left (sub_ne_zero.mpr (h.ne t.1))
      have c := g i
      have a := g j
      unfold chord
      unfold turn at c a
      linarith only [congrArg (fun z => z*(u (p j)-u (q j))) c,
        congrArg (fun z => z*(u (p i)-u (q i))) a]
    have f := b.ratios _ _ _ _ _ _ v w d
    simpa only [fill,pattern,ite_eq_right w.1,Option.getD_none] using f
  exact ⟨funext fun j => (s j).1,funext fun j => (s j).2.1,funext fun j => (s j).2.2⟩

end
end EpsNets3D.Transversals.WordPlane
