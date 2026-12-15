module

public import EpsNetsAnalysis.Transversals.Proof19.SiteScale

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Build
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower
variable {I J K D : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype D]
  {R : I → J → Prop} {N b k f s e m t : ℕ}

theorem side_le (p : 0 < N) : side N ≤ 3200*N :=
  (Nat.le_pow (by decide : 0 < 2)).trans ((short N).trans (Nat.mul_le_mul_left _ (bits_le p)))

theorem height (p : 0 < N) (e : ℕ) :
    20*(side N:ℤ)*weight (cap N e) ≤ cap N (6*e+1) := by
  have u : 2000*(side N:ℤ) ≤ 6400000*N := by have := side_le p;omega
  unfold weight cap
  rw [pow_succ _ (6*e),mul_comm 6 e,pow_mul]
  have y := mul_le_mul_of_nonneg_right u (show 0 ≤ ((6400000*(N:ℤ))^e)^6 by positivity)
  linarith

theorem moment_cap (u : Fintype.card I ≤ N) (p : 0 < N) (k : ℕ) :
    2 * amp I k ≤ cap N (2*k+1) := by
  unfold cap amp
  rw [pow_succ _ (2*k),mul_comm 2 (_^_)]
  exact mul_le_mul (pow_le_pow_left₀ (by positivity) (by omega) _) (by omega) (by decide)
    (by positivity)

theorem first_room (u : Fintype.card I ≤ N) (p : 0 < N) (x : k ≤ N) :
    Room I (Unit ⊕ Fin (2*k)) (cap N (2*k+1)) := by
  have a : 6400000*(N:ℤ) ≤ cap N (2*k+1) := by
    have := pow_le_pow_right₀ (show 1 ≤ 6400000*(N:ℤ) by omega)
      (by omega : 1 ≤ 2*k+1)
    simpa [cap] using this
  constructor
  · simp;omega
  omega

def length (k N : ℕ) := 400*k*(2*bits N)

theorem second_room (u : Fintype.card I ≤ N) (p : 0 < N) (x : k ≤ N) :
    Room I (Unit ⊕ Fin (length k N)) (cap N 2) ∧ 2*(k:ℤ) ≤ cap N 2 := by
  have y := Nat.mul_le_mul x (bits_le p)
  have a : length k N ≤ 800*N*N := by unfold length;nlinarith
  have z : (800*N*N:ℤ) ≤ 800*(N:ℤ)^2 := by rw [sq,mul_assoc]
  have g : (length k N:ℤ) ≤ 800*(N:ℤ)^2 := le_trans (by exact_mod_cast a) z
  have i : 1 ≤ (N:ℤ) := by omega
  have w : (k:ℤ) ≤ N := by omega
  have l : (Fintype.card I:ℤ) ≤ N := by omega
  refine ⟨⟨?_,?_⟩,?_⟩
  · simp [cap];nlinarith
  all_goals unfold cap;nlinarith

end
end EpsNets3D.Transversals.Hard.Build
