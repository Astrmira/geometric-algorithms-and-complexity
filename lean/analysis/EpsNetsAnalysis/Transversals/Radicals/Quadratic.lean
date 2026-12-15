module

public import Mathlib.Algebra.AlgebraicCard
public import Mathlib.Analysis.Real.Cardinality
public import Mathlib.Algebra.Polynomial.Roots
public import Mathlib.Algebra.Field.Subfield.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Radicals
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {K L : Subfield ℝ} {x y c r : ℝ}


theorem cancel (j : r ∉ K) (a : x ∈ K) (b : x*r ∈ K) : x=0 := by
  by_contra h
  apply j
  simpa [h] using K.div_mem b a

theorem linear (j : r ∉ K) (a : x ∈ K) (b : y ∈ K) (p : x+y*r=0) :
    x=0 ∧ y=0 := by
  have m : y=0 := cancel j b (by rw [show y*r= -x by linarith];exact K.neg_mem a)
  exact ⟨by simpa [m] using p,m⟩

theorem denominator (j : r ∉ K) (a : x ∈ K) (b : y ∈ K) (v : x+y*r ≠ 0) :
    x^2-y^2*r^2 ≠ 0 := by
  intro h
  have t : x+(-y)*r=0 :=
    (mul_eq_zero.mp (show (x+y*r)*(x+(-y)*r)=0 by linarith only [h])).resolve_left v
  obtain ⟨u,w⟩ := linear j a (K.neg_mem b) t
  exact v (by simp [u,neg_eq_zero.mp w])

def quad (K : Subfield ℝ) (r : ℝ) (h : r^2 ∈ K) (j : r ∉ K) : Subfield ℝ where
  carrier := {x | ∃ u ∈ K,∃ v ∈ K,x=u+v*r}
  zero_mem' := ⟨0,K.zero_mem,0,K.zero_mem,by ring⟩
  one_mem' := ⟨1,K.one_mem,0,K.zero_mem,by ring⟩
  add_mem' := by
    rintro _ _ ⟨u,p,v,q,rfl⟩ ⟨s,a,t,b,rfl⟩
    exact ⟨u+s,K.add_mem p a,v+t,K.add_mem q b,by ring⟩
  neg_mem' := by
    rintro _ ⟨u,p,v,q,rfl⟩
    exact ⟨-u,K.neg_mem p,-v,K.neg_mem q,by ring⟩
  mul_mem' := by
    rintro _ _ ⟨u,p,v,q,rfl⟩ ⟨s,a,t,b,rfl⟩
    exact ⟨u*s+v*t*r^2,K.add_mem (K.mul_mem p a) (K.mul_mem (K.mul_mem q b) h),
      u*t+v*s,K.add_mem (K.mul_mem p b) (K.mul_mem q a),by ring⟩
  inv_mem' := by
    rintro _ ⟨u,p,v,q,rfl⟩
    by_cases w : u+v*r=0
    · exact ⟨0,K.zero_mem,0,K.zero_mem,by simp [w]⟩
    let d := u^2-v^2*r^2
    have l : d ∈ K := K.sub_mem (K.pow_mem p _) (K.mul_mem (K.pow_mem q _) h)
    have m : d ≠ 0 := denominator j p q w
    refine ⟨u/d,K.div_mem p l,-v/d,K.div_mem (K.neg_mem q) l,?_⟩
    field_simp
    unfold d
    ring

theorem pair (h : r^2 ∈ K) (j : r ∉ K) :
    K ≤ quad K r h j ∧ r ∈ quad K r h j :=
  ⟨fun x t => ⟨x,t,0,K.zero_mem,by ring⟩,0,K.zero_mem,1,K.one_mem,by ring⟩

theorem square (h : r^2 ∈ K) (j : r ∉ K)
    (p : x ∈ quad K r h j) (e : x^2 ∈ K) : x ∈ K ∨ r*x ∈ K := by
  obtain ⟨u,a,v,b,rfl⟩ := p
  have m : (2*u*v)*r ∈ K := by
    rw [show (2*u*v)*r=(u+v*r)^2-u^2-v^2*r^2 by ring]
    exact K.sub_mem (K.sub_mem e (K.pow_mem a _)) (K.mul_mem (K.pow_mem b _) h)
  have z := cancel j (K.mul_mem (K.mul_mem (show (2:ℝ) ∈ K by simp) a) b) m
  rcases mul_eq_zero.mp z with d|t
  · have f := (mul_eq_zero.mp d).resolve_left (by norm_num)
    exact .inr (by rw [f,show r*(0+v*r)=v*r^2 by ring];exact K.mul_mem b h)
  exact .inl (by simpa [t] using a)

end
end EpsNets3D.Transversals.Radicals
