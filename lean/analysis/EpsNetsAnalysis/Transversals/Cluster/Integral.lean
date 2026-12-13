module

public import EpsNetsAnalysis.Transversals.Cluster.Pairs

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

variable [NeZero m]

theorem Spec.choices (h : Spec R) :
    Cover R {.inl (0,0),.inl (1,0),.inl (4,0)} := by
  rintro (i|d)
  · exact ⟨.inl (0,0),by simp,h.group _ _⟩
  rcases triple (idx d) with a|a|a
  · exact ⟨.inl (0,0),by simp,(h.test _ _).mpr fun g => a (member _ _ g)⟩
  · exact ⟨.inl (1,0),by simp,(h.test _ _).mpr fun g => a (member _ _ g)⟩
  exact ⟨.inl (4,0),by simp,(h.test _ _).mpr fun g => a (member _ _ g)⟩

theorem Spec.avoid (h : Spec R) (i j : Node m) : ∃ k, ¬R i k ∧ ¬R j k := by
  rcases i with i|i <;> rcases j with j|j
  · obtain ⟨d,a,b⟩ := joint i j
    exact ⟨.inr d,fun g => (h.test _ _).mp g a,fun g => (h.test _ _).mp g b⟩
  · obtain ⟨d,a,b⟩ := mixed i j
    exact ⟨.inr d,fun g => (h.test _ _).mp g a,fun g => b (h.opposite _ _ g)⟩
  · obtain ⟨d,a,b⟩ := mixed j i
    exact ⟨.inr d,fun g => b (h.opposite _ _ g),fun g => (h.test _ _).mp g a⟩
  exact ⟨.inl (0,0),h.backwards _ _,h.backwards _ _⟩

theorem Spec.integral (h : Spec R) : opt R = 3 := by
  refine le_antisymm (h.choices.opt_le.trans ?_) ?_
  · simp
  obtain ⟨S,t,g⟩ := h.choices.solvable.attains
  obtain ⟨i,u,_⟩ := t (.inl (0,0))
  obtain ⟨d,z,_⟩ := h.avoid i i
  obtain ⟨j,v,e⟩ := t d
  obtain ⟨a,b,c⟩ := h.avoid i j
  obtain ⟨k,w,f⟩ := t a
  have l : i ≠ j := by rintro rfl;exact z e
  have r : i ≠ k := by rintro rfl;exact b f
  have q : j ≠ k := by rintro rfl;exact c f
  have a : ({i,j,k}:Finset _ ) ⊆ S := by simp [insert_subset_iff,u,v,w]
  have p := card_le_card a
  simpa [l,r,q,g] using p

omit [NeZero m] in
theorem count (m : ℕ) : Fintype.card (Node m) = 82*m+1 := by
  simp [Node,Particle,Disk,Label,Arc]
  omega

theorem Spec.injective {f : Node m → Space 3} (e : Spec (Eucl f)) :
    Function.Injective f := by
  rintro (i|i) (j|j) h
  · apply congrArg Sum.inl
    apply distinct_particle
    intro D
    apply not_iff_not.mp
    rw [←e.test,←e.test,Eucl,Eucl,h]
  · have a := e.group i i
    rw [Eucl] at a
    nth_rw 1 [h] at a
    exact (e.backwards _ _ a).elim
  · have a := e.group j j
    rw [Eucl] at a
    nth_rw 1 [←h] at a
    exact (e.backwards _ _ a).elim
  apply congrArg Sum.inr
  apply distinct_disk
  intro p
  apply not_iff_not.mp
  rw [←e.test,←e.test,Eucl,Eucl,h]

end
end EpsNets3D.Transversals.Cluster
