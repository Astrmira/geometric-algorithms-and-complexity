module

public import EpsNetsAnalysis.Transversals.Congruent.Parameters

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

def test (h X L a : ℝ) := 1-L^2/2-(shiftX h-X)^2-a

theorem margin_ok {h X L a : ℝ} (p : 0 < h) (u : h ≤ 1) (g : 0 ≤ a)
    (c : a ≤ h^2/1024) (l : 0 ≤ L) :
    (0 ≤ X ∧ X < h^2/128 → L ≤ 2/7*h → h^2/3 < test h X L a) ∧
    (0 ≤ X ∧ X < h^2/128 → 3/2*h < L → test h X L a < -(h^2/3)) ∧
    (15 < |X| → test h X L a < -(h^2/3)) := by
  have y : h^2 ≤ 1 := by nlinarith
  have z := sq_pos_of_pos p
  have lo : 3/4 ≤ shiftX h := by unfold shiftX;linarith
  have hi : shiftX h ≤ 1 := by unfold shiftX;linarith
  have w : 7/16*h^2 ≤ 1-(shiftX h)^2 := by
    unfold shiftX
    nlinarith [mul_le_mul_of_nonneg_right y z.le]
  have v : 1-(shiftX h)^2 ≤ h^2/2 := by unfold shiftX;nlinarith [sq_nonneg (h^2)]
  have bound (x : 0 ≤ X ∧ X < h^2/128) :
      0 ≤ 2*shiftX h*X-X^2 ∧ 2*shiftX h*X-X^2 ≤ h^2/32 := by
    have t : X ≤ 2*shiftX h := by linarith
    constructor <;> nlinarith [mul_le_mul_of_nonneg_right t x.1,
      mul_le_mul_of_nonneg_right hi x.1,x.2]
  unfold test
  refine ⟨?_,?_,?_⟩
  · intro x e
    nlinarith [(bound x).1,pow_le_pow_left₀ l e 2]
  · intro x e
    nlinarith [(bound x).2,pow_le_pow_left₀ (show 0 ≤ 3/2*h by positivity) e.le 2]
  intro x
  have r : 14^2 ≤ (shiftX h-X)^2 := by
    rcases lt_abs.mp x with e|e <;> nlinarith
  linarith [sq_nonneg L]

def delta (K d : ℕ) (z : Cell) (r : Label) :=
  test (gap K r.1) (scaledBits (base K d) d r.1 z.1 (2*r.2.1))
    ‖dir K d z.2 - dir K d (corner d r).2‖ (residue K d r.1)

theorem sign (k : 1 ≤ K) (m : r ∈ labels d) (e : z ∈ cells d) :
    (hit d z r → (gap K r.1)^2/3 < delta K d z r) ∧
    (¬hit d z r → delta K d z r < -((gap K r.1)^2/3)) := by
  obtain ⟨a,b⟩ := residue_le k (mem_labels.mp m).1
  obtain ⟨f,g⟩ := grid_x k m e
  obtain ⟨v,w⟩ := grid_y k m e
  have h := margin_ok (X := scaledBits (base K d) d r.1 z.1 (2*r.2.1))
    (gap_lo k r.1) (gap_high k r.1) a b
    (norm_nonneg (dir K d z.2 - dir K d (corner d r).2))
  refine ⟨fun p => h.1 (f p.1) (v p.2),?_⟩
  intro n
  by_cases p : z.1/2^r.1 = 2*r.2.1
  · exact h.2.1 (f p) (w (fun u => n ⟨p,u⟩))
  exact h.2.2 (g p)

end
end EpsNets3D.Transversals.UnitBall
