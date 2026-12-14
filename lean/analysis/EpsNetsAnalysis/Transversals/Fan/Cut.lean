module

public import EpsNetsAnalysis.Transversals.Fan.Order

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}


abbrev Key := ℕ × ℕ

def side (U : Finset I) (V : I → ℝ) (B H : ℕ) (c : Key) :=
  U.filter fun x => c.1 ≤ H ∧ level U V B c.1 x=c.2

def earlier (U : Finset I) (V : I → ℝ) (B H : ℕ) (c : Key) :=
  U.filter fun x => c.1 ≤ H ∧ c.2 < level U V B c.1 x+B ∧
    (level U V B c.1 x < c.2 ∨ (c.1=0 ∧ level U V B c.1 x=c.2))

theorem cut (u : U.card ≤ B^H) (b : 0 < B) (m : x ∈ U) (n : y ∈ U) (w : V x ≤ V y) :
    ∃ k ≤ H,level U V B k x < level U V B k y+B ∧
      (k=0 ∨ level U V B k y < level U V B k x) := by
  have h : level U V B H x=level U V B H y :=
    (Nat.div_eq_of_lt ((fewer m V).trans_le u)).trans (Nat.div_eq_of_lt ((fewer n V).trans_le u)).symm
  have a : ∃ k,level U V B k x=level U V B k y := ⟨_,h⟩
  have t := Nat.find_min' a h
  have r := Nat.find_spec a
  cases q : Nat.find a with
  | zero =>
    rw [q] at r
    exact ⟨0,Nat.zero_le _,by omega,.inl rfl⟩
  | succ k =>
    rw [q] at r
    exact ⟨k,by omega,siblings r b,
      .inr ((mono w U B k).lt_of_ne fun e => Nat.find_min a (by omega : k < Nat.find a) e.symm)⟩

structure Split (U A : Finset I) (V : I → ℝ) (B H : ℕ) (c : Key) (x y : I) : Prop where
  low : x ∈ A
  high : y ∈ A
  covers : ∀ p ∈ A,p ∈ earlier U V B H c ∨ p ∈ side U V B H c
  before : ∀ p ∈ earlier U V B H c,V x ≤ V p
  bounds : ∀ p ∈ side U V B H c,V p ≤ V y
  last : x ∈ side U V B H c

theorem split (m : U.card ≤ B^H) (b : 0 < B) (s : A ⊆ U) (h : A.Nonempty)
    (V : I → ℝ) : ∃ c x y,Split U A V B H c x y := by
  obtain ⟨x,p,t⟩ := exists_min_image A V h
  obtain ⟨y,q,d⟩ := exists_max_image A V h
  obtain ⟨k,l,r,e⟩ := cut m b (s p) (s q) (t y q)
  refine ⟨(k,level U V B k x),x,y,p,q,?_,?_,?_,mem_filter.mpr ⟨s p,l,rfl⟩⟩
  · intro i v
    rcases (mono (t _ v) U B k).lt_or_eq with a|a
    · exact .inl (mem_filter.mpr ⟨s v,l,r.trans_le (Nat.add_le_add_right (mono (d _ v) U B k) _),.inl a⟩)
    exact .inr (mem_filter.mpr ⟨s v,l,a⟩)
  · intro i v
    obtain ⟨u,_,_,f⟩ := mem_filter.mp v
    rcases f with f|⟨g,f⟩
    · exact (out f).le
    change k=0 at g
    subst k
    exact equal f.symm (s p)
  intro i v
  obtain ⟨u,_,f⟩ := mem_filter.mp v
  change level U V B k i=level U V B k x at f
  rcases e with e|e
  · subst k
    exact (equal f u).trans (d x p)
  exact (out (e.trans_eq f.symm)).le

end
end EpsNets3D.Transversals.Fan
