module

public import EpsNetsAnalysis.Transversals.Copies.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable {A : Rail I} {n r : ℕ} {l m : Fin n}

variable {G : Grid A n}

/-- 同一原标号在本副本上取得最小得分。 -/
def Least (G : Grid A n) (x : V) (l : Fin n) (i : I) :=
  ∀ m,G.Q l i x ≤ G.Q m i x

theorem step (g : Least G x l i) {t : ℝ} (e : centers G.D m=centers G.D l+t) :
    0 ≤ t*A.w x+(2*centers G.D l*t+t^2+G.η m-G.η l+2*t*A.P i A.h)*A.v x := by
  have h := g m
  rw [Grid.Q,Grid.Q,shifted_eval,shifted_eval,e] at h
  linarith only [h]

theorem next_center (G : Grid A n) (h : l.val+1<n) :
    ∃ m : Fin n,centers G.D m=centers G.D l+G.D := by
  refine ⟨⟨l.val+1,h⟩,?_⟩
  simp [centers,mul_add]

theorem prev_center (G : Grid A n) (h : 0 < l.val) :
    ∃ m : Fin n,centers G.D m=centers G.D l+ -G.D := by
  refine ⟨⟨l.val-1,by omega⟩,?_⟩
  simp [centers,Nat.cast_sub h,mul_add,sub_eq_add_neg]

theorem ends (g : Least G x l i) (p : A.v x < 0) :
    l.val=0 ∨ l.val+1=n := by
  by_contra! d
  obtain ⟨u,a⟩ := next_center G (l:=l) (by omega)
  obtain ⟨w,b⟩ := prev_center G (l:=l) (by omega)
  have m : 0 < 2*G.D^2+G.η u+G.η w-2*G.η l := by
    nlinarith only [G.big,(abs_lt.mp (G.tiny u)).1,(abs_lt.mp (G.tiny w)).1,
      (abs_lt.mp (G.tiny l)).2]
  linarith only [step g a,step g b,mul_neg_of_pos_of_neg m p]

theorem neighbors (g : Least G x l i) (f : Least G x m j) (p : 0 < A.v x) :
    m.val ≤ l.val+1 := by
  by_contra! d
  obtain ⟨u,a⟩ := next_center G (l:=l) (by omega)
  obtain ⟨w,b⟩ := prev_center G (l:=m) (by omega)
  have sep : 2*G.D ≤ centers G.D m-centers G.D l := by
    rw [centers_sub,mul_comm 2]
    refine mul_le_mul_of_nonneg_left ?_ (by linarith [G.big])
    have v : (l.val:ℝ)+2 ≤ m.val := by exact_mod_cast (show l.val+2 ≤ m.val by omega)
    linarith
  have h : 2*centers G.D l*G.D+G.D^2+G.η u-G.η l+2*G.D*A.P i A.h+
      (2*centers G.D m*(-G.D)+(-G.D)^2+G.η w-G.η m+2*(-G.D)*A.P j A.h) < 0 := by
    have z : 0 < G.D := by linarith [G.big]
    have e : 2*A.P i A.h+2 < G.D := by linarith [le_abs_self (A.P i A.h),G.wide i]
    have t : 2*(-A.P j A.h)+2 < G.D := by linarith [neg_le_abs (A.P j A.h),G.wide j]
    linarith only [mul_lt_mul_of_pos_left e z,mul_lt_mul_of_pos_left t z,
      mul_le_mul_of_nonneg_left sep z.le,(abs_lt.mp (G.tiny u)).2,(abs_lt.mp (G.tiny w)).2,
      (abs_lt.mp (G.tiny l)).1,(abs_lt.mp (G.tiny m)).1,G.big]
  linarith only [step g a,step f b,mul_neg_of_neg_of_pos h p]

theorem flat_all (v : A.v x=0) (w : A.w x=0) (l m : Fin n) (i : I) :
    G.Q l i x=G.Q m i x := by simp [Grid.Q,shifted_eval,v,w]

theorem horizontal_zero (g : Least G x l i) (f : Least G x m j) (p : A.v x=0) (d : l ≠ m) :
    A.w x=0 := by
  have h := g m
  have e := f l
  simp only [Grid.Q,shifted_eval,p,mul_zero,add_zero] at h e
  have n : centers G.D m-centers G.D l ≠ 0 := fun z => by
    have a := G.space d
    rw [z,abs_zero] at a
    linarith [G.big]
  exact (mul_eq_zero.mp (show (centers G.D m-centers G.D l)*A.w x=0 by
    linarith only [h,e])).resolve_left n

end
end EpsNets3D.Transversals.Copies
