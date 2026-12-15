module

public import EpsNetsAnalysis.Transversals.Embedding16.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


def common (x : ℝ) : Fin 3 → ℝ := ![1,x,x^2]
def privatePair (y : ℝ) : Fin 2 → ℝ := ![y,y^2]

def out (E : Lens) : Fin 3 → ℝ :=
  ![1/64-E.b^2-E.d^2,-2*E.a*E.b,-(E.a^2)]

def side (E : Lens) : Fin 2 → ℝ := ![-2*E.c*E.d,-(E.c^2)]

theorem decomposed (E : Lens) (x y : ℝ) :
    dot (out E) (common x) + dot (side E) (privatePair y) = E.eval x y := by
  simp only [dot,out,side,common,privatePair,Fin.sum_univ_three,Fin.sum_univ_two,Lens.eval]
  simp
  ring

variable {E : Lens}

theorem common_bound (p : 2 ≤ H) (u : |s| ≤ H) : small H 2 (common s) := by
  have a : 1 ≤ H := by linarith
  intro i
  fin_cases i
  · exact (unit_budget H).mono a (by decide)
  · exact (one_budget u).mono a (by decide)
  exact (one_budget u).pow 2

theorem private_bound (p : 2 ≤ H) (u : |s| ≤ H) : small H 2 (privatePair s) := by
  intro i
  fin_cases i
  · exact (one_budget u).mono (by linarith) (by decide)
  exact (one_budget u).pow 2

theorem out_bound (p : 2 ≤ H) (e : E.short H) : small H 4 (out E) := by
  obtain ⟨a,b,_,d⟩ := e
  have t : 1 ≤ H := by linarith
  intro i
  fin_cases i
  · exact (((show budget H 0 (1/64) by norm_num [budget]).sub ((one_budget b).pow 2) p).sub
      ((one_budget d).pow 2) p)
  · exact ((((two_budget p).neg.mul (one_budget a)).mul (one_budget b))).mono t (by decide)
  exact ((one_budget a).pow 2).neg.mono t (by decide)

theorem side_bound (p : 2 ≤ H) (e : E.short H) : small H 4 (side E) := by
  obtain ⟨_,_,c,d⟩ := e
  have t : 1 ≤ H := by linarith
  intro i
  fin_cases i
  · exact (((two_budget p).neg.mul (one_budget c)).mul (one_budget d)).mono t (by decide)
  exact ((one_budget c).pow 2).neg.mono t (by decide)

end
end EpsNets3D.Transversals.Embedding16
