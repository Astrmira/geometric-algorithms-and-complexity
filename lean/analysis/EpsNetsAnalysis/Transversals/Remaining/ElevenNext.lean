module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenCycle

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}
variable {a b : I} {s : ℝ} {r : ℕ → I} {m i j k : ℕ}

def Near (m i j : ℕ) : Prop :=
  j = i+1 ∨ i = j+1 ∨ (i = 0 ∧ j+1 = m) ∨ (j = 0 ∧ i+1 = m)

theorem Wheel.extend (w : Wheel v a b s r m) (g : Hull v) (hi : i < m)
    (h : x ∈ links v {a,b,r i}) : ∃ j < m, x = r j ∧ Near m i j ∧
      Face v {a,b,r i,r j} := by
  obtain ⟨n,e⟩ := mem_links.mp h
  have q : ({a,b,r i} : Finset I).card = 3 := by
    have t := rim_out (w.inside i hi)
    simp [w.ab,t.1.symm,t.2.symm]
  have f : x ∈ rim v a b := by
    refine mem_links.mpr ⟨?_,e.sub g ?_ (insert_subset_insert _ (by simp))⟩
    · simp only [mem_insert,mem_singleton] at n ⊢;tauto
    rw [card_insert_of_notMem n,q];decide
  obtain ⟨j,hj,rfl⟩ := w.cover f
  have ne : i ≠ j := by rintro rfl;exact n (by simp)
  refine ⟨j,hj,rfl,?_,?_⟩
  · unfold Near
    rcases lt_or_gt_of_ne ne with l|l
    · have E : ({a,b,r i,r j} : Finset I) = insert (r j) {a,b,r i} := by
        ext; simp only [mem_insert,mem_singleton];tauto
      have := w.consecutive g l hj (E.symm ▸ e)
      omega
    have E : ({a,b,r j,r i} : Finset I) = insert (r j) {a,b,r i} := by
      ext; simp only [mem_insert,mem_singleton];tauto
    have := w.consecutive g l hi (E.symm ▸ e)
    omega
  have E : ({a,b,r i,r j} : Finset I) = insert (r j) {a,b,r i} := by
    ext; simp only [mem_insert,mem_singleton];tauto
  rwa [E]

theorem Wheel.facet (w : Wheel v a b s r m) (g : Hull v) (hi : i < m) (hj : j < m)
    (near : Near m i j) : Face v {a,b,r i,r j} := by
  have t := rim_out (w.inside i hi)
  have q : ({a,b,r i} : Finset I).card = 3 := by simp [w.ab,t.1.symm,t.2.symm]
  obtain ⟨x,hx,y,hy,ne⟩ := (rim_face (w.inside i hi)).two g q.le
  obtain ⟨p,hp,h₀,dp,fp⟩ := w.extend g hi hx
  obtain ⟨u,hu,h₁,du,fu⟩ := w.extend g hi hy
  have pu : p ≠ u := by rintro rfl;exact ne (h₁.trans h₀.symm)
  have cases : j = p ∨ j = u := by
    unfold Near at near dp du
    omega
  rcases cases with rfl|rfl <;> assumption

end
end EpsNets3D.Transversals.Eleven
