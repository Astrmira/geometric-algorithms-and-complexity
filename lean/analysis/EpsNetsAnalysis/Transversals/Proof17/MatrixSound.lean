module

public import EpsNetsAnalysis.Transversals.Proof17.MatrixRows

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}

theorem branch_exact (x : ∀ s, ExactRows L (diagram L s) f (Fits L s f)) (i : Label) :
    ExactRows L (branch L (diagram L) s i) f (charge s i < 2 ∧ Fits L (next L s i) f) := by
  by_cases z : charge s i < 2
  · simp only [branch,z,↓reduceIte,true_and]
    exact x _
  simp [branch,z,ExactRows,Matches,blank]

theorem exact_diagram (d : L.Nodup) (f : Choice) (s : ℕ) :
    ExactRows L (diagram L s) f (Fits L s f) := by
  induction L generalizing s with
  | nil =>
    have c : Fits [] s f := fun i => by simpa [loadAt] using at_most s i
    exact ⟨fun _ _ => c, fun _ => ⟨0,⟨by simp [diagram,unitRow],by simp⟩,
        fun k h => Nat.eq_zero_of_le_zero (Nat.le_of_lt_succ (show k < 1 from h.1))⟩⟩
  | cons e L ih =>
    obtain ⟨ne,u⟩ := List.nodup_cons.mp d
    have h := paste_exact ne
      (branch_exact (s:=s) (ih u) (tip e false)) (branch_exact (s:=s) (ih u) (tip e true))
    rw [diagram,capped]
    cases t : f e <;> simpa [t] using h

def allRows := diagram order 0

theorem match_all (k : ℕ) (f : Choice) :
    Matches order allRows f k ↔ k < allRows.rows ∧ read allRows k = f := by
  exact and_congr_right fun _ => ⟨fun h => funext fun e => h e (enumerated e),fun h e _ => congrFun h e⟩

theorem decoded (k : Fin allRows.rows) : Admitted (read allRows k) :=
  accepted.mp ((exact_diagram unique _ 0).1 k ((match_all _ _).mpr ⟨k.isLt,rfl⟩))

theorem encoded (h : Admitted f) : ∃! k, k < allRows.rows ∧ read allRows k = f := by
  simp_rw [←match_all]
  exact (exact_diagram unique f 0).2 (accepted.mpr h)

theorem bijective :
    Function.Bijective (fun k : Fin allRows.rows => (⟨read allRows k,decoded k⟩ : {f // Admitted f})) := by
  constructor
  · intro k j h
    have t : read allRows k = read allRows j := congrArg Subtype.val h
    exact Fin.ext ((encoded (decoded j)).unique ⟨k.isLt,t⟩ ⟨j.isLt,rfl⟩)
  intro f
  obtain ⟨k,⟨l,t⟩,_⟩ := encoded f.property
  exact ⟨⟨k,l⟩,Subtype.ext t⟩

end
end EpsNets3D.Transversals.Records.Assign
