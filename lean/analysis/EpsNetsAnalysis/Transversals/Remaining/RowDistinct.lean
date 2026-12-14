module

public import EpsNetsAnalysis.Transversals.Remaining.LinkSystem

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

theorem front_plug (e f : E) (j : Fin (2*g+1)) (q : Socket g) :
    front (source (G.left e)) (lane e) j ≠ plug D f q := by
  cases j using Fin.cases <;> simp [plug,group,lane,source]

theorem back_plug (e f : E) (j : Fin (2*g+1)) (q : Socket g) :
    back (source (G.right e)) (lane e) j ≠ plug D f q := by
  cases j using Fin.lastCases <;> simp [plug,group,lane,source]

omit [Fintype V] [Fintype E] in
theorem triple_inj {X : Type} {a b c : X} (u : a ≠ b) (v : a ≠ c) (w : b ≠ c) :
    Function.Injective ![a,b,c] := by
  intro i j h
  fin_cases i <;> fin_cases j <;> first
    | rfl
    | exact (u h).elim
    | exact (v h).elim
    | exact (w h).elim
    | exact (u h.symm).elim
    | exact (v h.symm).elim
    | exact (w h.symm).elim

theorem matrix_inj (a : 0 < g) (r : Row E T g) : Function.Injective (matrix G D r) := by
  rcases r with ⟨e,l|i⟩|⟨t,y⟩
  · exact triple_inj (link_separated G a e l) (front_plug G D e e l _) (back_plug G D e e l _)
  · apply triple_inj
    · intro h;cases h
    · intro h;cases h
    intro h
    have t := (plug_eq D h).2
    cases t
  exact (put_inj _).comp (cell_inj _)

end
end EpsNets3D.Transversals.LongGap
