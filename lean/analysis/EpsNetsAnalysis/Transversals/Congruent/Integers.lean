module

public import EpsNetsAnalysis.Transversals.Congruent.Integral

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

def IntegerPoint (p : Point) := Integral p.1 ∧ Integral p.2.1 ∧ Integral p.2.2

theorem center_int (K d : ℕ) (z : Cell) :
    IntegerPoint (scale (magnify K d) (center K d z)) := by
  let R := rad K d
  let D := den K d
  let H := commonDen K d
  have p (v : ℝ) (a : Integral (H*v)) : Integral ((magnify K d:ℝ)*(R*v)) := by
    convert ((Integral.nat 512).mul (((Integral.nat R).pow 2).mul
      (((Integral.nat D).pow 2).mul a))) using 1
    unfold magnify R D H
    push_cast
    ring
  have e := direction_int K d z.2 d
  exact ⟨(Integral.nat (magnify K d)).mul (Integral.nat _),p _ e.1,p _ e.2⟩

theorem site_int (k : 1 ≤ K) (m : r ∈ labels d) :
    IntegerPoint (scale (magnify K d) (site K d r)) := by
  let R := rad K d
  let D := den K d
  let H := commonDen K d
  let W := (base K d:ℝ)^r.1
  have a : Integral W := (Integral.nat _).pow _
  have g := gap_int k (mem_labels.mp m).1
  have v : Integral ((magnify K d:ℝ)*(theta K d r.1*shiftX (gap K r.1))) := by
    have e := (((Integral.nat 4).mul ((Integral.nat D).pow 2)).sub (g.pow 2))
    convert ((Integral.nat 8).mul ((Integral.nat R).mul ((Integral.nat H).mul (a.mul e)))) using 1
    unfold theta magnify shiftX R D H W
    push_cast
    ring
  have p (x : ℝ) (q : Integral (H*x)) :
      Integral ((magnify K d:ℝ)*(theta K d r.1^2/(2*R)*x)) := by
    convert ((Integral.nat D).pow 2).mul ((a.pow 2).mul q) using 1
    unfold theta magnify R D H W
    have pos := rad_pos k d
    push_cast
    field_simp
    ring
  have t := direction_int K d (corner d r).2 d
  unfold IntegerPoint
  refine ⟨?_,p _ t.1,p _ t.2⟩
  simp only [site,scale,mul_add]
  exact ((Integral.nat _).mul (Integral.nat _)).add v

def δBits (a d : ℕ) := a+3*d
def baseBits (a d : ℕ) := 12+2*δBits a d
def radiusBits (a d : ℕ) := δBits a d+baseBits a d*d

theorem den_bits {a : ℕ} (h : K ≤ 2^a) : den K d ≤ 2^δBits a d := by
  rw [δBits,pow_add,pow_mul]
  exact Nat.mul_le_mul_right (8^d) h

theorem base_bits {a : ℕ} (h : K ≤ 2^a) : base K d ≤ 2^baseBits a d := by
  rw [baseBits,pow_add,mul_comm 2 (δBits a d),pow_mul]
  exact Nat.mul_le_mul_left 4096 (Nat.pow_le_pow_left (den_bits h) 2)

theorem rad_bits {a : ℕ} (h : K ≤ 2^a) : rad K d ≤ 2^radiusBits a d := by
  rw [radiusBits,pow_add,pow_mul]
  exact Nat.mul_le_mul (den_bits h) (Nat.pow_le_pow_left (base_bits h) _)

theorem cm_bits {a : ℕ} (h : K ≤ 2^a) (m : i ≤ d) :
    commonDen K i ≤ 2^((1+2*δBits a d)*i) := by
  induction i with
  | zero => simp [commonDen]
  | succ i ih =>
    rw [Nat.mul_succ _ i,pow_add,commonDen]
    apply Nat.mul_le_mul (ih (by omega))
    have p : den K (i+1) ≤ den K d := Nat.mul_le_mul_left _ (Nat.pow_le_pow_right (by decide) m)
    have v := Nat.pow_le_pow_left (p.trans (den_bits h)) 2
    rw [pow_add,pow_one,mul_comm 2 (δBits a d),pow_mul]
    have z : 0 < ((2:ℕ)^δBits a d)^2 := by positivity
    omega

theorem total_bits {a : ℕ} (h : K ≤ 2^a) :
    magnify K d * rad K d ≤ 2^(32*(d+1)*(d+a+1)) := by
  have e : 9 + radiusBits a d + δBits a d*2 + (1+2*δBits a d)*d + radiusBits a d ≤
      32*(d+1)*(d+a+1) := by
    unfold radiusBits baseBits δBits
    nlinarith
  apply le_trans _ (Nat.pow_le_pow_right (by decide : 0 < (2:ℕ)) e)
  rw [pow_add,pow_add,pow_add,pow_add,pow_mul (2:ℕ) (δBits a d)]
  exact Nat.mul_le_mul (Nat.mul_le_mul (Nat.mul_le_mul (Nat.mul_le_mul_left 512
    (rad_bits h)) (Nat.pow_le_pow_left (den_bits h) 2)) (cm_bits h le_rfl)) (rad_bits h)

end
end EpsNets3D.Transversals.UnitBall
