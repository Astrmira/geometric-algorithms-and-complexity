module

public import EpsNetsAnalysis.Transversals.Proof19.FaceValues

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Face
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Hard.Grid Moment
variable {I : Type} [Fintype I]

open EpsNets3D.Transversals.Uniform
variable {k : ℕ}
theorem edges (e : 2 ≤ k) (a : k < Fintype.card I) :
    let N := Fintype.card I + Fintype.card (Subsets I k) + 1
    let v := Fintype.card I
    ∃ d ≤ 2*k+7001*Build.bits N, ∃ x : Core I (Subsets I k) → Space d,
      Whole x (Build.cap N (12*k+7)) ∧ Nav.Valid x ∧
      opt (Eucl x) = v-k+1 ∧ fractional (Eucl x) = (v:ℝ)/k ∧
      second (Eucl x) = k*(v:ℝ)/crossing k ∧
      positive (Eucl x) = if (v:ℝ) ≤ crossing k then k*(v:ℝ)/crossing k
        else ((v:ℝ)-1)/(k-1:ℝ) := by
  obtain ⟨S,_,t⟩ := exists_subset_card_eq (s:=(univ:Finset I)) (n:=k) (by rw [card_univ];exact a.le)
  let : Nonempty (Subsets I k) := ⟨⟨S,t⟩⟩
  have h (j : Subsets I k) : (req (Complete I k) j).card ≤ k := by
    have h : req (Complete I k) j = j.val := by ext;simp [Complete]
    rw [h,j.property]
  have q : Fintype.card I + Fintype.card (Subsets I k) + 1 =
      Fintype.card (Tower.Node I (Subsets I k) Empty) := by
    simp [Tower.Node,Tower.Block,Core]
  obtain ⟨d,p,x,c,s,r⟩ := (Build.frequency q h (by omega)).1
  refine ⟨d,p,x,c,s,?_⟩
  rw [r,core_cost (possible I (by omega)),fractional_eq,second_eq,positive_eq]
  exact Uniform.piecewise e a

end
end EpsNets3D.Transversals.Hard.Face
