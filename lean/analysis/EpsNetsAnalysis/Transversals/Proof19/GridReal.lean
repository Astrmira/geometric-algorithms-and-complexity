module

public import EpsNetsAnalysis.Transversals.Proof19.GridBits

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {D I J V : Type} [Fintype D] {R : I → J → Prop} {d : ℕ} {T : ℤ}

def real (x : Vec D) : Space (Fintype.card D) :=
  WithLp.toLp 2 fun i => (x ((Fintype.equivFin D).symm i):ℝ)

def Whole (x : V → Space d) (T : ℤ) := Function.Injective x ∧
  ∀ v i, ∃ z : ℤ, |z| ≤ T ∧ (x v).ofLp i = z

theorem real_inj : Function.Injective (real (D:=D)) := by
  intro x y h
  funext i
  have e := congrArg (fun a : Space (Fintype.card D) => a.ofLp (Fintype.equivFin D i)) h
  simpa [real] using e

theorem whole {x : V → Vec D} (b : Function.Injective x) (a : ∀ v, Small (x v) T) :
    Whole (fun v => real (x v)) T :=
  ⟨real_inj.comp b, fun v i => ⟨_, a v ((Fintype.equivFin D).symm i),rfl⟩⟩

theorem product (x y : Vec D) : inner ℝ (real x) (real y) = (dot x y:ℝ) := by
  rw [Nav.inner_sum,dot,Int.cast_sum]
  simpa only [real,WithLp.ofLp_toLp,Int.cast_mul] using
    ((Fintype.equivFin D).symm.sum_comp (fun i => (x i:ℝ) * (y i:ℝ)))

theorem real_sub (x y : Vec D) : real x - real y = real (x-y) := by
  ext i
  simp [real]

theorem real_dis (x y : Vec D) : dist (real x) (real y) ^ 2 = (dis x y:ℝ) := by
  rw [dist_eq_norm,real_sub,←real_inner_self_eq_norm_sq,product];rfl

theorem clean_eucl {v : Core I J → Vec D} (h : Clean R v) :
    Eucl (fun i => real (v i)) = scheme R := by
  funext i j
  apply propext
  unfold Eucl edge
  rw [←real_inner_self_eq_norm_sq,product,product]
  by_cases b : scheme R i j
  · exact iff_of_true (by exact_mod_cast h.win i j b) b
  exact iff_of_false (not_lt.mpr (by exact_mod_cast (h.lose i j b).le)) b

end
end EpsNets3D.Transversals.Hard.Grid
