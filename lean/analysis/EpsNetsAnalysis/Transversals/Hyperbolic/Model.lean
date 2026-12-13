module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {A B C : ℝ × H}

def Surface (A : ℝ × H) := 0 < A.1 ∧ A.1^2 - ‖A.2‖^2 = 1
def form (A B : ℝ × H) := A.1*B.1-inner ℝ A.2 B.2
def source (H : Type) [Zero H] : ℝ × H := (1,0)
def compare (s : ℝ × H) (f : I → ℝ × H) (i j : I) :=
  form (f i) (f j) < form s (f j)

def disk (u : H) := ‖u‖ < 1
def lift (u : H) : ℝ × H := ((1+‖u‖^2)/(1-‖u‖^2), (2/(1-‖u‖^2)) • u)
def inverse (A : ℝ × H) := (A.1+1)⁻¹ • A.2

def inside (x : I → H) := ∀ i,disk (x i) ∧ x i ≠ 0

def cost (u v : H) := 2*inner ℝ u v - ‖u‖^2*(1+‖v‖^2)
def hit (u v : H) := 0 < cost u v
def relation (x : I → H) (i j : I) := hit (x i) (x j)

omit [InnerProductSpace ℝ H] in
theorem base : Surface (source H) := by simp [Surface,source]

omit [InnerProductSpace ℝ H] in
theorem Surface.time (h : Surface A) : 1 ≤ A.1 := by
  nlinarith [h.1,h.2,sq_nonneg ‖A.2‖]

omit [InnerProductSpace ℝ H] in
theorem Surface.sq (h : Surface A) : ‖A.2‖^2 = A.1^2-1 := by linarith [h.2]

omit [InnerProductSpace ℝ H] in
theorem Surface.forward (h : Surface A) : ‖A.2‖ < A.1 := by nlinarith [h.1,h.2]

theorem Surface.lt (h : Surface A) (g : Surface B) (e : A ≠ B) : 1 < form A B := by
  have a := h.time
  have b := g.time
  have j := real_inner_le_norm A.2 B.2
  by_cases w : A.1=B.1
  · have v : A.2 ≠ B.2 := fun t => e (Prod.ext w t)
    have i := sq_pos_of_pos (norm_sub_pos_iff.mpr v)
    unfold form
    nlinarith [norm_sub_sq_real A.2 B.2,h.2,g.2]
  have f : 0 ≤ A.1*B.1-1 := sub_nonneg.mpr (one_le_mul_of_one_le_of_one_le a b)
  have l : (‖A.2‖*‖B.2‖)^2 < (A.1*B.1-1)^2 := by
    rw [mul_pow,h.sq,g.sq]
    nlinarith [sq_pos_of_ne_zero (sub_ne_zero.mpr w)]
  unfold form
  nlinarith

theorem Surface.refl (h : Surface A) : form A A = 1 := by
  rw [form,real_inner_self_eq_norm_sq,←pow_two]
  exact h.2

omit [InnerProductSpace ℝ H] in
theorem disk.pos (h : disk u) : 0 < 1-‖u‖^2 := by unfold disk at h;nlinarith [norm_nonneg u]

theorem disk.surface (h : disk u) : Surface (lift u) := by
  have q := h.pos
  unfold Surface lift
  dsimp
  refine ⟨by positivity,?_⟩
  rw [norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity)]
  field_simp
  ring

theorem disk.inv_lift (h : disk u) : inverse (lift u) = u := by
  have q := h.pos
  unfold inverse lift
  dsimp
  rw [smul_smul]
  convert one_smul ℝ u using 2
  have : 0 < (1+‖u‖^2)/(1-‖u‖^2)+1 := by positivity
  field_simp
  ring

theorem Surface.in_disk (h : Surface A) : disk (inverse A) := by
  rw [disk,inverse,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by have := h.1; positivity),
    ←div_eq_inv_mul,div_lt_iff₀ (by linarith [h.1])]
  linarith [h.forward]

theorem Surface.lift_inv (h : Surface A) : lift (inverse A) = A := by
  have l : 0 < A.1+1 := by linarith [h.1]
  have t : 1-‖inverse A‖^2=2/(A.1+1) := by
    rw [inverse,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity),mul_pow,h.sq]
    field_simp
    ring
  ext
  · change (1+‖inverse A‖^2)/(1-‖inverse A‖^2) = A.1
    rw [t]
    have : 1+‖inverse A‖^2 = 2-2/(A.1+1) := by linarith
    rw [this]
    field_simp
    ring
  change (2/(1-‖inverse A‖^2)) • inverse A = A.2
  rw [t,inverse,smul_smul]
  convert one_smul ℝ A.2 using 2
  field_simp

theorem comparison (h : disk u) (g : disk v) :
    form (lift u) (lift v) < form (source H) (lift v) ↔ hit u v := by
  have a := h.pos
  have b := g.pos
  unfold form lift source hit cost
  dsimp
  rw [real_inner_smul_left,real_inner_smul_right,inner_zero_left]
  field_simp
  constructor <;> intro l <;> linarith

theorem matrix (e : ∀ i,disk (x i)) : compare (source H) (lift ∘ x) = relation x :=
  funext fun i => funext fun j => propext (comparison (e i) (e j))

theorem self (e : disk u) (p : u ≠ 0) : hit u u := by
  rw [hit,cost,real_inner_self_eq_norm_sq]
  linarith [mul_pos e.pos (sq_pos_of_pos (norm_pos_iff.mpr p))]

theorem inside.solvable (h : inside x) : Solvable (relation x) :=
  fun i => ⟨i,self (h i).1 (h i).2⟩

end
end EpsNets3D.Transversals.Hyp
