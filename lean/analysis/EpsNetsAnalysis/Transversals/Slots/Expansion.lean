module

public import EpsNetsAnalysis.Transversals.Navigation.Cost
public import EpsNetsAnalysis.Transversals.Rank.Value

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I U : Type} [Fintype I] [Fintype U] {R : I → I → Prop} {W : U → U → Prop}
  {π : U → I} {i : I} {u v : U} {D M m n t k B : ℕ} {a : I → ℕ} {c : Bool}

/-- 把复制品投影到标签。新需求允许变弱，但每个原需求保留一份精确的副本。 -/
structure Expansion (R : I → I → Prop) (W : U → U → Prop) (π : U → I) : Prop where
  forward : ∀ u v,R (π u) (π v) → W u v
  core : ∀ j,∃ u,π u=j ∧ ∀ v,W v u → R (π v) j

variable (g : Expansion R W π)

omit [Fintype I] [Fintype U] in
theorem Expansion.section_map (g : Expansion R W π) : ∃ f,Function.RightInverse f π ∧
    ∀ j v,W v (f j) → R (π v) j := by
  choose f h e using g.core
  exact ⟨f,h,e⟩

include g

omit [Fintype I] [Fintype U] in
theorem Expansion.down {S : Finset U} (h : Cover W S) : Cover R (S.image π) := by
  intro i
  obtain ⟨u,_,e⟩ := g.core i
  obtain ⟨v,l,r⟩ := h u
  exact ⟨π v,mem_image_of_mem _ l,e _ r⟩

omit [Fintype I] [Fintype U] in
theorem Expansion.up {S : Finset I} (h : Cover R S) :
    ∃ T,Cover W T ∧ T.card ≤ S.card := by
  obtain ⟨f,e,_⟩ := g.section_map
  refine ⟨S.image f,fun u => ?_,card_image_le⟩
  obtain ⟨i,l,r⟩ := h (π u)
  exact ⟨f i,mem_image_of_mem _ l,g.forward _ _ (by rwa [e i])⟩

omit [Fintype U] in
theorem Expansion.solves (s : Solvable R) : Solvable W :=
  (g.up s.all).choose_spec.1.solvable

theorem Expansion.same (s : Solvable R) : opt W=opt R := by
  obtain ⟨S,h,v⟩ := s.attains
  obtain ⟨T,u,e⟩ := g.up h
  obtain ⟨P,r,a⟩ := (g.solves s).attains
  exact (u.opt_le.trans (e.trans_eq v)).antisymm ((g.down r).opt_le.trans (card_image_le.trans_eq a))

def fibre (π : U → I) (i : I) := univ.filter (fun u => π u=i)

omit g in
theorem fibre_sum (π : U → I) (f : U → ℝ) :
    (∑ i,∑ u ∈ fibre π i,f u) = ∑ u,f u := by
  simp only [fibre,sum_filter]
  rw [sum_comm]
  simp

end
end EpsNets3D.Transversals.Rank
