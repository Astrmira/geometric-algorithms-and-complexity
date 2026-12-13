module

public import EpsNetsAnalysis.Transversals.Short.Rounding

@[expose] public section

namespace EpsNets3D.Transversals.Short
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Grid
variable {d i s t x : ℕ} {r : Label} {z : Cell}

def B (d : ℕ) := digitX d
def E (d : ℕ) := 4^d
def U (d i : ℕ) := B d ^ i
def V (d i : ℕ) := 4^(d-i)
def T (d t : ℕ) := digitY d t
def θ (d i : ℕ) := (U d i:ℝ) / (16*E d)
def lam (d : ℕ) := 1/(U d d:ℝ)
def m (d : ℕ) (r : Label) := offset (E d) (T d (corner d r).2) (V d r.1)
def horiz (d : ℕ) (z : Cell) (r : Label) :=
  ((bits (B d) d z.1:ℝ) - bits (B d) d (corner d r).1)/θ d r.1
def vert (d : ℕ) (z : Cell) (r : Label) :=
  (T d z.2:ℝ) - T d (corner d r).2
def remTerm (d i t : ℕ) := (lam d)^2 * (θ d i)^2 * ((T d t:ℝ)^2 + 1)

theorem E_low (d : ℕ) : 1 ≤ (E d:ℝ) := by simp [E,one_le_pow₀]
theorem E_pos (d : ℕ) : 0 < (E d:ℝ) := one_pos.trans_le (E_low d)
theorem V_low (d i : ℕ) : 1 ≤ (V d i:ℝ) := by simp [V,one_le_pow₀]
theorem V_max (d i : ℕ) : V d i ≤ E d := Nat.pow_le_pow_right (by decide) (by omega)
theorem T_bds (d t : ℕ) : (E d:ℝ) ≤ T d t ∧ (T d t:ℝ) < 4*E d/3 := by
  simpa [T,E] using vertical_range d t
theorem B_low (d : ℕ) : 4096 ≤ B d := base_lo (one_le_pow₀ (by decide : 1 ≤ (4:ℕ)))
theorem U_pos (d i : ℕ) : 0 < (U d i:ℝ) := by
  have : 0 < B d := lt_of_lt_of_le (by decide) (B_low d)
  unfold U
  positivity
theorem θ_pos (d i : ℕ) : 0 < θ d i := div_pos (U_pos ..) (mul_pos (by norm_num) (E_pos _))
theorem lam_pos (d : ℕ) : 0 < lam d := one_div_pos.mpr (U_pos ..)

theorem rem_limit (g : i ≤ d) (t : ℕ) : 0 ≤ remTerm d i t ∧ remTerm d i t < 1/64 := by
  have p := E_pos d
  have l := lam_pos d
  have y := θ_pos d i
  have u := U_pos d d
  have a : (U d i:ℝ) ≤ U d d := by exact_mod_cast (show U d i ≤ U d d from
    Nat.pow_le_pow_right ((by decide : 1 ≤ 4096).trans (B_low _)) g)
  have r : lam d * θ d i ≤ 1/(16*E d:ℝ) := by
    unfold lam θ
    field_simp
    exact a
  have h := mul_le_mul_of_nonneg_right (pow_le_pow_left₀ (mul_pos l y).le r 2)
    (show 0 ≤ (T d t:ℝ)^2+1 by positivity)
  unfold remTerm
  rw [←mul_pow]
  refine ⟨by positivity,h.trans_lt ?_⟩
  field_simp
  nlinarith [E_low d,(T_bds d t).1,(T_bds d t).2]

theorem x_bounds (g : r ∈ labels d) (e : z ∈ cells d) :
    (z.1/2^r.1 = 2*r.2.1 → 0 ≤ horiz d z r ∧ horiz d z r < 1/(128*E d)) ∧
    (z.1/2^r.1 ≠ 2*r.2.1 → 15*E d < |horiz d z r|) := by
  have l := E_pos d
  have p := (mem_cells.mp (corner_mem g)).1
  have h := horizontal (D := E d) (B := B d) (by exact_mod_cast E_low d) rfl (mem_labels.mp g).1
    (mem_cells.mp e).1 (x := 2*r.2.1) p
  have eq : horiz d z r = E d*scaledBits (B d) d r.1 z.1 (2*r.2.1) := by
    simp only [horiz,θ,U,Nat.cast_pow,scaledBits,corner]
    simp only [div_div_eq_mul_div]
    ring
  rw [eq]
  constructor
  · intro a
    have q := h.1 a
    refine ⟨mul_nonneg l.le q.1,(mul_lt_mul_of_pos_left q.2 l).trans_eq ?_⟩
    field_simp
  intro a
  rw [abs_mul,abs_of_pos l,mul_comm (15:ℝ)]
  exact mul_lt_mul_of_pos_left (h.2 a) l

theorem y_bounds (g : r ∈ labels d) (e : z ∈ cells d) :
    (z.2/2^(d-r.1) = 2*r.2.2 → |vert d z r| < V d r.1/3) ∧
    (z.2/2^(d-r.1) ≠ 2*r.2.2 → 2*V d r.1/3 < |vert d z r|) := by
  have h : vert d z r = (bits 4 d z.2:ℝ) - bits 4 d (2*r.2.2*2^(d-r.1)) := by
    simp [vert,T,digitY,corner]
  rw [h]
  constructor
  · intro v
    obtain ⟨a,b⟩ := within (B := 4) (by decide) (Nat.sub_le d r.1) v
    rw [abs_of_nonneg a]
    norm_num [V] at b ⊢
    exact b
  intro v
  have l := across (B := 4) (by decide) (Nat.sub_le d r.1) (mem_cells.mp e).2
    (mem_cells.mp (corner_mem g)).2 v
  norm_num [V,corner] at l ⊢
  linarith

end
end EpsNets3D.Transversals.Short
