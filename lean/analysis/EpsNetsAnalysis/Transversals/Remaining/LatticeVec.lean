module

public import EpsNetsAnalysis.Transversals.Progress.Marks

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

abbrev Vec (J : Type) := J → ℤ

variable {J K : Type}

def join (x : Vec J) (y : Vec K) : Vec (J ⊕ K) := Sum.elim x y
def times (a : ℤ) (x : Vec J) : Vec J := fun i => a*x i
def one (a : ℤ) : Vec Unit := fun _ => a

variable [Fintype J] [Fintype K]
def sq (x : Vec J) : ℤ := ∑ j, (x j)^2
def innerZ (x y : Vec J) : ℤ := ∑ j, x j * y j
def diff (x y : Vec J) := sq (x-y)
def gain (x y : Vec J) := 2*innerZ x y - sq x

theorem sq_nonneg (x : Vec J) : 0 ≤ sq x :=
  sum_nonneg (fun _ _ => _root_.sq_nonneg _)

theorem sq_positive {x : Vec J} {i : J} (n : x i ≠ 0) : 0 < sq x :=
  (sq_pos_of_ne_zero n).trans_le
    (single_le_sum (f:=fun j => (x j)^2) (fun _ _ => _root_.sq_nonneg _) (mem_univ i))

theorem inner_comm (x y : Vec J) : innerZ x y = innerZ y x :=
  sum_congr rfl fun _ _ => mul_comm _ _

theorem expand (x y : Vec J) : diff x y = sq x + sq y - 2*innerZ x y := by
  unfold diff sq innerZ
  rw [mul_sum,← sum_add_distrib,← sum_sub_distrib]
  exact sum_congr rfl fun j _ => by simp only [Pi.sub_apply];ring

theorem diff_symm (x y : Vec J) : diff x y = diff y x := by
  rw [expand,expand,inner_comm,add_comm]

@[simp] theorem diff_zero (x : Vec J) : diff x x = 0 := by simp [diff,sq]
@[simp] theorem sq_nil : sq (0 : Vec J) = 0 := by simp [sq]
@[simp] theorem inner_zero (x : Vec J) : innerZ x 0 = 0 := by simp [innerZ]
@[simp] theorem zero_inner (x : Vec J) : innerZ 0 x = 0 := by simp [innerZ]
@[simp] theorem inner_sq (x : Vec J) : innerZ x x = sq x := by simp [innerZ,sq,pow_two]

theorem diff_pos {x y : Vec J} (n : x ≠ y) : 0 < diff x y := by
  obtain ⟨i,t⟩ := Function.ne_iff.mp n
  exact sq_positive (i:=i) (sub_ne_zero.mpr t)

theorem twice_bound (x y : Vec J) : 2*innerZ x y ≤ sq x + sq y := by
  have t : 0 ≤ diff x y := sq_nonneg (x-y)
  rw [expand] at t
  linarith

theorem twice_min (x y : Vec J) : -(sq x + sq y) ≤ 2*innerZ x y := by
  have z := twice_bound (-x) y
  have e : innerZ (-x) y = -innerZ x y := by simp [innerZ]
  have f : sq (-x) = sq x := by simp [sq]
  rw [e,f] at z
  linarith

theorem diff_upper (x y : Vec J) : diff x y ≤ 2*(sq x + sq y) := by
  rw [expand];linarith [twice_min x y]

@[simp] theorem join_sq (x : Vec J) (y : Vec K) : sq (join x y) = sq x + sq y := by
  simp [sq,join,Fintype.sum_sum_type]

@[simp] theorem join_inner (x u : Vec J) (y v : Vec K) :
    innerZ (join x y) (join u v) = innerZ x u + innerZ y v := by
  simp [innerZ,join,Fintype.sum_sum_type]

@[simp] theorem join_diff (x u : Vec J) (y v : Vec K) :
    diff (join x y) (join u v) = diff x u + diff y v := by
  simp only [expand,join_sq,join_inner];ring

@[simp] theorem times_sq (a : ℤ) (x : Vec J) : sq (times a x) = a^2*sq x := by
  simp [sq,times,mul_pow,mul_sum]

theorem scale_left (a : ℤ) (x y : Vec J) : innerZ (times a x) y = a*innerZ x y := by
  simp [innerZ,times,mul_assoc,mul_sum]

theorem scale_right (a : ℤ) (x y : Vec J) : innerZ x (times a y) = a*innerZ x y := by
  rw [inner_comm,scale_left,inner_comm]

@[simp] theorem times_inner (a b : ℤ) (x y : Vec J) :
    innerZ (times a x) (times b y) = a*b*innerZ x y := by
  rw [scale_left,scale_right,mul_assoc]

@[simp] theorem times_diff (a : ℤ) (x y : Vec J) : diff (times a x) (times a y) = a^2*diff x y := by
  simp only [expand,times_sq,times_inner];ring

@[simp] theorem one_sq (a : ℤ) : sq (one a) = a^2 := by simp [sq,one]
@[simp] theorem one_inner (a b : ℤ) : innerZ (one a) (one b) = a*b := by simp [innerZ,one]
@[simp] theorem one_dist (a b : ℤ) : diff (one a) (one b) = (a-b)^2 := by simp [diff,sq,one]

end
end EpsNets3D.Transversals.Parametric
