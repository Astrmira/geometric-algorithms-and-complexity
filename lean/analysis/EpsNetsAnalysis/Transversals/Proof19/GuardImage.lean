module

public import EpsNetsAnalysis.Transversals.Proof19.RemoteGuard

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Guard
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Hyp
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {d t : ℕ}
  {U : I → Space (d+1)} {p : J → Space (d+1)}

abbrev Sites (I J : Type) := Candidate I ⊕ J

def center : Sites I J := .inl (.inr ())
def orig (i : I) : Sites I J := .inl (.inl i)

def tests (f : Sites I J → ℝ × Space d) := Hyp.compare (source _) f

structure Image (R : I → J → Prop) (f : Sites I J → ℝ × Space d) : Prop
    extends Induced (addGuard R) serves f where
  necessary : ∀ a, tests f a center → a = center

theorem image (h : Setup R U p) : ∃ f : Sites I J → ℝ × Space (d+1), Image R f := by
  obtain ⟨Q,q,t⟩ := remote h
  have r : Valid (both Q p) := by
    rintro (i|j)
    · exact pole_ne (beyond (q.exterior i))
    exact norm_pos_iff.mp (by change 0 < ‖p j‖;rw [q.unit];norm_num)
  have k : ∀ i, ‖both Q p i‖ ≤ 1 := by
    rintro (i|j)
    · exact le_of_lt (Hyp.exterior (q.exterior i))
    exact (q.unit _).le
  obtain ⟨f,g⟩ := perturb r q.distinct k
  have isolated (j : J) (a : Sites I J) : tests f (.inr j) a ↔ Sum.inr j = a := by
    by_cases e : Sum.inr j = a
    · rw [←e];exact iff_of_true (g.toConfiguration.self _) rfl
    exact iff_of_false
      (g.no (.inr j) a (boundary (u:=both Q p (.inr j)) (q.unit j) (q.distinct.ne e))) e
  refine ⟨f,⟨g.toConfiguration,?_,isolated,?_⟩,?_⟩
  · intro i j
    obtain ⟨v,b⟩ := cap_sign (q.exterior i) (q.unit j)
    exact ⟨fun u => Classical.byContradiction fun y =>
      g.no (.inl i) (.inr j) (b.mpr (q.no i j y)) u,
      fun u => g.yes (.inl i) (.inr j) (v.mpr (q.yes i j u))⟩
  · intro i j a
    exact g.yes (.inl i) (.inl j)
      ((exterior_hit (q.exterior i) (q.exterior j)).mpr (q.cross i j a))
  rintro ((i|_)|j) a
  · exact (g.no (orig i) center
      ((exterior_miss (q.exterior _) (q.exterior _)).mpr (t i)) a).elim
  · rfl
  exact (isolated j _).mp a

end
end EpsNets3D.Transversals.Hard.Guard
