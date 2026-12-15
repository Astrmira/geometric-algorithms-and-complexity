module

public import EpsNetsAnalysis.Transversals.Proof19.LocalMoment

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

/-- 变量在布尔立方体上取值。阶数 t 对应总次数 2t，包含全部可见子句等式。 -/
theorem relaxation (h : Expands H τ) (z : 4*(t+1) ≤ τ) :
    Relax (table H) t true (moment H τ) := by
  have r : State (moment H τ) t := as_state h (by omega)
  refine ⟨r,fun e => ?_,r.bounds,fun _ e => ?_⟩
  · rw [row_req];exact localizing h z e
  rw [row_req];exact zero_clause h z e

theorem field_system (h : Expands H τ) (z : 4*(t+1) ≤ τ) :
    ∃ E, Relax (table H) t true E ∧ (∀ i, E (bit i) = 1/Fintype.card F) ∧
      E cost = (Fintype.card I:ℝ)/Fintype.card F :=
  ⟨moment H τ,relaxation h z,marginal h,total h⟩

end
end EpsNets3D.Transversals.Hard.Code
