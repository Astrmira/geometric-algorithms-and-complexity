module

public import EpsNetsAnalysis.Transversals.Planar.Chosen

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset


variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}

/-- 不同末位的差严格小于基数时，高位相等。 -/
theorem radix {L a b r s : ℤ} (h : L*a+r=L*b+s)
    (h₁ : r-s < L) (h₂ : s-r < L) : a=b ∧ r=s := by
  have p : 0 < L := by omega
  rcases lt_trichotomy a b with u|u|u
  · have t := mul_le_mul_of_nonneg_left (show a+1 ≤ b by omega) p.le
    linarith only [t,h,h₁]
  · subst b;exact ⟨rfl,add_left_cancel h⟩
  · have t := mul_le_mul_of_nonneg_left (show b+1 ≤ a by omega) p.le
    linarith only [t,h,h₂]

def label (i : Fin n) : ℤ := (2*(n:ℤ)+1)*(i.val:ℤ)^2+i.val

def cap (n : ℕ) : ℤ := (2*(n:ℤ)+1)*(n:ℤ)^2+n

theorem cap_nonneg (n : ℕ) : 0 ≤ cap n := by unfold cap;positivity

theorem label_range (i : Fin n) : 0 ≤ label i ∧ label i ≤ cap n := by
  have b : (i.val:ℤ) ≤ n := by omega
  unfold label cap
  exact ⟨by positivity,add_le_add
    (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (by positivity) b 2) (by positivity)) b⟩

theorem label_inj (h : label i = label j) : i=j := by
  unfold label at h
  have t := radix h (by omega) (by omega)
  exact Fin.ext (by omega)

/-- 非零有向差同时确定两个下标。 -/
theorem sidon (a : i ≠ j) (e : label i-label j=label k-label l) :
    i=k ∧ j=l := by
  let L := 2*(n:ℤ)+1
  have f : L*((i.val:ℤ)^2-(j.val:ℤ)^2)+((i.val:ℤ)-j.val) =
      L*((k.val:ℤ)^2-(l.val:ℤ)^2)+((k.val:ℤ)-l.val) := by
    unfold L
    unfold label at e
    linarith only [e]
  obtain ⟨q,r⟩ := radix f (by unfold L;omega) (by unfold L;omega)
  have t : (i.val:ℤ)-j.val ≠ 0 := by
    intro g; exact a (Fin.ext (by omega))
  have z : ((i.val:ℤ)-j.val)*((i.val:ℤ)+j.val) =
      ((k.val:ℤ)-l.val)*((k.val:ℤ)+l.val) := by linarith only [q]
  rw [← r] at z
  have u := mul_left_cancel₀ t z
  exact ⟨Fin.ext (by omega), Fin.ext (by omega)⟩

theorem sidon_sq (a : i ≠ j) (e : (label i-label j)^2=(label k-label l)^2) :
    (i=k ∧ j=l) ∨ (i=l ∧ j=k) := by
  rcases sq_eq_sq_iff_eq_or_eq_neg.mp e with p|p
  · exact .inl (sidon a p)
  rw [neg_sub] at p
  exact .inr (sidon a p)

/-- 水平坐标统一放大为两倍尺度，标签只出现在横坐标的低位。 -/
def scale (n B : ℕ) : ℤ := 16*((B:ℤ)+1)*(cap n+1)^2

theorem scale_ge (n B : ℕ) : 16*((B:ℤ)+1) ≤ scale n B := by
  have h : 1 ≤ (cap n+1)^2 := one_le_pow₀ (by have := cap_nonneg n;omega)
  exact le_mul_of_one_le_right (by positivity) h

theorem scale_pos (n B : ℕ) : 0 < scale n B :=
  lt_of_lt_of_le (by positivity) (scale_ge n B)

theorem scale_room (n B : ℕ) : (8*(B:ℤ)+1)*cap n+1 < scale n B ∧
    (cap n)^2 < scale n B ∧ cap n < scale n B := by
  have u := cap_nonneg n
  have v : 0 ≤ (B:ℤ) := by positivity
  have w : 0 ≤ (B:ℤ)*cap n := mul_nonneg v u
  have t : 0 ≤ (B:ℤ)*cap n ^ 2 := mul_nonneg v (sq_nonneg _)
  unfold scale
  exact ⟨by linarith only [u,v,w,t,sq_nonneg (cap n)],by linarith only [u,v,w,t,sq_nonneg (cap n)],
    by linarith only [u,v,w,t,sq_nonneg (cap n)]⟩

end
end EpsNets3D.Transversals.GridLift
