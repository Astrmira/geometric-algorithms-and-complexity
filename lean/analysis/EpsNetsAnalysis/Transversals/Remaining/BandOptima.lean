module

public import EpsNetsAnalysis.Transversals.Remaining.BandWeightsAll

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

theorem band (M t : ℕ) (hM : 3 ≤ M) (ht : 3 ≤ t) :
    ∃ P : Finset (ℝ × ℝ × ℝ), #P = M*t ∧ (∀ p ∈ P, Integral p) ∧
      ∀ r : ℕ, t ≤ r → r ≤ 2*t-2 →
        (∃ N, StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (r/((M:ℝ)*t)) P N ∧
          #N = 2*M-2 + if r=t then 1 else 0) ∧
        (∀ N, StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (r/((M:ℝ)*t)) P N →
          2*M-2 + (if r=t then 1 else 0) ≤ #N) ∧
        (∃ w, Fractional P r w ∧ ∑ p ∈ P, w p = (M:ℝ)*t/r) ∧
        (∀ w, Fractional P r w → (M:ℝ)*t/r ≤ ∑ p ∈ P, w p) := by
  let : NeZero M := ⟨by omega⟩
  let : NeZero t := ⟨by omega⟩
  obtain ⟨F,p⟩ := exists_board (t:=t) hM
  refine ⟨cloud F,p.size,?_,fun r a b => ⟨p.take_select ht a,fun _ => p.give_lower ht b,
    p.uniform a,fun _ => p.lower_weights hM a b⟩⟩
  intro u h
  obtain ⟨x,_,rfl⟩ := mem_image.mp h
  exact p.integer x

theorem endpoint (M t : ℕ) (hM : 3 ≤ M) (ht : 3 ≤ t) :
    (tau M t (2*t-2):ℝ) / ((M:ℝ)*t/((2*t-2:ℕ):ℝ)) = 4*(1-1/(M:ℝ))*(1-1/(t:ℝ)) := by
  rw [tau,ite_eq_right (by omega : 2*t-2 ≠ t),Nat.add_zero,Nat.cast_sub (by omega),
    Nat.cast_sub (by omega)]
  push_cast
  have x : (0:ℝ) < M := by exact_mod_cast (show 0 < M by omega)
  have y : (0:ℝ) < t := by exact_mod_cast (show 0 < t by omega)
  have z : (0:ℝ) < 2*t-2 := by linarith [show (3:ℝ) ≤ t by exact_mod_cast ht]
  field_simp
  ring

end
end EpsNets3D.Transversals.Bands
