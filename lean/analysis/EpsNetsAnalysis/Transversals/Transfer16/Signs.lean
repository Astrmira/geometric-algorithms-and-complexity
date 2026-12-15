module

public import EpsNetsAnalysis.Transversals.Transfer16.Copy
public import EpsNetsAnalysis.Transversals.Polar16.Binary
public import EpsNetsAnalysis.Transversals.Fusion16.Place

@[expose] public section

namespace EpsNets3D.Transversals.Transfer16
noncomputable section
open scoped Classical
open Finset

open Nav Fusion16
variable {I J G A B : Type} {R : I → J → Prop} {g b d : ℕ}

open Embedding16 Polar16
variable {H : ℝ} [Fintype A]

/-- 带整数系数、统一余量和坐标界的符号表示。 -/
structure Matrix (R : I → J → Prop) (A : Type) [Fintype A] (H : ℝ) where
  first : I → A → ℝ
  last : J → A → ℝ
  fi : Function.Injective first
  li : Function.Injective last
  fz : ∀ i j,∃ z : ℤ,first i j = z
  lz : ∀ i j,∃ z : ℤ,last i j = z
  bound : 4 ≤ H
  width : (Fintype.card A:ℝ) ≤ H
  fh : ∀ i,small H 1 (first i)
  lh : ∀ j,small H 1 (last j)
  yes : ∀ i j,R i j → 1 ≤ dot (first i) (last j)
  no : ∀ i j,¬R i j → dot (first i) (last j) ≤ -1
  whole : ∃ z : ℤ,H = z

/-- 组间有严格负余量，组内每个码字有至少一单位能量。 -/
structure Separation (G B : Type) [Fintype B] where
  z : G → B → ℝ
  lo : ∀ i,1 ≤ margin (z i) (z i)
  hi : ∀ i j,i ≠ j → margin (z i) (z j) ≤ -1

/-- 符号码还控制坐标大小，这一条件仅用于位数估计。 -/
structure Book (G B : Type) [Fintype B] extends Separation G B where
  one : ∀ i j,z i j=1 ∨ z i j = -1

theorem codes [Fintype G] (p : 1 ≤ b) (q : Fintype.card G ≤ 4^b) :
    Nonempty (Book G (Fin (2*(8*b)))) := by
  obtain ⟨S,t,u⟩ := matching_code (8*b)
  have r : (Fintype.card G:ℝ) ≤ (32/25:ℝ)^(8*b) := by
    rw [pow_mul]
    have l : (Fintype.card G:ℝ) ≤ 4^b := by exact_mod_cast q
    exact l.trans (pow_le_pow_left₀ (by norm_num) (by norm_num) _)
  obtain ⟨f,l⟩ := Polar16.take (W:=G) S (Nat.cast_le.mp (r.trans t))
  refine ⟨⟨⟨fun i => binary (f i),?_,?_⟩,?_⟩⟩
  · intro i
    rw [agreement]
    have e : agree (f i) (f i) = 2*(8*b) := by simp [agree]
    rw [e]
    push_cast
    have : (1:ℝ) ≤ b := by exact_mod_cast p
    linarith
  · exact fun i j e => u _ (l i) _ (l j) (f.injective.ne e)
  · intro i j
    change binary (f i) j=1 ∨ binary (f i) j = -1
    unfold binary
    split <;> simp

variable [Fintype B] (T : Matrix R A H) (W : Separation G B)

abbrev Axis (A B : Type) := (A ⊕ Unit) ⊕ B

def left (i : I) : Axis A B → ℝ := pair (pair (T.first i) (fun _ => H^3)) 0

def right (k : G) (j : J) : Axis A B → ℝ :=
  pair (pair (H^6 • T.last j) 0) (H^9 • W.z k)

theorem magnitude {x y : A → ℝ} (h : 4 ≤ H) (s : (Fintype.card A:ℝ) ≤ H)
    (a : small H 1 x) (b : small H 1 y) :
    -(H^6) < margin x y ∧ margin x y < H^6 := by
  have c : 4 < H^3 := by nlinarith only [pow_le_pow_left₀ (by norm_num) h 3]
  have l : budget H 3 (dot x x) := a.dot a s
  have r : budget H 3 (dot x y) := a.dot b s
  have v : 3*H^3 < H^6 := by nlinarith
  unfold margin
  constructor <;> linarith only [l.le,l.ge,r.le,r.ge,v]

theorem ll (B : Type) [Fintype B] (i j : I) :
    0 < margin (left (B:=B) T i) (left T j) := by
  rw [left,left,margin_pair,show margin (0 : B → ℝ) 0 = 0 by simp [margin,dot],add_zero]
  have c := (magnitude T.bound T.width (T.fh i) (T.fh j)).1
  unfold margin at *
  rw [dot_pair_one,dot_pair_one]
  linarith

theorem lr (i : I) (k : G) (j : J) :
    0 < margin (left T i) (right T W k j) ↔ R i j := by
  rw [left,right,margin_pair]
  change 0 < margin (pair _ (fun _ : Unit => H^3)) (pair _ (fun _ : Unit => 0)) +
    margin (0 : B → ℝ) _ ↔ _
  unfold margin
  rw [zero_left,zero_left,dot_pair_one,dot_pair_one,dot_scale_right]
  have h := (magnitude T.bound T.width (T.fh i) (T.fh i)).2
  unfold margin at h
  constructor
  · intro v
    by_contra n
    have m := mul_le_mul_of_nonneg_left (T.no i j n) (show 0 ≤ H^6 by positivity)
    linarith only [dot_self_nonneg (T.first i),v,m,show 0 ≤ H^6 by positivity]
  intro v
  have m := mul_le_mul_of_nonneg_left (T.yes i j v) (show 0 ≤ H^6 by positivity)
  linarith only [m,h]

theorem rl (k : G) (j : J) (i : I) :
    margin (right T W k j) (left T i) < 0 := by
  have z := W.lo k
  have t : budget H 3 (dot (T.last j) (T.first i)) := (T.lh j).dot (T.fh i) T.width
  have a : 4 ≤ H^9 := T.bound.trans (le_self_pow₀ (by linarith [T.bound]) (by decide))
  have b := mul_le_mul_of_nonneg_left t.le (show 0 ≤ H^6 by positivity)
  have v := mul_le_mul_of_nonneg_left z (show 0 ≤ (H^9)^2 by positivity)
  rw [right,left,margin_pair]
  unfold margin at *
  rw [dot_pair,dot_pair,zero_left,zero_left,dot_scale_left,zero_right,dot_scale_left,dot_scale_right]
  rw [dot_scale_left,dot_scale_right]
  have m := dot_self_nonneg (H^6 • T.last j)
  rw [dot_scale_left,dot_scale_right] at m
  nlinarith only [m,v,a,b]

theorem rr (k l : G) (j f : J) :
    0 < margin (right T W k j) (right T W l f) ↔ k=l := by
  have e : margin (right T W k j) (right T W l f) =
      (H^6)^2 * (margin (T.last j) (T.last f) + H^6 * margin (W.z k) (W.z l)) := by
    rw [right,right,margin_pair]
    simp only [margin,dot_pair,dot_scale_left,dot_scale_right]
    simp only [zero_right]
    ring
  rw [e,mul_pos_iff_of_pos_left (by have := T.bound; positivity)]
  have h := magnitude T.bound T.width (T.lh j) (T.lh f)
  constructor
  · intro a
    by_contra n
    linarith only [a,h.2,mul_le_mul_of_nonneg_left (W.hi _ _ n) (show 0 ≤ H^6 by positivity)]
  rintro rfl
  linarith only [h.1,mul_le_mul_of_nonneg_left (W.lo k) (show 0 ≤ H^6 by positivity)]

end
end EpsNets3D.Transversals.Transfer16
