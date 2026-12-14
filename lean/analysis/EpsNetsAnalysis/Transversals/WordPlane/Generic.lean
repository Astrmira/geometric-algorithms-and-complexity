module

public import EpsNetsAnalysis.Transversals.DHJ.Block
public import Mathlib.Algebra.Polynomial.Roots

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


def motion (u v : I → ℝ) (t : ℝ) (i : I) := (1-t)*u i+t*v i

def Smooth (f : (I → ℝ) → ℝ) :=
  ∀ u v,∃ P : ℝ[X],∀ t,P.eval t=f (motion u v t)

variable {f g : (I → ℝ) → ℝ}

theorem Smooth.const (x : ℝ) : Smooth (fun _ : I → ℝ => x) :=
  fun _ _ => ⟨C x,fun _ => eval_C⟩

theorem Smooth.coord (i : I) : Smooth (fun u : I → ℝ => u i) := by
  intro u v
  exact ⟨(1-X)*C (u i)+X*C (v i),fun t => by simp [motion];ring⟩

theorem Smooth.add (a : Smooth f) (b : Smooth g) : Smooth (fun v => f v+g v) := by
  intro u v
  obtain ⟨P,p⟩ := a u v
  obtain ⟨Q,q⟩ := b u v
  exact ⟨P+Q,fun t => by rw [eval_add,p,q]⟩

theorem Smooth.mul (a : Smooth f) (b : Smooth g) : Smooth (fun v => f v*g v) := by
  intro u v
  obtain ⟨P,p⟩ := a u v
  obtain ⟨Q,q⟩ := b u v
  exact ⟨P*Q,fun t => by rw [eval_mul,p,q]⟩

theorem Smooth.sub (a : Smooth f) (b : Smooth g) : Smooth (fun v => f v-g v) := by
  intro u v
  obtain ⟨P,p⟩ := a u v
  obtain ⟨Q,q⟩ := b u v
  exact ⟨P-Q,fun t => by rw [eval_sub,p,q]⟩

theorem Smooth.sum (s : Finset J) (f : J → (I → ℝ) → ℝ) (p : ∀ j,Smooth (f j)) :
    Smooth (fun x => ∑ j ∈ s,f j x) := by
  induction s using Finset.induction_on with
  | empty => simpa using (Smooth.const (I:=I) 0)
  | insert i s m h => simpa only [sum_insert m] using (p i).add h

theorem Smooth.prod (s : Finset J) (f : J → (I → ℝ) → ℝ) (p : ∀ j,Smooth (f j)) :
    Smooth (fun x => ∏ j ∈ s,f j x) := by
  induction s using Finset.induction_on with
  | empty => simpa using (Smooth.const (I:=I) 1)
  | insert i s m h => simpa only [prod_insert m] using (p i).mul h

theorem avoid (a : Smooth f) (b : ∃ v,f v ≠ 0) (u : I → ℝ) :
    ∃ s : Finset ℝ,∀ t,t ∉ s → f (motion u (Classical.choose b) t) ≠ 0 := by
  let v := Classical.choose b
  obtain ⟨P,p⟩ := a u v
  have d : P ≠ 0 := by
    intro h
    have k := p 1
    simp [h,show motion u v 1=v by funext i;simp [motion]] at k
    exact (Classical.choose_spec b) k.symm
  refine ⟨P.roots.toFinset,fun t m g => m ?_⟩
  exact Multiset.mem_toFinset.mpr ((mem_roots d).mpr ((p t).trans g))

theorem combine (a : Smooth f) (b : Smooth g) (p : ∃ v,f v ≠ 0) (q : ∃ v,g v ≠ 0) :
    ∃ v,f v*g v ≠ 0 := by
  obtain ⟨u,l⟩ := p
  let v := Classical.choose q
  obtain ⟨s,t⟩ := avoid b q u
  obtain ⟨P,m⟩ := a u v
  have d : P ≠ 0 := by
    intro h
    have k := m 0
    simp [h,show motion u v 0=u by funext i;simp [motion]] at k
    exact l k.symm
  obtain ⟨r,e⟩ := Infinite.exists_notMem_finset (s ∪ P.roots.toFinset)
  refine ⟨motion u v r,mul_ne_zero (fun h => ?_) (t r (fun n => e (mem_union_left _ n)))⟩
  exact e (mem_union_right _ (Multiset.mem_toFinset.mpr ((mem_roots d).mpr ((m r).trans h))))

theorem generic (s : Finset J) (f : J → (I → ℝ) → ℝ)
    (p : ∀ j,Smooth (f j)) (q : ∀ j ∈ s,∃ v,f j v ≠ 0) :
    ∃ v,∀ j ∈ s,f j v ≠ 0 := by
  induction s using Finset.induction_on with
  | empty => exact ⟨0,by simp⟩
  | insert j s h a =>
    obtain ⟨u,t⟩ := a (fun i m => q i (mem_insert_of_mem m))
    obtain ⟨v,b⟩ := combine (p j) (Smooth.prod s f p) (q j (mem_insert_self _ _))
      ⟨u,prod_ne_zero_iff.mpr t⟩
    exact ⟨v,fun i m => by
      rcases mem_insert.mp m with rfl|m
      · exact (mul_ne_zero_iff.mp b).1
      exact prod_ne_zero_iff.mp (mul_ne_zero_iff.mp b).2 i m⟩

end
end EpsNets3D.Transversals.WordPlane
