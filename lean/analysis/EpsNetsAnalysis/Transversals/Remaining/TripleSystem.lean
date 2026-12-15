module

public import EpsNetsAnalysis.Transversals.Remaining.SparseSystem

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {X Y : Type} [Fintype X] [Fintype Y] {g : ℕ}
    {A : Tri X Y}

def Sites (A : Tri X Y) (r : Y) := univ.image (A r)

def Berge (A : Tri X Y) (l : ℕ) :=
  ∃ (r : Fin l → Y) (v : Fin l → X) (p : Equiv.Perm (Fin l)),
    Function.Injective r ∧ Function.Injective v ∧
    ∀ i, p i ≠ i ∧ Uses A (r i) (v i) ∧ Uses A (r (p i)) (v i)

structure Uniform (A : Tri X Y) (g : ℕ) : Prop where
  triple : ∀ r, (Sites A r).card = 3
  degree : ∀ x, (univ.filter fun r => x ∈ Sites A r).card = 3
  unique : Function.Injective (Sites A)
  girth : ∀ l, 2 ≤ l → l < g → ¬Berge A l

omit [Fintype X] [Fintype Y] in
theorem mem_site {x : X} {r : Y} : x ∈ Sites A r ↔ Uses A r x := by
  simp [Sites,Uses]

omit [Fintype X] [Fintype Y] in
theorem Rigid.berge (a : Rigid A g) {l : ℕ} (b : 2 ≤ l) (m : l < g) : ¬Berge A l := by
  rintro ⟨r,v,p,w,j,k⟩
  have e : (univ.image r).card = l := by
    rw [card_image_of_injective _ w,card_univ,Fintype.card_fin]
  have z := a _ (e.trans_lt m)
  have active (y) (h : y ∈ univ.image r) : Active A (univ.image r) y := by
    obtain ⟨i,_,rfl⟩ := mem_image.mp h
    let u := p.symm i
    have f : p u=i := p.apply_symm_apply _
    have n : u ≠ i := by have d := (k u).1;rw [f] at d;exact d.symm
    obtain ⟨q,t⟩ := (k i).2.1
    have s := (k u).2.2
    rw [f] at s
    obtain ⟨d,o⟩ := s
    have ne : q≠d := fun eq => j.ne n (o.symm.trans ((congrArg (A (r i)) eq.symm).trans t))
    refine ⟨q,d,ne,?_,?_⟩
    · rw [Shared,t]
      exact ⟨_,mem_image_of_mem _ (mem_univ _),w.ne (k i).1,(k i).2.2⟩
    rw [Shared,o]
    exact ⟨_,mem_image_of_mem _ (mem_univ _),w.ne n,(k u).2.1⟩
  rw [z active,card_empty] at e
  omega

theorem prove_uniform (q : 2 < g) (a : Rigid A g) (h : Regular A)
    (p : ∀ r, Function.Injective (A r)) : Uniform A g := by
  refine ⟨fun r => ?_,fun x => ?_,?_,fun _ b m => a.berge b m⟩
  · rw [Sites,card_image_of_injective _ (p _),card_univ,Fintype.card_fin]
  · have c := h (fun i => if i=x then 1 else 0)
    have v (r : Y) : ∑ j, (if A r j=x then 1 else 0 : ℕ) =
        if x ∈ Sites A r then 1 else 0 := by
      rw [← sum_image (f:=fun i => if i=x then 1 else 0) (p r).injOn]
      simp [Sites]
    simp_rw [v] at c
    simpa using c
  intro i j e
  exact a.simple q i j fun x => by rw [← mem_site,← mem_site,e]

end
end EpsNets3D.Transversals.LongGap
