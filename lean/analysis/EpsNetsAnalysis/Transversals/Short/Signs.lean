module

public import EpsNetsAnalysis.Transversals.Short.Margins

@[expose] public section

namespace EpsNets3D.Transversals.Short
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Grid
variable {d i s t x : ℕ} {r : Label} {z : Cell}

theorem m_bounds (d : ℕ) (r : Label) :
    0 ≤ m d r ∧ m d r ≤ T d (corner d r).2 ∧
    (V d r.1:ℝ)^2/4 ≤ (T d (corner d r).2:ℝ)^2-m d r^2 ∧
    (T d (corner d r).2:ℝ)^2-m d r^2 < 17*(V d r.1:ℝ)^2/64 := by
  obtain ⟨l,g⟩ := T_bds d (corner d r).2
  exact floor_gap (by exact_mod_cast V_low d r.1) (V_max d r.1) (by exact_mod_cast l) g

def disc (d : ℕ) (z : Cell) (r : Label) :=
  (T d (corner d r).2:ℝ)^2 - (vert d z r)^2 - (m d r-horiz d z r)^2 -
    remTerm d r.1 (corner d r).2

theorem match_sign {M W F G X Y Z : ℝ} (f : 1 ≤ F) (g : 1 ≤ G)
    (w : W < 4*F/3) (u : 0 ≤ M) (v : M ≤ W)
    (a : G^2/4 ≤ W^2-M^2) (b : W^2-M^2 < 17*G^2/64)
    (l : 0 ≤ Z) (h : Z < 1/64) :
    (0 ≤ X ∧ X < 1/(128*F) → |Y| < G/3 → 1/16 < W^2-Y^2-(M-X)^2-Z) ∧
    (0 ≤ X ∧ X < 1/(128*F) → 2*G/3 < |Y| → W^2-Y^2-(M-X)^2-Z < -(1/16)) ∧
    (15*F < |X| → W^2-Y^2-(M-X)^2-Z < -(1/16)) := by
  have t (k : 0 ≤ X ∧ X < 1/(128*F)) : -1/32 < 2*M*X-X^2 ∧ 2*M*X-X^2 < 1/32 := by
    have e := (lt_div_iff₀ (by linarith : 0 < 128*F)).mp k.2
    have q : X ≤ 1/128 := by nlinarith [mul_le_mul_of_nonneg_left f k.1]
    constructor
    · nlinarith [mul_nonneg u k.1,pow_le_pow_left₀ k.1 q 2]
    nlinarith [mul_le_mul_of_nonneg_right (v.trans w.le) k.1,sq_nonneg X]
  have y : 1 ≤ G^2 := one_le_pow₀ g
  refine ⟨?_,?_,?_⟩
  · intro x p
    nlinarith [pow_le_pow_left₀ (abs_nonneg _) p.le 2,sq_abs Y,(t x).1]
  · intro x p
    nlinarith [pow_le_pow_left₀ (by linarith : 0 ≤ 2*G/3) p.le 2,sq_abs Y,(t x).2]
  intro x
  have z : (2*F)^2 ≤ (M-X)^2 := by
    rcases lt_abs.mp x with e|e <;> nlinarith
  nlinarith [pow_le_pow_left₀ (u.trans v) w.le 2,sq_nonneg Y,one_le_pow₀ (n:=2) f]

theorem sign (g : r ∈ labels d) (e : z ∈ cells d) :
    (hit d z r → 1/16 < disc d z r) ∧ (¬hit d z r → disc d z r < -(1/16)) := by
  obtain ⟨p,q,a,b⟩ := m_bounds d r
  obtain ⟨l,u⟩ := rem_limit (mem_labels.mp g).1 (corner d r).2
  have f := match_sign (X := horiz d z r) (Y := vert d z r)
    (E_low d) (V_low _ _) (T_bds d (corner d r).2).2 p q a b l u
  obtain ⟨x,v⟩ := x_bounds g e
  obtain ⟨y,w⟩ := y_bounds g e
  refine ⟨fun m => f.1 (x m.1) (y m.2),?_⟩
  intro n
  by_cases t : z.1/2^r.1 = 2*r.2.1
  · exact f.2.1 (x t) (w (fun g => n ⟨t,g⟩))
  exact f.2.2 (v t)

end
end EpsNets3D.Transversals.Short
