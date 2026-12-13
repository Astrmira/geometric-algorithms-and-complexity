module

public import EpsNetsAnalysis.Transversals.W.Slots

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

/-- 用两个横坐标和三个纵坐标笼罩四个角及可能的两个标记。 -/
def heights (z : Stops l) (S T : I) :=
  Has g.Y T (g.Y.lo S) ∨ Has g.Y T (g.Y.hi S) ∨ Has g.Y T (z.y S)

def spot (z : Stops l) (S T : I) :=
  (Has g.X T (g.X.lo S) ∨ Has g.X T (g.X.hi S)) ∧ heights z S T

def hot (z : Stops l) (k : ℕ) (S T : I) :=
  z.idx T ≤ k ∧ Stops.Close l k S T ∧ spot z S T

theorem hot_bound (z : Stops l) (k : ℕ) (S : I) :
    (univ.filter (hot z k S)).card ≤ 192*width k := by
  let U := univ.filter (hot z k S)
  let hx := fun x T => Has g.X T x
  let hy := fun y T => Has g.Y T y
  have limit (x : ℝ) : (U.filter (hx x)).card ≤ 96*width k := by
    let A := U.filter (hx x)
    have point (B : Finset I) (ss : B ⊆ A) (y : ℝ) : (B.filter (hy y)).card ≤ 32*width k := by
      apply z.local_depth (x := x) (y := y) (t := S)
      · exact fun _ h => (mem_filter.mp (mem_filter.mp (ss (mem_filter.mp h).1)).1).2.1
      · exact fun _ h => ⟨(mem_filter.mp (ss (mem_filter.mp h).1)).2,(mem_filter.mp h).2⟩
      · exact fun _ h => (mem_filter.mp (mem_filter.mp (ss (mem_filter.mp h).1)).1).2.2.1
    let B := A.filter fun T => hy (g.Y.hi S) T ∨ hy (z.y S) T
    have ss : B ⊆ A := filter_subset _ _
    have cover := cover2 B (hy (g.Y.hi S)) (hy (z.y S)) (fun _ h => (mem_filter.mp h).2)
    have hB := cover.trans (Nat.add_le_add (point B ss _) (point B ss _))
    apply le_trans (cover2 A (hy (g.Y.lo S)) (fun T => hy (g.Y.hi S) T ∨ hy (z.y S) T)
      (fun _ h => (mem_filter.mp (mem_filter.mp h).1).2.2.2.2))
    apply le_trans (Nat.add_le_add (point _ (Subset.refl A) _) hB)
    omega
  apply le_trans (cover2 U (hx (g.X.lo S)) (hx (g.X.hi S))
    (fun _ h => (mem_filter.mp h).2.2.2.1))
  apply le_trans (Nat.add_le_add (limit _) (limit _))
  omega

variable {S T : I} {k : ℕ} {p : Kind} {d : Bool}

theorem missed_over (h : g.Touch S T) (e : ¬spot z S T) : ∃ d, g.Over d S T := by
  rcases near_cases h.1 with w|a
  · exact ⟨false,w,h.2⟩
  rcases near_cases h.2 with w|b
  · exact ⟨true,w,h.1⟩
  exact (e ⟨a,b.imp_right Or.inl⟩).elim

theorem missed_mark (h : g.Over d S T) (e : ¬spot z S T) : unmarked z k S T p d := by
  intro _ _ hd y
  subst d
  exact e ⟨h.ends,Or.inr (Or.inr y)⟩

theorem missed_both (h : g.Touch S T) (e : ¬spot z S T) (u : ¬spot z T S) :
    ∃ d, g.Cross d S T := by
  obtain ⟨d,o⟩ := missed_over h e
  refine ⟨d,(side_or_cross o).resolve_left ?_⟩
  rintro (a|a)
  · exact u ⟨Or.inl a.1,Or.inl a.2⟩
  exact u ⟨Or.inr a.1,Or.inr (Or.inl a.2)⟩

theorem distinct (l : Labels g) (h : g.Cross d S T) : l.val S ≠ l.val T := by
  cases d
  · exact (l.increasing h.rev).ne.symm
  · exact (l.increasing h).ne

end
end EpsNets3D.Transversals.W
