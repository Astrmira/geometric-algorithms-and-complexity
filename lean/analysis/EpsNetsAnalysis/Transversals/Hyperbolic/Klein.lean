module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Model
public import EpsNetsAnalysis.Transversals.Halfplane.Upper

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {A B C : ℝ × H}

def klein (A : ℝ × H) := A.1⁻¹ • A.2

def half (u : H) (b : ℝ) : Flat.Half H where
  f := {toFun := fun v => inner ℝ u v
        map_add' := by intros; rw [inner_add_right]
        map_smul' := by intros; rw [real_inner_smul_right];rfl}
  b := b

def halfAt (A B : ℝ × H) := half (B.2-A.2) (B.1-A.1)

theorem Surface.klein (e : Surface C) :
    form B C < form A C ↔ klein C ∈ Flat.inside (halfAt A B) := by
  change _ ↔ B.1-A.1 < inner ℝ (B.2-A.2) (C.1⁻¹ • C.2)
  rw [real_inner_smul_right,inner_sub_left,←div_eq_inv_mul,lt_div_iff₀ e.1,form,form]
  constructor <;> intro l <;> linarith

def relative (A B : ℝ × H) := (A.1/(form B A-1)) • (B.2-A.2)
def normal (A C : ℝ × H) := half (klein C-klein A) 1

theorem threshold (a : Surface A) (b : Surface B) (h : B ≠ A) (c : Surface C) :
    form B C < form A C ↔ relative A B ∈ Flat.inside (normal A C) := by
  have r := b.lt a h
  have l : 0 < form B A-1 := by linarith
  have p := a.1
  have t := c.1
  change _ ↔ 1 < inner ℝ (klein C-klein A) (relative A B)
  rw [c.klein]
  change B.1-A.1 < inner ℝ (B.2-A.2) (klein C) ↔ _
  rw [real_inner_comm (relative A B),relative,real_inner_smul_left,inner_sub_right]
  have k : inner ℝ (B.2-A.2) (klein A) =
      (B.1-A.1) - (form B A-1)/A.1 := by
    rw [klein,real_inner_smul_right,inner_sub_left,real_inner_self_eq_norm_sq,a.sq,form]
    field_simp
    ring
  rw [k]
  field_simp
  constructor <;> intro w <;> nlinarith

theorem row_form (A : ℝ × H) {f : I → ℝ × H} (e : ∀ i, Surface (f i)) :
    compare A f = fun i j => klein (f j) ∈ Flat.inside (halfAt A (f i)) :=
  funext fun _ => funext fun j => propext (e j).klein

theorem col_form (a : Surface A) {f : I → ℝ × H} (e : ∀ i, Surface (f i)) (b : ∀ i, f i ≠ A) :
    compare A f = Flat.col (relative A ∘ f) (normal A ∘ f) :=
  funext fun i => funext fun j => propext (threshold a (e i) (b i) (e j))

theorem feasible (a : Surface A) {f : I → ℝ × H} (e : ∀ i, Surface (f i)) (b : ∀ i, f i ≠ A) :
    Solvable (compare A f) := by
  intro i
  refine ⟨i,?_⟩
  exact (e i).refl.trans_lt (a.lt (e i) (b i).symm)

theorem planar [Fintype I] [Nonempty I] [FiniteDimensional ℝ H] (d : Module.finrank ℝ H ≤ 2)
    (a : Surface A) {f : I → ℝ × H} (e : ∀ i, Surface (f i)) (b : ∀ i, f i ≠ A) :
    gap (compare A f) ≤ 2 := by
  apply (feasible a e b).gap
  rw [col_form a e b]
  exact fun _ h => (Flat.halfplane_bound d h).1

end
end EpsNets3D.Transversals.Hyp
